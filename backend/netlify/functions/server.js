const serverless = require('serverless-http');
const express = require('express');
const cors = require('cors');
require('dotenv').config();

const { testConnection } = require('../../config/database');
const mongoConnection = require('../../config/mongodb');
const activityLogger = require('../../middleware/activityLogger');
const authRoutes = require('../../routes/auth');
const resourceRoutes = require('../../routes/resources');
const messageRoutes = require('../../routes/messages');
const appointmentRoutes = require('../../routes/appointments');
const logRoutes = require('../../routes/logs');

const app = express();

// Middleware
app.use(cors({
  origin: ['https://healthcare-gilt-three-29.vercel.app', 'http://localhost:3005'],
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
    message: 'Health Management API is running on Netlify',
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

// Initialize connections
let isInitialized = false;

const initializeConnections = async () => {
  if (isInitialized) return;
  
  try {
    // Initialize MySQL connection
    await testConnection();
    console.log('✅ MySQL database connected');
    
    // Initialize MongoDB connection for logging
    await mongoConnection.connect();
    console.log('✅ MongoDB Atlas connected for logging');
    
    isInitialized = true;
  } catch (error) {
    console.error('Failed to initialize connections:', error);
  }
};

// Wrap the app with serverless-http
const handler = serverless(app);

module.exports.handler = async (event, context) => {
  // Initialize connections on first request
  await initializeConnections();
  
  // Handle the request
  return await handler(event, context);
};
