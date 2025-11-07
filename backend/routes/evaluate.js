import express from 'express';
import { body, validationResult } from 'express-validator';
import { evaluateFlag, evaluateFlags } from '../services/evaluator.js';

const router = express.Router();

// Evaluate single flag
router.post('/',
  [
    body('flagKey').notEmpty(),
    body('context').optional().isObject()
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { flagKey, context = {} } = req.body;
      const result = await evaluateFlag(flagKey, context);

      res.json(result);
    } catch (error) {
      next(error);
    }
  }
);

// Evaluate multiple flags
router.post('/batch',
  [
    body('flagKeys').isArray().notEmpty(),
    body('context').optional().isObject()
  ],
  async (req, res, next) => {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { flagKeys, context = {} } = req.body;
      const results = await evaluateFlags(flagKeys, context);

      res.json(results);
    } catch (error) {
      next(error);
    }
  }
);

export default router;

