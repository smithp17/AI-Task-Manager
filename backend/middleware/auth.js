const jwt = require('jsonwebtoken');
const User = require('../models/User');

const JWT_SECRET = process.env.JWT_SECRET || 'your-super-secret-jwt-key-change-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

class AuthMiddleware {
  // Generate JWT token
  generateToken(userId) {
    return jwt.sign(
      { userId },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );
  }

  // Verify JWT token and return user
  async getUser(authToken) {
    try {
      console.log('Received auth token:', authToken); // Debug log
      
      // Extract token from "Bearer TOKEN" format
      let token = authToken;
      if (authToken && authToken.startsWith('Bearer ')) {
        token = authToken.replace('Bearer ', '');
      }
      
      console.log('Processed token:', token); // Debug log
      
      if (!token || token === 'null' || token === 'undefined') {
        console.log('No valid token provided'); // Debug log
        return null;
      }

      // Verify the token
      const decoded = jwt.verify(token, JWT_SECRET);
      console.log('Decoded token:', decoded); // Debug log
      
      // Find user by ID
      const user = await User.findById(decoded.userId);
      console.log('Found user:', user ? user.username : 'null'); // Debug log
      
      return user;
    } catch (error) {
      console.error('Auth error:', error.message);
      return null;
    }
  }

  // Middleware function for protecting routes
  requireAuth(resolver) {
    return (parent, args, context, info) => {
      if (!context.user) {
        throw new Error('Authentication required. Please log in.');
      }
      return resolver(parent, args, context, info);
    };
  }

  // Optional auth - doesn't throw error if no user
  optionalAuth(resolver) {
    return (parent, args, context, info) => {
      return resolver(parent, args, context, info);
    };
  }

  // Check if user owns resource
  requireOwnership(resolver, getResourceUserId) {
    return async (parent, args, context, info) => {
      if (!context.user) {
        throw new Error('Authentication required. Please log in.');
      }

      const resourceUserId = await getResourceUserId(args, context);
      
      if (resourceUserId.toString() !== context.user.id.toString()) {
        throw new Error('Access denied. You can only access your own resources.');
      }

      return resolver(parent, args, context, info);
    };
  }
}

module.exports = new AuthMiddleware();