const {
  getUserById,
  getAllUsers,
  toggleUserActiveStatus,
  updateUserFields
} = require('../models/userModel');
const { createError } = require('../middleware/errorHandler');

// Get all users
function fetchAllUsers() {
  return getAllUsers();
}

// Get a single user by ID
function fetchUser(userId) {
  const user = getUserById(userId);
  
  if (!user) {
    throw createError('User not found', 404);
  }
  
  // Don't send password hash
  const { password, ...userWithoutPassword } = user;
  return userWithoutPassword;
}

// Update user information
function updateUser(userId, updates) {
  const user = getUserById(userId);
  
  if (!user) {
    throw createError('User not found', 404);
  }
  
  const updatedUser = updateUserFields(userId, updates);
  
  // Don't send password hash
  const { password, ...userWithoutPassword } = updatedUser;
  return userWithoutPassword;
}

// Toggle user status between active and inactive
function toggleStatus(userId) {
  const user = getUserById(userId);
  
  if (!user) {
    throw createError('User not found', 404);
  }
  
  const updatedUser = toggleUserActiveStatus(userId);
  
  // Don't send password hash
  const { password, ...userWithoutPassword } = updatedUser;
  return userWithoutPassword;
}

module.exports = {
  fetchAllUsers,
  fetchUser,
  updateUser,
  toggleStatus
};
