import mongoose from 'mongoose';

const targetingRuleSchema = new mongoose.Schema({
  environment: {
    type: String,
    enum: ['dev', 'stage', 'prod', 'all'],
    default: 'all'
  },
  userSegments: [{
    type: String
  }],
  userRoles: [{
    type: String
  }],
  userRegions: [{
    type: String
  }],
  userPlans: [{
    type: String
  }],
  rolloutPercentage: {
    type: Number,
    min: 0,
    max: 100,
    default: 100
  }
}, { _id: false });

const multivariateVariantSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true
  },
  value: {
    type: mongoose.Schema.Types.Mixed,
    required: true
  },
  weight: {
    type: Number,
    min: 0,
    max: 100,
    default: 0
  }
}, { _id: false });

const flagSchema = new mongoose.Schema({
  key: {
    type: String,
    required: true,
    unique: true,
    trim: true,
    lowercase: true,
    match: [/^[a-z0-9_-]+$/, 'Key must contain only lowercase letters, numbers, hyphens, and underscores']
  },
  name: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    trim: true
  },
  type: {
    type: String,
    enum: ['boolean', 'multivariate'],
    default: 'boolean'
  },
  enabled: {
    type: Boolean,
    default: false
  },
  status: {
    type: String,
    enum: ['draft', 'active', 'archived'],
    default: 'draft'
  },
  targetingRules: {
    type: targetingRuleSchema,
    default: () => ({})
  },
  multivariateVariants: [multivariateVariantSchema],
  defaultVariant: {
    type: mongoose.Schema.Types.Mixed,
    default: false
  },
  owner: {
    type: String,
    trim: true
  },
  tags: [{
    type: String,
    trim: true
  }],
  metadata: {
    type: Map,
    of: String
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  },
  archivedAt: {
    type: Date
  }
}, {
  timestamps: true
});

// Indexes
// Note: 'key' index is automatically created by unique: true, so we don't need to add it explicitly
flagSchema.index({ status: 1 });
flagSchema.index({ tags: 1 });
flagSchema.index({ createdAt: -1 });

// Pre-save hook
flagSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  if (this.status === 'archived' && !this.archivedAt) {
    this.archivedAt = Date.now();
  }
  next();
});

export default mongoose.model('Flag', flagSchema);

