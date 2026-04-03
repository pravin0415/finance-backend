const jwt = require('jsonwebtoken');
const { JWT_SECRET } = require('../config/constants');
const { createError } = require('./errorHandler');

// Middleware to verify JWT token and attach user info to request
function requireAuth(req, res, next) {
  try {
    // Check for token in Authorization header
    const authHeader = req.headers.authorization;
    
    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw createError('No token provided', 401);
    }
    
    // Extract token from "Bearer <token>"
    const token = authHeader.split(' ')[1];
    
    // Verify and decode the token
    const decoded = jwt.verify(token, JWT_SECRET);
    
    // Attach user info to request object for use in route handlers
    req.user = {
      id: decoded.id,
      role: decoded.role
    };
    
    next();
  } catch (error) {
    if (error.name === 'JsonWebTokenError') {
      return next(createError('Invalid token', 401));
    }
    if (error.name === 'TokenExpiredError') {
      return next(createError('Token expired', 401));
    }
    next(error);
  }
}

// Optional auth - attaches user if token exists but doesn't fail if missing
function optionalAuth(req, res, next) {
  const authHeader = req.headers.authorization;
  
  if (!authHeader || !authHeader.startsWith('Bearer ')) {
    return next(); // Continue without user
  }
  
  try {
    const token = authHeader.split(' ')[1];
    const decoded = jwt.verify(token, JWT_SECRET);
    req.user = {
      id: decoded.id,
      role: decoded.role
    };
  } catch (error) {
    // Ignore errors for optional auth
  }
  
  next();
}

module.exports = {
  requireAuth,
  optionalAuth
};
