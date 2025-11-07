import crypto from 'crypto';
import Flag from '../models/Flag.js';
import { getCached, setCached } from '../config/redis.js';
import { logger } from '../config/logger.js';

/**
 * Deterministic hash function for consistent user bucketing
 */
function hashUser(userId, flagKey) {
  const hash = crypto.createHash('sha256');
  hash.update(`${flagKey}:${userId}`);
  return parseInt(hash.digest('hex').substring(0, 8), 16);
}

/**
 * Check if user is in rollout percentage
 */
function isInRollout(userId, flagKey, percentage) {
  if (percentage >= 100) return true;
  if (percentage <= 0) return false;
  const hash = hashUser(userId, flagKey);
  return (hash % 100) < percentage;
}

/**
 * Evaluate targeting rules
 */
function evaluateTargeting(flag, context) {
  const rules = flag.targetingRules || {};
  
  // Environment check
  if (rules.environment && rules.environment !== 'all') {
    if (context.environment !== rules.environment) {
      return false;
    }
  }

  // User segment check
  if (rules.userSegments && rules.userSegments.length > 0) {
    if (!context.userSegments || 
        !rules.userSegments.some(seg => context.userSegments.includes(seg))) {
      return false;
    }
  }

  // User role check
  if (rules.userRoles && rules.userRoles.length > 0) {
    if (!context.userRole || !rules.userRoles.includes(context.userRole)) {
      return false;
    }
  }

  // User region check
  if (rules.userRegions && rules.userRegions.length > 0) {
    if (!context.userRegion || !rules.userRegions.includes(context.userRegion)) {
      return false;
    }
  }

  // User plan check
  if (rules.userPlans && rules.userPlans.length > 0) {
    if (!context.userPlan || !rules.userPlans.includes(context.userPlan)) {
      return false;
    }
  }

  // Rollout percentage check
  if (rules.rolloutPercentage !== undefined && context.userId) {
    if (!isInRollout(context.userId, flag.key, rules.rolloutPercentage)) {
      return false;
    }
  }

  return true;
}

/**
 * Evaluate multivariate flag and return variant
 */
function evaluateMultivariate(flag, context) {
  if (!flag.multivariateVariants || flag.multivariateVariants.length === 0) {
    return flag.defaultVariant || null;
  }

  // Calculate total weight
  const totalWeight = flag.multivariateVariants.reduce((sum, v) => sum + (v.weight || 0), 0);
  
  if (totalWeight === 0) {
    return flag.defaultVariant || null;
  }

  // Deterministic bucketing
  const userId = context.userId || 'anonymous';
  const hash = hashUser(userId, flag.key);
  const bucket = hash % totalWeight;

  let cumulative = 0;
  for (const variant of flag.multivariateVariants) {
    cumulative += variant.weight || 0;
    if (bucket < cumulative) {
      return variant.value;
    }
  }

  return flag.defaultVariant || null;
}

/**
 * Main evaluation function
 */
export async function evaluateFlag(flagKey, context = {}) {
  try {
    // Try cache first
    const cacheKey = `flag:${flagKey}`;
    let flag = await getCached(cacheKey);

    if (!flag) {
      // Fallback to MongoDB
      flag = await Flag.findOne({ key: flagKey, status: { $ne: 'archived' } });
      if (flag) {
        // Cache for 1 hour
        await setCached(cacheKey, flag.toObject(), 3600);
      }
    } else {
      // Convert plain object to Mongoose document-like object
      flag = { ...flag };
    }

    if (!flag) {
      return {
        enabled: false,
        value: null,
        reason: 'flag_not_found'
      };
    }

    // Check if flag is enabled
    if (!flag.enabled || flag.status !== 'active') {
      return {
        enabled: false,
        value: flag.type === 'multivariate' ? flag.defaultVariant : false,
        reason: 'flag_disabled'
      };
    }

    // Evaluate targeting rules
    if (!evaluateTargeting(flag, context)) {
      return {
        enabled: false,
        value: flag.type === 'multivariate' ? flag.defaultVariant : false,
        reason: 'targeting_mismatch'
      };
    }

    // Return result
    if (flag.type === 'multivariate') {
      const variant = evaluateMultivariate(flag, context);
      return {
        enabled: true,
        value: variant,
        reason: 'enabled',
        variant: variant
      };
    } else {
      return {
        enabled: true,
        value: true,
        reason: 'enabled'
      };
    }
  } catch (error) {
    logger.error('Evaluation error:', error);
    return {
      enabled: false,
      value: null,
      reason: 'evaluation_error'
    };
  }
}

/**
 * Evaluate multiple flags at once
 */
export async function evaluateFlags(flagKeys, context = {}) {
  const results = {};
  
  await Promise.all(
    flagKeys.map(async (key) => {
      results[key] = await evaluateFlag(key, context);
    })
  );

  return results;
}

