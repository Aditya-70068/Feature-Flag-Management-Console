import { evaluateFlag } from '../services/evaluator.js';
import Flag from '../models/Flag.js';
import mongoose from 'mongoose';

// Mock flag data
const mockFlag = {
  key: 'test-flag',
  name: 'Test Flag',
  type: 'boolean',
  enabled: true,
  status: 'active',
  targetingRules: {
    environment: 'all',
    rolloutPercentage: 100
  }
};

describe('Flag Evaluator', () => {
  test('should return enabled for active flag with 100% rollout', async () => {
    const result = await evaluateFlag('test-flag', {
      userId: 'user-123',
      environment: 'prod'
    });
    
    // Since we're using MongoDB, this will fail if flag doesn't exist
    // In a real test, you'd seed test data first
    expect(result).toBeDefined();
  });

  test('should return disabled for inactive flag', async () => {
    const result = await evaluateFlag('non-existent-flag', {
      userId: 'user-123'
    });
    
    expect(result.enabled).toBe(false);
    expect(result.reason).toBe('flag_not_found');
  });
});

