import mongoose from 'mongoose';
import dotenv from 'dotenv';
import bcrypt from 'bcryptjs';
import Flag from '../models/Flag.js';
import User from '../models/User.js';
import { connectRedis } from '../config/redis.js';
import { logger } from '../config/logger.js';

dotenv.config();

const seedFlags = [
  {
    key: 'new-dashboard',
    name: 'New User Dashboard',
    description: 'Enables the redesigned user dashboard for beta testers',
    type: 'boolean',
    enabled: true,
    status: 'active',
    targetingRules: {
      environment: 'all',
      rolloutPercentage: 50,
      userRoles: ['beta', 'admin']
    },
    owner: 'Product Team',
    tags: ['ui', 'dashboard', 'beta']
  },
  {
    key: 'dark-mode',
    name: 'Enable Dark Mode',
    description: 'Allows users to switch to a dark theme',
    type: 'boolean',
    enabled: false,
    status: 'active',
    targetingRules: {
      environment: 'all',
      rolloutPercentage: 100
    },
    owner: 'Design Team',
    tags: ['ui', 'theme']
  },
  {
    key: 'chat-feature',
    name: 'Real-time Chat Feature',
    description: 'Activates the new real-time chat functionality',
    type: 'boolean',
    enabled: true,
    status: 'active',
    targetingRules: {
      environment: 'prod',
      rolloutPercentage: 25,
      userPlans: ['premium', 'enterprise']
    },
    owner: 'Engineering Team',
    tags: ['feature', 'chat']
  },
  {
    key: 'advanced-reporting',
    name: 'Advanced Reporting',
    description: 'Unlocks the advanced reporting module',
    type: 'multivariate',
    enabled: true,
    status: 'active',
    targetingRules: {
      environment: 'all',
      rolloutPercentage: 100
    },
    multivariateVariants: [
      { key: 'basic', value: 'basic', weight: 30 },
      { key: 'standard', value: 'standard', weight: 50 },
      { key: 'advanced', value: 'advanced', weight: 20 }
    ],
    defaultVariant: 'basic',
    owner: 'Analytics Team',
    tags: ['reporting', 'analytics']
  }
];

const seedUsers = [
  {
    email: 'admin@example.com',
    password: 'admin123',
    name: 'Admin User',
    role: 'admin'
  },
  {
    email: 'editor@example.com',
    password: 'editor123',
    name: 'Editor User',
    role: 'editor'
  },
  {
    email: 'viewer@example.com',
    password: 'viewer123',
    name: 'Viewer User',
    role: 'viewer'
  }
];

async function seed() {
  try {
    // Connect to MongoDB
    await mongoose.connect(process.env.MONGODB_URI || 'mongodb://localhost:27017/feature-flags');
    logger.info('✅ Connected to MongoDB');

    // Connect to Redis (optional)
    await connectRedis();

    // Clear existing data
    await Flag.deleteMany({});
    await User.deleteMany({});
    logger.info('🗑️  Cleared existing data');

    // Seed flags
    const flags = await Flag.insertMany(seedFlags);
    logger.info(`✅ Seeded ${flags.length} flags`);

    // Seed users (hash passwords first since insertMany doesn't trigger pre-save)
    const hashedUsers = await Promise.all(
      seedUsers.map(async (user) => ({
        ...user,
        password: await bcrypt.hash(user.password, 10)
      }))
    );
    const users = await User.insertMany(hashedUsers);
    logger.info(`✅ Seeded ${users.length} users`);

    logger.info('🎉 Seeding completed successfully!');
    logger.info('\n📝 Test credentials:');
    logger.info('  Admin: admin@example.com / admin123');
    logger.info('  Editor: editor@example.com / editor123');
    logger.info('  Viewer: viewer@example.com / viewer123');

    process.exit(0);
  } catch (error) {
    logger.error('❌ Seeding failed:', error);
    process.exit(1);
  }
}

seed();

