import mongoose from 'mongoose';
import { logger } from './logger.js';

mongoose.set('strictQuery', false);

export async function connectDB() {
  try {
    const conn = await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/feature-flags', {
      useNewUrlParser: true,
      useUnifiedTopology: true,
    });
    logger.info(`✅ MongoDB Connected: ${conn.connection.host}`);
    return conn;
  } catch (error) {
    logger.error('❌ MongoDB connection error:', error);
    throw error;
  }
}

