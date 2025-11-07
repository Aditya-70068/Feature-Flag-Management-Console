import { createClient } from 'redis';
import { logger } from './logger.js';

let redisClient = null;
let pubClient = null;
let subClient = null;

export async function connectRedis() {
  try {
    const redisConfig = {
      socket: {
        host: process.env.REDIS_HOST || 'localhost',
        port: parseInt(process.env.REDIS_PORT || '6379'),
      },
    };

    if (process.env.REDIS_PASSWORD) {
      redisConfig.password = process.env.REDIS_PASSWORD;
    }

    // Main client for caching
    redisClient = createClient(redisConfig);
    redisClient.on('error', (err) => logger.error('Redis Client Error:', err));
    await redisClient.connect();
    logger.info('✅ Redis client connected');

    // Pub/Sub clients
    pubClient = createClient(redisConfig);
    await pubClient.connect();
    logger.info('✅ Redis pub client connected');

    subClient = createClient(redisConfig);
    await subClient.connect();
    logger.info('✅ Redis sub client connected');

    return { redisClient, pubClient, subClient };
  } catch (error) {
    logger.error('❌ Redis connection failed:', error);
    // Graceful degradation - continue without Redis
    return null;
  }
}

export function getRedisClient() {
  return redisClient;
}

export function getPubClient() {
  return pubClient;
}

export function getSubClient() {
  return subClient;
}

// Cache helpers
export async function getCached(key) {
  if (!redisClient) return null;
  try {
    const value = await redisClient.get(key);
    return value ? JSON.parse(value) : null;
  } catch (error) {
    logger.error('Redis get error:', error);
    return null;
  }
}

export async function setCached(key, value, ttl = 3600) {
  if (!redisClient) return false;
  try {
    await redisClient.setEx(key, ttl, JSON.stringify(value));
    return true;
  } catch (error) {
    logger.error('Redis set error:', error);
    return false;
  }
}

export async function deleteCached(key) {
  if (!redisClient) return false;
  try {
    await redisClient.del(key);
    return true;
  } catch (error) {
    logger.error('Redis delete error:', error);
    return false;
  }
}

// Publish flag update
export async function publishFlagUpdate(flagKey, flagData) {
  if (!pubClient) return false;
  try {
    await pubClient.publish('flag-updates', JSON.stringify({ key: flagKey, data: flagData }));
    return true;
  } catch (error) {
    logger.error('Redis publish error:', error);
    return false;
  }
}

