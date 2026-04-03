const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { getUserByEmail, createNewUser } = require('../models/userModel');
const { JWT_SECRET, TOKEN_EXPIRY, USER_ROLES } = require('../config/constants');
const { createError } = require('../middleware/errorHandler');

// Handle user login
async function handleLogin(email, password) {
  const user = getUserByEmail(email);
  
  // Don't reveal if email exists or not (security best practice)
  if (!user) {
    throw createError('Invalid email or password', 401);
  }
  
  // Check if account is active
  if (user.status !== 'active') {
    throw createError('Your account has been deactivated. Please contact support.', 401);
  }
  
  // Verify password
  const isPasswordValid = await bcrypt.compare(password, user.password);
  if (!isPasswordValid) {
    throw createError('Invalid email or password', 401);
  }
  
  // Generate JWT token
  const token = jwt.sign(
    { id: user.id, role: user.role },
    JWT_SECRET,
    { expiresIn: TOKEN_EXPIRY }
  );
  
  // Don't send password back to client
  const { password: _, ...userWithoutPassword } = user;
  
  return {
    token,
    user: userWithoutPassword
  };
}

// Handle new user registration
async function handleRegistration(userData) {
  const { name, email, password, role = USER_ROLES.VIEWER } = userData;
  
  // Check if email is already in use
  const existingUser = getUserByEmail(email);
  if (existingUser) {
    throw createError('This email is already registered', 409);
  }
  
  // Hash the password
  const hashedPassword = await bcrypt.hash(password, 12);
  
  // Create the user
  const newUser = createNewUser({
    name,
    email,
    password: hashedPassword,
    role
  });
  
  // Remove password from response
  const { password: _, ...userWithoutPassword } = newUser;
  
  return {
    user: userWithoutPassword
  };
}

module.exports = {
  handleLogin,
  handleRegistration
};
