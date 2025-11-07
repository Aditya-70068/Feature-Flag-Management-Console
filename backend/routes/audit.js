import express from 'express';
import { query } from 'express-validator';
import { getAuditLogs } from '../services/auditService.js';
import { authenticate, authorize } from '../middleware/auth.js';

const router = express.Router();

// All audit routes require authentication
router.use(authenticate);

// Get audit logs (admin/editor only)
router.get('/',
  authorize('admin', 'editor'),
  [
    query('flagKey').optional().isString(),
    query('userId').optional().isString(),
    query('action').optional().isString(),
    query('startDate').optional().isISO8601(),
    query('endDate').optional().isISO8601(),
    query('limit').optional().isInt({ min: 1, max: 1000 }),
    query('skip').optional().isInt({ min: 0 })
  ],
  async (req, res, next) => {
    try {
      const filters = {
        flagKey: req.query.flagKey,
        userId: req.query.userId,
        action: req.query.action,
        startDate: req.query.startDate,
        endDate: req.query.endDate,
        limit: parseInt(req.query.limit) || 100,
        skip: parseInt(req.query.skip) || 0
      };

      const { audits, total } = await getAuditLogs(filters);

      res.json({
        audits,
        total,
        limit: filters.limit,
        skip: filters.skip
      });
    } catch (error) {
      next(error);
    }
  }
);

export default router;

