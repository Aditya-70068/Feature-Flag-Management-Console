import express from 'express';
import mongoose from 'mongoose';
import { getRedisClient } from '../config/redis.js';

const router = express.Router();

router.get('/', async (req, res) => {
  const health = {
    status: 'healthy',
    timestamp: new Date().toISOString(),
    services: {
      mongodb: 'unknown',
      redis: 'unknown'
    }
  };

  // Check MongoDB
  try {
    if (mongoose.connection.readyState === 1) {
      await mongoose.connection.db.admin().ping();
      health.services.mongodb = 'healthy';
    } else {
      health.services.mongodb = 'unhealthy';
      health.status = 'degraded';
    }
  } catch (error) {
    health.services.mongodb = 'unhealthy';
    health.status = 'degraded';
  }

  // Check Redis
  try {
    const redisClient = getRedisClient();
    if (redisClient) {
      await redisClient.ping();
      health.services.redis = 'healthy';
    } else {
      health.services.redis = 'unavailable';
      health.status = 'degraded';
    }
  } catch (error) {
    health.services.redis = 'unhealthy';
    health.status = 'degraded';
  }

  const statusCode = health.status === 'healthy' ? 200 : 503;
  res.status(statusCode).json(health);
});

export default router;

