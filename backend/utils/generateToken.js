const jwt = require('jsonwebtoken');
const { v4: uuidv4 } = require('uuid');
require('dotenv').config();

// Generate JWT token for testing
function generateJWTToken(userId, email, name) {
  const payload = {
    userId: userId,
    email: email,
    name: name,
    iat: Math.floor(Date.now() / 1000),
    exp: Math.floor(Date.now() / 1000) + (7 * 24 * 60 * 60), // 7 days
    jti: uuidv4() // JWT ID for tracking
  };

  const token = jwt.sign(payload, process.env.JWT_SECRET);
  
  return {
    token,
    payload,
    expiresIn: '7 days',
    expiresAt: new Date(payload.exp * 1000).toISOString()
  };
}

// Test user data
const testUser = {
  id: '1',
  email: 'test@healthcare.com',
  name: 'Test User'
};

// Generate token
const tokenData = generateJWTToken(testUser.id, testUser.email, testUser.name);

console.log('🔐 JWT Token Generated Successfully!');
console.log('=====================================');
console.log('User ID:', testUser.id);
console.log('Email:', testUser.email);
console.log('Name:', testUser.name);
console.log('=====================================');
console.log('JWT Token:');
console.log(tokenData.token);
console.log('=====================================');
console.log('Token Payload:');
console.log(JSON.stringify(tokenData.payload, null, 2));
console.log('=====================================');
console.log('Expires In:', tokenData.expiresIn);
console.log('Expires At:', tokenData.expiresAt);
console.log('=====================================');
console.log('Usage:');
console.log('Authorization: Bearer', tokenData.token);
console.log('=====================================');

// Verify token
try {
  const decoded = jwt.verify(tokenData.token, process.env.JWT_SECRET);
  console.log('✅ Token verification successful!');
  console.log('Decoded payload:', JSON.stringify(decoded, null, 2));
} catch (error) {
  console.log('❌ Token verification failed:', error.message);
}

module.exports = { generateJWTToken };
