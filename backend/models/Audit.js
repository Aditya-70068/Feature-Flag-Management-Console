import mongoose from 'mongoose';

const auditSchema = new mongoose.Schema({
  flagKey: {
    type: String,
    required: true,
    index: true
  },
  action: {
    type: String,
    required: true,
    enum: ['create', 'update', 'delete', 'activate', 'archive', 'enable', 'disable']
  },
  userId: {
    type: String,
    required: true
  },
  userName: {
    type: String
  },
  changes: {
    type: Map,
    of: mongoose.Schema.Types.Mixed
  },
  oldValue: {
    type: mongoose.Schema.Types.Mixed
  },
  newValue: {
    type: mongoose.Schema.Types.Mixed
  },
  diff: {
    type: String
  },
  ipAddress: {
    type: String
  },
  userAgent: {
    type: String
  },
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  }
}, {
  timestamps: false
});

// Indexes
auditSchema.index({ flagKey: 1, timestamp: -1 });
auditSchema.index({ userId: 1, timestamp: -1 });
auditSchema.index({ timestamp: -1 });

export default mongoose.model('Audit', auditSchema);

