const ActivityLog = require('../models/ActivityLog');
const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
const moment = require('moment');

class ActivityLogger {
  constructor() {
    this.sessionStore = new Map(); // In-memory session tracking
  }

  // Generate or retrieve session ID
  getSessionId(req) {
    if (!req.session) {
      req.session = {};
    }
    
    if (!req.session.id) {
      req.session.id = uuidv4();
    }
    
    return req.session.id;
  }

  // Extract device information from user agent
  parseUserAgent(userAgent) {
    if (!userAgent) return {};
    
    const isMobile = /Mobile|Android|iPhone|iPad/.test(userAgent);
    let browser = 'Unknown';
    let os = 'Unknown';
    
    // Browser detection
    if (userAgent.includes('Chrome')) browser = 'Chrome';
    else if (userAgent.includes('Firefox')) browser = 'Firefox';
    else if (userAgent.includes('Safari')) browser = 'Safari';
    else if (userAgent.includes('Edge')) browser = 'Edge';
    
    // OS detection
    if (userAgent.includes('Windows')) os = 'Windows';
    else if (userAgent.includes('Mac')) os = 'macOS';
    else if (userAgent.includes('Linux')) os = 'Linux';
    else if (userAgent.includes('Android')) os = 'Android';
    else if (userAgent.includes('iOS')) os = 'iOS';
    
    return {
      browser,
      os,
      device: isMobile ? 'Mobile' : 'Desktop',
      isMobile
    };
  }

  // Extract JWT token information
  extractTokenInfo(req) {
    const token = req.headers.authorization?.replace('Bearer ', '');
    if (!token) return null;

    try {
      const decoded = jwt.decode(token, { complete: true });
      return {
        token,
        payload: decoded?.payload || {}
      };
    } catch (error) {
      return { token, payload: {}, error: error.message };
    }
  }

  // Main logging middleware
  logActivity() {
    return async (req, res, next) => {
      const startTime = Date.now();
      const sessionId = this.getSessionId(req);
      const tokenInfo = this.extractTokenInfo(req);
      
      // Store original res.json to capture response
      const originalJson = res.json;
      let responseData = null;
      
      res.json = function(data) {
        responseData = data;
        return originalJson.call(this, data);
      };

      // Continue to next middleware
      next();

      // Log after response is sent
      res.on('finish', async () => {
        try {
          const endTime = Date.now();
          const responseTime = endTime - startTime;

          const logData = {
            sessionId,
            userId: req.user?.id || tokenInfo?.payload?.userId || null,
            userEmail: req.user?.email || tokenInfo?.payload?.email || null,
            
            // JWT Information
            jwtToken: tokenInfo?.token || null,
            tokenPayload: tokenInfo?.payload || null,
            
            // Activity Details
            activityType: this.determineActivityType(req, res),
            endpoint: req.originalUrl || req.url,
            method: req.method,
            requestBody: this.sanitizeRequestBody(req.body),
            queryParams: req.query,
            
            // Response Information
            statusCode: res.statusCode,
            responseTime,
            success: res.statusCode < 400,
            
            // Client Information
            ipAddress: req.ip || req.connection.remoteAddress,
            userAgent: req.get('User-Agent'),
            deviceInfo: this.parseUserAgent(req.get('User-Agent')),
            
            // Error Information
            error: res.statusCode >= 400 ? {
              message: responseData?.message || 'Unknown error',
              code: responseData?.code || res.statusCode
            } : null,
            
            // Security Flags
            securityFlags: this.analyzeSecurityFlags(req, res, tokenInfo),
            
            // Metadata
            metadata: {
              referer: req.get('Referer'),
              origin: req.get('Origin'),
              contentType: req.get('Content-Type'),
              responseSize: JSON.stringify(responseData || {}).length
            },
            
            timestamp: new Date()
          };

          await ActivityLog.create(logData);
        } catch (error) {
          console.error('Activity logging error:', error.message);
        }
      });
    };
  }

  // Determine activity type based on request
  determineActivityType(req, res) {
    const { method, originalUrl } = req;
    const url = originalUrl.toLowerCase();
    
    if (url.includes('/auth/login')) return 'LOGIN';
    if (url.includes('/auth/logout')) return 'LOGOUT';
    if (url.includes('/auth/register')) return 'REGISTER';
    if (url.includes('/appointments') && method === 'POST') return 'APPOINTMENT_BOOK';
    if (url.includes('/appointments') && method === 'DELETE') return 'APPOINTMENT_CANCEL';
    if (url.includes('/appointments') && method === 'PUT') return 'APPOINTMENT_UPDATE';
    if (url.includes('/resources')) return 'RESOURCE_ACCESS';
    if (url.includes('/messages')) return 'MESSAGE_SEND';
    if (res.statusCode >= 400) return 'ERROR';
    
    return 'API_REQUEST';
  }

  // Sanitize request body to remove sensitive data
  sanitizeRequestBody(body) {
    if (!body) return null;
    
    const sanitized = { ...body };
    const sensitiveFields = ['password', 'token', 'secret', 'key'];
    
    sensitiveFields.forEach(field => {
      if (sanitized[field]) {
        sanitized[field] = '***masked***';
      }
    });
    
    return sanitized;
  }

  // Analyze security flags
  analyzeSecurityFlags(req, res, tokenInfo) {
    const flags = {
      suspiciousActivity: false,
      multipleFailedAttempts: false,
      unusualLocation: false,
      tokenExpired: false
    };

    // Check for token expiration
    if (tokenInfo?.payload?.exp) {
      const now = Math.floor(Date.now() / 1000);
      flags.tokenExpired = tokenInfo.payload.exp < now;
    }

    // Check for multiple failed attempts (simplified)
    if (res.statusCode === 401 || res.statusCode === 403) {
      flags.multipleFailedAttempts = true;
    }

    // Check for suspicious activity patterns
    if (res.statusCode >= 400 && req.method === 'POST') {
      flags.suspiciousActivity = true;
    }

    return flags;
  }

  // Log specific JWT token events
  async logTokenEvent(eventType, tokenData, userId = null, metadata = {}) {
    try {
      const logData = {
        sessionId: uuidv4(),
        userId,
        activityType: eventType,
        jwtToken: tokenData.token,
        tokenPayload: tokenData.payload,
        success: eventType !== 'TOKEN_VALIDATION_FAILED',
        metadata,
        timestamp: new Date()
      };

      await ActivityLog.create(logData);
    } catch (error) {
      console.error('Token event logging error:', error.message);
    }
  }

  // Get user activity summary
  async getUserActivitySummary(userId, days = 7) {
    try {
      const since = moment().subtract(days, 'days').toDate();
      
      const summary = await ActivityLog.aggregate([
        {
          $match: {
            userId,
            timestamp: { $gte: since }
          }
        },
        {
          $group: {
            _id: '$activityType',
            count: { $sum: 1 },
            lastActivity: { $max: '$timestamp' }
          }
        },
        {
          $sort: { count: -1 }
        }
      ]);

      return summary;
    } catch (error) {
      console.error('Error getting user activity summary:', error.message);
      return [];
    }
  }

  // Get security alerts
  async getSecurityAlerts(hours = 24) {
    try {
      return await ActivityLog.findSecurityEvents(hours);
    } catch (error) {
      console.error('Error getting security alerts:', error.message);
      return [];
    }
  }
}

module.exports = new ActivityLogger();
