const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('./config/database');
const mongoConnection = require('./config/mongodb');
const activityLogger = require('./middleware/activityLogger');
const authRoutes = require('./routes/auth');
const resourceRoutes = require('./routes/resources');
const messageRoutes = require('./routes/messages');
const appointmentRoutes = require('./routes/appointments');
const logRoutes = require('./routes/logs');

const app = express();
const PORT = process.env.PORT || 5000;

// Middleware
app.use(cors({
  origin: process.env.FRONTEND_URL || 'http://localhost:3000',
  credentials: true
}));
app.use(express.json());
app.use(express.urlencoded({ extended: true }));

// Session middleware for activity logging
app.use((req, res, next) => {
  req.session = req.session || {};
  next();
});

// Activity logging middleware
app.use(activityLogger.logActivity());

// Routes
app.use('/api/auth', authRoutes);
app.use('/api/resources', resourceRoutes);
app.use('/api/messages', messageRoutes);
app.use('/api/appointments', appointmentRoutes);
app.use('/api/logs', logRoutes);

// Health check endpoint
app.get('/api/health', (req, res) => {
  res.json({ 
    status: 'OK', 
    message: 'Health Management API is running',
    timestamp: new Date().toISOString()
  });
});

// 404 handler
app.use('*', (req, res) => {
  res.status(404).json({ error: 'Route not found' });
});

// Error handling middleware
app.use((error, req, res, next) => {
  console.error('Server error:', error);
  res.status(500).json({ error: 'Internal server error' });
});

// Start server
const startServer = async () => {
  try {
    // Initialize MySQL connection
    await testConnection();
    console.log('✅ MySQL database connected');
    
    // Initialize MongoDB connection for logging
    await mongoConnection.connect();
    console.log('✅ MongoDB Atlas connected for logging');
    
    app.listen(PORT, () => {
      console.log(`🚀 Server running on port ${PORT}`);
      console.log(`📊 Health check: http://localhost:${PORT}/api/health`);
      console.log(`📋 Activity logs: http://localhost:${PORT}/api/logs`);
    });
  } catch (error) {
    console.error('Failed to start server:', error);
    process.exit(1);
  }
};

// Graceful shutdown
process.on('SIGINT', async () => {
  console.log('\n🔄 Shutting down gracefully...');
  await mongoConnection.disconnect();
  process.exit(0);
});

startServer();
