const express = require('express');
const router = express.Router();
const ActivityLog = require('../models/ActivityLog');
const { authenticateToken } = require('../middleware/auth');
const activityLogger = require('../middleware/activityLogger');

// Get user's activity logs
router.get('/user/:userId', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const { limit = 50, page = 1, activityType } = req.query;
    
    // Check if user can access these logs (admin or own logs)
    if (req.user.id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const query = { userId };
    if (activityType) {
      query.activityType = activityType;
    }

    const logs = await ActivityLog.find(query)
      .select('-jwtToken') // Exclude sensitive token data
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await ActivityLog.countDocuments(query);

    res.json({
      logs: logs.map(log => log.maskSensitiveData()),
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Error fetching user logs:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get activity summary for a user
router.get('/summary/:userId', authenticateToken, async (req, res) => {
  try {
    const { userId } = req.params;
    const { days = 7 } = req.query;
    
    // Check permissions
    if (req.user.id !== userId && req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Access denied' });
    }

    const summary = await activityLogger.getUserActivitySummary(userId, parseInt(days));
    const loginStats = await ActivityLog.getLoginStats(userId, parseInt(days));

    res.json({
      activitySummary: summary,
      loginStats,
      period: `${days} days`
    });
  } catch (error) {
    console.error('Error fetching activity summary:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get security alerts (admin only)
router.get('/security-alerts', authenticateToken, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const { hours = 24 } = req.query;
    const alerts = await activityLogger.getSecurityAlerts(parseInt(hours));

    res.json({
      alerts: alerts.map(alert => alert.maskSensitiveData()),
      period: `${hours} hours`
    });
  } catch (error) {
    console.error('Error fetching security alerts:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Get system-wide activity statistics (admin only)
router.get('/stats', authenticateToken, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const { days = 7 } = req.query;
    const since = new Date(Date.now() - parseInt(days) * 24 * 60 * 60 * 1000);

    const stats = await ActivityLog.aggregate([
      {
        $match: {
          timestamp: { $gte: since }
        }
      },
      {
        $group: {
          _id: null,
          totalActivities: { $sum: 1 },
          uniqueUsers: { $addToSet: '$userId' },
          uniqueSessions: { $addToSet: '$sessionId' },
          errorCount: {
            $sum: { $cond: [{ $eq: ['$success', false] }, 1, 0] }
          },
          loginCount: {
            $sum: { $cond: [{ $eq: ['$activityType', 'LOGIN'] }, 1, 0] }
          },
          appointmentCount: {
            $sum: { $cond: [{ $eq: ['$activityType', 'APPOINTMENT_BOOK'] }, 1, 0] }
          }
        }
      },
      {
        $project: {
          _id: 0,
          totalActivities: 1,
          uniqueUsers: { $size: '$uniqueUsers' },
          uniqueSessions: { $size: '$uniqueSessions' },
          errorCount: 1,
          loginCount: 1,
          appointmentCount: 1,
          errorRate: {
            $multiply: [
              { $divide: ['$errorCount', '$totalActivities'] },
              100
            ]
          }
        }
      }
    ]);

    // Activity by type
    const activityByType = await ActivityLog.aggregate([
      {
        $match: {
          timestamp: { $gte: since }
        }
      },
      {
        $group: {
          _id: '$activityType',
          count: { $sum: 1 }
        }
      },
      {
        $sort: { count: -1 }
      }
    ]);

    // Daily activity trend
    const dailyTrend = await ActivityLog.aggregate([
      {
        $match: {
          timestamp: { $gte: since }
        }
      },
      {
        $group: {
          _id: {
            $dateToString: { format: '%Y-%m-%d', date: '$timestamp' }
          },
          count: { $sum: 1 },
          uniqueUsers: { $addToSet: '$userId' }
        }
      },
      {
        $project: {
          date: '$_id',
          count: 1,
          uniqueUsers: { $size: '$uniqueUsers' }
        }
      },
      {
        $sort: { date: 1 }
      }
    ]);

    res.json({
      overview: stats[0] || {},
      activityByType,
      dailyTrend,
      period: `${days} days`
    });
  } catch (error) {
    console.error('Error fetching system stats:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Search logs with filters (admin only)
router.post('/search', authenticateToken, async (req, res) => {
  try {
    // Check if user is admin
    if (req.user.role !== 'admin') {
      return res.status(403).json({ message: 'Admin access required' });
    }

    const {
      userId,
      activityType,
      ipAddress,
      dateFrom,
      dateTo,
      success,
      searchTerm,
      limit = 100,
      page = 1
    } = req.body;

    const query = {};

    // Build search query
    if (userId) query.userId = userId;
    if (activityType) query.activityType = activityType;
    if (ipAddress) query.ipAddress = ipAddress;
    if (success !== undefined) query.success = success;
    
    if (dateFrom || dateTo) {
      query.timestamp = {};
      if (dateFrom) query.timestamp.$gte = new Date(dateFrom);
      if (dateTo) query.timestamp.$lte = new Date(dateTo);
    }

    // Text search in endpoint or error message
    if (searchTerm) {
      query.$or = [
        { endpoint: { $regex: searchTerm, $options: 'i' } },
        { 'error.message': { $regex: searchTerm, $options: 'i' } },
        { userEmail: { $regex: searchTerm, $options: 'i' } }
      ];
    }

    const logs = await ActivityLog.find(query)
      .select('-jwtToken')
      .sort({ timestamp: -1 })
      .limit(parseInt(limit))
      .skip((parseInt(page) - 1) * parseInt(limit));

    const total = await ActivityLog.countDocuments(query);

    res.json({
      logs: logs.map(log => log.maskSensitiveData()),
      pagination: {
        page: parseInt(page),
        limit: parseInt(limit),
        total,
        pages: Math.ceil(total / parseInt(limit))
      }
    });
  } catch (error) {
    console.error('Error searching logs:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Manual log entry (for testing or special events)
router.post('/manual', authenticateToken, async (req, res) => {
  try {
    const {
      activityType,
      description,
      metadata = {}
    } = req.body;

    const logData = {
      sessionId: req.sessionId || 'manual',
      userId: req.user.id,
      userEmail: req.user.email,
      activityType,
      endpoint: '/api/logs/manual',
      method: 'POST',
      success: true,
      ipAddress: req.ip,
      userAgent: req.get('User-Agent'),
      metadata: {
        ...metadata,
        description,
        manualEntry: true
      },
      timestamp: new Date()
    };

    const log = await ActivityLog.create(logData);
    res.json({ 
      message: 'Log entry created successfully',
      logId: log._id
    });
  } catch (error) {
    console.error('Error creating manual log:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

module.exports = router;
