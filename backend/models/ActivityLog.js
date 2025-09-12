const mongoose = require('mongoose');

// Flexible activity log schema for comprehensive tracking
const activityLogSchema = new mongoose.Schema({
  // Session Information
  sessionId: {
    type: String,
    required: true,
    index: true
  },
  
  // User Information
  userId: {
    type: String,
    required: false,
    index: true
  },
  userEmail: {
    type: String,
    required: false,
    index: true
  },
  
  // JWT Token Information
  jwtToken: {
    type: String,
    required: false,
    select: false // Don't return token in queries by default
  },
  tokenPayload: {
    userId: String,
    email: String,
    iat: Number,
    exp: Number,
    jti: String // JWT ID for token tracking
  },
  
  // Activity Details
  activityType: {
    type: String,
    required: true,
    enum: [
      'LOGIN',
      'LOGOUT', 
      'REGISTER',
      'TOKEN_REFRESH',
      'TOKEN_VALIDATION',
      'PASSWORD_CHANGE',
      'PROFILE_UPDATE',
      'APPOINTMENT_BOOK',
      'APPOINTMENT_CANCEL',
      'APPOINTMENT_UPDATE',
      'RESOURCE_ACCESS',
      'MESSAGE_SEND',
      'API_REQUEST',
      'ERROR',
      'SECURITY_EVENT'
    ],
    index: true
  },
  
  // Request Information
  endpoint: String,
  method: {
    type: String,
    enum: ['GET', 'POST', 'PUT', 'DELETE', 'PATCH']
  },
  requestBody: mongoose.Schema.Types.Mixed,
  queryParams: mongoose.Schema.Types.Mixed,
  
  // Response Information
  statusCode: Number,
  responseTime: Number, // in milliseconds
  success: {
    type: Boolean,
    default: true
  },
  
  // Client Information
  ipAddress: String,
  userAgent: String,
  deviceInfo: {
    browser: String,
    os: String,
    device: String,
    isMobile: Boolean
  },
  
  // Location Information (optional)
  location: {
    country: String,
    region: String,
    city: String,
    timezone: String
  },
  
  // Error Information
  error: {
    message: String,
    stack: String,
    code: String
  },
  
  // Additional Metadata
  metadata: {
    type: mongoose.Schema.Types.Mixed,
    default: {}
  },
  
  // Security Flags
  securityFlags: {
    suspiciousActivity: {
      type: Boolean,
      default: false
    },
    multipleFailedAttempts: {
      type: Boolean,
      default: false
    },
    unusualLocation: {
      type: Boolean,
      default: false
    },
    tokenExpired: {
      type: Boolean,
      default: false
    }
  },
  
  // Timestamps
  timestamp: {
    type: Date,
    default: Date.now,
    index: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true,
  collection: 'activity_logs'
});

// Indexes for better query performance
activityLogSchema.index({ userId: 1, timestamp: -1 });
activityLogSchema.index({ activityType: 1, timestamp: -1 });
activityLogSchema.index({ sessionId: 1, timestamp: -1 });
activityLogSchema.index({ 'tokenPayload.jti': 1 });
activityLogSchema.index({ ipAddress: 1, timestamp: -1 });
activityLogSchema.index({ 'securityFlags.suspiciousActivity': 1 });

// TTL index to automatically delete old logs after 90 days
activityLogSchema.index({ createdAt: 1 }, { expireAfterSeconds: 7776000 });

// Static methods for common queries
activityLogSchema.statics.findByUser = function(userId, limit = 50) {
  return this.find({ userId })
    .sort({ timestamp: -1 })
    .limit(limit)
    .select('-jwtToken');
};

activityLogSchema.statics.findBySession = function(sessionId) {
  return this.find({ sessionId })
    .sort({ timestamp: -1 })
    .select('-jwtToken');
};

activityLogSchema.statics.findSecurityEvents = function(hours = 24) {
  const since = new Date(Date.now() - hours * 60 * 60 * 1000);
  return this.find({
    timestamp: { $gte: since },
    $or: [
      { 'securityFlags.suspiciousActivity': true },
      { 'securityFlags.multipleFailedAttempts': true },
      { activityType: 'SECURITY_EVENT' }
    ]
  }).sort({ timestamp: -1 });
};

activityLogSchema.statics.getLoginStats = function(userId, days = 30) {
  const since = new Date(Date.now() - days * 24 * 60 * 60 * 1000);
  return this.aggregate([
    {
      $match: {
        userId,
        activityType: { $in: ['LOGIN', 'LOGOUT'] },
        timestamp: { $gte: since }
      }
    },
    {
      $group: {
        _id: {
          $dateToString: { format: '%Y-%m-%d', date: '$timestamp' }
        },
        loginCount: {
          $sum: { $cond: [{ $eq: ['$activityType', 'LOGIN'] }, 1, 0] }
        },
        logoutCount: {
          $sum: { $cond: [{ $eq: ['$activityType', 'LOGOUT'] }, 1, 0] }
        }
      }
    },
    { $sort: { _id: 1 } }
  ]);
};

// Instance methods
activityLogSchema.methods.maskSensitiveData = function() {
  const log = this.toObject();
  delete log.jwtToken;
  if (log.requestBody && log.requestBody.password) {
    log.requestBody.password = '***masked***';
  }
  return log;
};

module.exports = mongoose.model('ActivityLog', activityLogSchema);
