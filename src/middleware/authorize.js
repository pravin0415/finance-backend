const { USER_ROLES } = require('../config/constants');
const { createError } = require('./errorHandler');

// Check if user has required role
function requireRole(...allowedRoles) {
  return (req, res, next) => {
    // Make sure user is authenticated first
    if (!req.user) {
      return next(createError('Authentication required', 401));
    }
    
    // Check if user's role is in the allowed list
    if (!allowedRoles.includes(req.user.role)) {
      return next(createError('You do not have permission to perform this action', 403));
    }
    
    next();
  };
}

// Shorthand middleware for common role checks
const requireAdmin = requireRole(USER_ROLES.ADMIN);
const requireEditor = requireRole(USER_ROLES.ADMIN, USER_ROLES.EDITOR);
const requireViewer = requireRole(USER_ROLES.ADMIN, USER_ROLES.EDITOR, USER_ROLES.VIEWER);

module.exports = {
  requireRole,
  requireAdmin,
  requireEditor,
  requireViewer
};
