const jwt = require('jsonwebtoken');
const { pool } = require('../config/database');
const activityLogger = require('./activityLogger');

const authenticateToken = async (req, res, next) => {
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    // Log failed authentication attempt
    await activityLogger.logTokenEvent('TOKEN_VALIDATION_FAILED', 
      { token: null, payload: {} }, 
      null, 
      { reason: 'No token provided', ip: req.ip }
    );
    return res.status(401).json({ error: 'Access token required' });
  }

  try {
    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    
    // Log successful token validation
    await activityLogger.logTokenEvent('TOKEN_VALIDATION', 
      { token, payload: decoded }, 
      decoded.userId, 
      { ip: req.ip, endpoint: req.originalUrl }
    );
    
    // Verify user still exists in database and get role
    const [users] = await pool.execute(
      'SELECT id, name, email, role FROM users WHERE id = ?',
      [decoded.userId]
    );

    if (users.length === 0) {
      await activityLogger.logTokenEvent('TOKEN_VALIDATION_FAILED', 
        { token, payload: decoded }, 
        decoded.userId, 
        { reason: 'User not found', ip: req.ip }
      );
      return res.status(401).json({ error: 'User not found' });
    }

    req.user = users[0];
    req.tokenPayload = decoded;
    next();
  } catch (error) {
    // Log token validation failure
    await activityLogger.logTokenEvent('TOKEN_VALIDATION_FAILED', 
      { token, payload: {} }, 
      null, 
      { reason: error.message, ip: req.ip }
    );
    return res.status(403).json({ error: 'Invalid or expired token' });
  }
};

// Role-based access control middleware
const requireRole = (allowedRoles) => {
  return async (req, res, next) => {
    const authHeader = req.headers['authorization'];
    const token = authHeader && authHeader.split(' ')[1];

    if (!token) {
      await activityLogger.logTokenEvent('TOKEN_VALIDATION_FAILED', 
        { token: null, payload: {} }, 
        null, 
        { reason: 'No token provided', ip: req.ip }
      );
      return res.status(401).json({ error: 'Access token required' });
    }

    try {
      const decoded = jwt.verify(token, process.env.JWT_SECRET);
      
      // Get user with role from database
      const [users] = await pool.execute(
        'SELECT id, name, email, role FROM users WHERE id = ?',
        [decoded.userId]
      );

      if (users.length === 0) {
        await activityLogger.logTokenEvent('TOKEN_VALIDATION_FAILED', 
          { token, payload: decoded }, 
          decoded.userId, 
          { reason: 'User not found', ip: req.ip }
        );
        return res.status(401).json({ error: 'User not found' });
      }

      req.user = users[0];
      req.tokenPayload = decoded;

      // Check if user has required role
      if (!allowedRoles.includes(req.user.role)) {
        await activityLogger.logTokenEvent('ROLE_ACCESS_DENIED', 
          { requiredRoles: allowedRoles, userRole: req.user.role }, 
          req.user.id, 
          { ip: req.ip, endpoint: req.originalUrl }
        );
        return res.status(403).json({ 
          error: 'Access denied. Insufficient permissions.',
          requiredRole: allowedRoles,
          userRole: req.user.role 
        });
      }

      next();
    } catch (error) {
      await activityLogger.logTokenEvent('TOKEN_VALIDATION_FAILED', 
        { token, payload: {} }, 
        null, 
        { reason: error.message, ip: req.ip }
      );
      return res.status(403).json({ error: 'Invalid or expired token' });
    }
  };
};

// Specific role middleware functions
const requireAdmin = requireRole(['admin']);
const requireDoctor = requireRole(['doctor', 'admin']);
const requirePatient = requireRole(['patient', 'doctor', 'admin']);
const requireDoctorOrAdmin = requireRole(['doctor', 'admin']);

module.exports = { 
  authenticateToken, 
  requireRole, 
  requireAdmin, 
  requireDoctor, 
  requirePatient, 
  requireDoctorOrAdmin 
};
