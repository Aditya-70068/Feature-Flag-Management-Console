import Audit from '../models/Audit.js';
import { logger } from '../config/logger.js';
import { diff } from '../utils/diff.js';

export async function createAuditLog(data) {
  try {
    const audit = new Audit({
      flagKey: data.flagKey,
      action: data.action,
      userId: data.userId,
      userName: data.userName,
      changes: data.changes,
      oldValue: data.oldValue,
      newValue: data.newValue,
      diff: data.diff || (data.oldValue && data.newValue ? diff(data.oldValue, data.newValue) : null),
      ipAddress: data.ipAddress,
      userAgent: data.userAgent
    });

    await audit.save();
    return audit;
  } catch (error) {
    logger.error('Audit log creation error:', error);
    throw error;
  }
}

export async function getAuditLogs(filters = {}) {
  try {
    const query = {};
    
    if (filters.flagKey) {
      query.flagKey = filters.flagKey;
    }
    
    if (filters.userId) {
      query.userId = filters.userId;
    }
    
    if (filters.action) {
      query.action = filters.action;
    }
    
    if (filters.startDate || filters.endDate) {
      query.timestamp = {};
      if (filters.startDate) {
        query.timestamp.$gte = new Date(filters.startDate);
      }
      if (filters.endDate) {
        query.timestamp.$lte = new Date(filters.endDate);
      }
    }

    const audits = await Audit.find(query)
      .sort({ timestamp: -1 })
      .limit(filters.limit || 100)
      .skip(filters.skip || 0);

    const total = await Audit.countDocuments(query);

    return { audits, total };
  } catch (error) {
    logger.error('Get audit logs error:', error);
    throw error;
  }
}

