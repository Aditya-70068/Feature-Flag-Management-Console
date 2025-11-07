import express from 'express';
import { authenticate } from '../middleware/auth.js';
import { getSubClient } from '../config/redis.js';
import { logger } from '../config/logger.js';

const router = express.Router();

// SSE endpoint for real-time flag updates
// Support token in query param for EventSource compatibility
router.get('/',
  async (req, res) => {
    // Check for token in query or header
    if (req.query.token) {
      req.headers.authorization = `Bearer ${req.query.token}`;
    }
    
    // Authenticate manually for SSE
    try {
      const jwt = await import('jsonwebtoken');
      const User = (await import('../models/User.js')).default;
      
      const token = req.headers.authorization?.replace('Bearer ', '');
      if (!token) {
        res.write(`data: ${JSON.stringify({ type: 'error', message: 'Authentication required' })}\n\n`);
        res.end();
        return;
      }

      const decoded = jwt.verify(token, process.env.JWT_SECRET || 'your-secret-key');
      const user = await User.findById(decoded.userId);
      
      if (!user || !user.isActive) {
        res.write(`data: ${JSON.stringify({ type: 'error', message: 'Invalid user' })}\n\n`);
        res.end();
        return;
      }

      req.user = user;
      handleSSE(req, res);
    } catch (error) {
      res.write(`data: ${JSON.stringify({ type: 'error', message: 'Authentication failed' })}\n\n`);
      res.end();
    }
  }
);

async function handleSSE(req, res) {
    // Set SSE headers
    res.setHeader('Content-Type', 'text/event-stream');
    res.setHeader('Cache-Control', 'no-cache');
    res.setHeader('Connection', 'keep-alive');
    res.setHeader('X-Accel-Buffering', 'no');

    // Send initial connection message
    res.write(`data: ${JSON.stringify({ type: 'connected', message: 'Stream connected' })}\n\n`);

    const subClient = getSubClient();
    
    if (!subClient) {
      res.write(`data: ${JSON.stringify({ type: 'error', message: 'Redis not available' })}\n\n`);
      res.end();
      return;
    }

    // Subscribe to flag updates
    await subClient.subscribe('flag-updates', (message) => {
      try {
        const data = JSON.parse(message);
        res.write(`data: ${JSON.stringify({ type: 'flag-update', ...data })}\n\n`);
      } catch (error) {
        logger.error('Error parsing SSE message:', error);
      }
    });

    // Keep connection alive
    const keepAlive = setInterval(() => {
      res.write(`: keepalive\n\n`);
    }, 30000);

    // Handle client disconnect
    req.on('close', () => {
      clearInterval(keepAlive);
      subClient.unsubscribe('flag-updates');
      logger.info('SSE client disconnected');
    });
  }

export default router;

