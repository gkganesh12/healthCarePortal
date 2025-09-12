const mongoose = require('mongoose');

class MongoDBConnection {
  constructor() {
    this.connection = null;
  }

  async connect() {
    try {
      if (this.connection) {
        return this.connection;
      }

      const mongoURI = process.env.MONGODB_URI || 'mongodb://localhost:27017/healthcare_logs';
      
      this.connection = await mongoose.connect(mongoURI, {
        maxPoolSize: 10,
        serverSelectionTimeoutMS: 5000,
        socketTimeoutMS: 45000,
      });

      console.log('✅ MongoDB Atlas connected successfully for logging');
      return this.connection;
    } catch (error) {
      console.error('❌ MongoDB connection error:', error.message);
      throw error;
    }
  }

  async disconnect() {
    try {
      if (this.connection) {
        await mongoose.disconnect();
        this.connection = null;
        console.log('MongoDB disconnected');
      }
    } catch (error) {
      console.error('Error disconnecting from MongoDB:', error.message);
    }
  }

  getConnection() {
    return this.connection;
  }
}

module.exports = new MongoDBConnection();
