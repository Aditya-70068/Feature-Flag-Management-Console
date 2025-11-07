import express from 'express';
import { body, validationResult, query } from 'express-validator';
import Flag from '../models/Flag.js';
import { authenticate, authorize } from '../middleware/auth.js';
import { createAuditLog } from '../services/auditService.js';
import { deleteCached, publishFlagUpdate } from '../config/redis.js';
import { logger } from '../config/logger.js';

const router = express.Router();

// All flag routes require authentication
router.use(authenticate);

// Get all flags
router.get('/',
  [
    query('status').optional().isIn(['draft', 'active', 'archived']),
    query('search').optional().isString(),
    query('tag').optional().isString()
  ],
  async (req, res, next) => {
    try {
      const { status, search, tag } = req.query;
      const query = {};

      if (status) {
        query.status = status;
      } else {
        // Default: exclude archived unless specifically requested
        query.status = { $ne: 'archived' };
      }

      if (search) {
        query.$or = [
          { name: { $regex: search, $options: 'i' } },
          { key: { $regex: search, $options: 'i' } },
          { description: { $regex: search, $options: 'i' } }
        ];
      }

      if (tag) {
        query.tags = tag;
      }

      const flags = await Flag.find(query)
        .sort({ createdAt: -1 })
        .lean();

      // Add ETag for caching
      const etag = `"${flags.length}-${Date.now()}"`;
      res.set('ETag', etag);

      if (req.headers['if-none-match'] === etag) {
        return res.status(304).send();
      }

      res.json(flags);
    } catch (error) {
      next(error);
    }
  }
);

// Get single flag
router.get('/:key', async (req, res, next) => {
  try {
    const flag = await Flag.findOne({ key: req.params.key }).lean();
    
    if (!flag) {
      return res.status(404).json({ error: 'Flag not found' });
    }

    const etag = `"${flag._id}-${flag.updatedAt}"`;
    res.set('ETag', etag);

    if (req.headers['if-none-match'] === etag) {
      return res.status(304).send();
    }

    res.json(flag);
  } catch (error) {
    next(error);
  }
});

// Create flag (admin/editor only)
router.post('/',
  authorize('admin', 'editor'),
  [
    body('key').matches(/^[a-z0-9_-]+$/).withMessage('Key must contain only lowercase letters, numbers, hyphens, and underscores'),
    body('name').trim().notEmpty(),
    body('type').optional().isIn(['boolean', 'multivariate'])
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const flagData = {
        ...req.body,
        key: req.body.key.toLowerCase()
      };

      const flag = new Flag(flagData);
      await flag.save();

      // Audit log
      await createAuditLog({
        flagKey: flag.key,
        action: 'create',
        userId: req.user._id.toString(),
        userName: req.user.name,
        newValue: flag.toObject(),
        ipAddress: req.ip,
        userAgent: req.get('user-agent')
      });

      // Publish update
      await publishFlagUpdate(flag.key, flag.toObject());

      res.status(201).json(flag);
    } catch (error) {
      next(error);
    }
  }
);

// Update flag (admin/editor only)
router.put('/:key',
  authorize('admin', 'editor'),
  async (req, res, next) => {
    try {
      const flag = await Flag.findOne({ key: req.params.key });
      
      if (!flag) {
        return res.status(404).json({ error: 'Flag not found' });
      }

      const oldValue = flag.toObject();
      const updates = req.body;
      
      // Remove fields that shouldn't be updated directly
      delete updates._id;
      delete updates.key;
      delete updates.createdAt;

      Object.assign(flag, updates);
      await flag.save();

      // Clear cache
      await deleteCached(`flag:${flag.key}`);

      // Audit log
      await createAuditLog({
        flagKey: flag.key,
        action: 'update',
        userId: req.user._id.toString(),
        userName: req.user.name,
        oldValue,
        newValue: flag.toObject(),
        changes: updates,
        ipAddress: req.ip,
        userAgent: req.get('user-agent')
      });

      // Publish update
      await publishFlagUpdate(flag.key, flag.toObject());

      res.json(flag);
    } catch (error) {
      next(error);
    }
  }
);

// Activate flag
router.post('/:key/activate',
  authorize('admin', 'editor'),
  async (req, res, next) => {
    try {
      const flag = await Flag.findOne({ key: req.params.key });
      
      if (!flag) {
        return res.status(404).json({ error: 'Flag not found' });
      }

      const oldValue = flag.toObject();
      flag.status = 'active';
      flag.enabled = true;
      await flag.save();

      await deleteCached(`flag:${flag.key}`);

      await createAuditLog({
        flagKey: flag.key,
        action: 'activate',
        userId: req.user._id.toString(),
        userName: req.user.name,
        oldValue,
        newValue: flag.toObject(),
        ipAddress: req.ip,
        userAgent: req.get('user-agent')
      });

      await publishFlagUpdate(flag.key, flag.toObject());

      res.json(flag);
    } catch (error) {
      next(error);
    }
  }
);

// Archive flag
router.post('/:key/archive',
  authorize('admin', 'editor'),
  async (req, res, next) => {
    try {
      const flag = await Flag.findOne({ key: req.params.key });
      
      if (!flag) {
        return res.status(404).json({ error: 'Flag not found' });
      }

      const oldValue = flag.toObject();
      flag.status = 'archived';
      flag.enabled = false;
      flag.archivedAt = new Date();
      await flag.save();

      await deleteCached(`flag:${flag.key}`);

      await createAuditLog({
        flagKey: flag.key,
        action: 'archive',
        userId: req.user._id.toString(),
        userName: req.user.name,
        oldValue,
        newValue: flag.toObject(),
        ipAddress: req.ip,
        userAgent: req.get('user-agent')
      });

      await publishFlagUpdate(flag.key, flag.toObject());

      res.json(flag);
    } catch (error) {
      next(error);
    }
  }
);

// Toggle enable/disable
router.post('/:key/toggle',
  authorize('admin', 'editor'),
  async (req, res, next) => {
    try {
      const flag = await Flag.findOne({ key: req.params.key });
      
      if (!flag) {
        return res.status(404).json({ error: 'Flag not found' });
      }

      const oldValue = flag.toObject();
      flag.enabled = !flag.enabled;
      await flag.save();

      await deleteCached(`flag:${flag.key}`);

      await createAuditLog({
        flagKey: flag.key,
        action: flag.enabled ? 'enable' : 'disable',
        userId: req.user._id.toString(),
        userName: req.user.name,
        oldValue,
        newValue: flag.toObject(),
        ipAddress: req.ip,
        userAgent: req.get('user-agent')
      });

      await publishFlagUpdate(flag.key, flag.toObject());

      res.json(flag);
    } catch (error) {
      next(error);
    }
  }
);

export default router;

