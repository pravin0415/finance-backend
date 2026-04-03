const { getDatabase } = require('../config/database');

// Get user by ID
function getUserById(userId) {
  const db = getDatabase();
  const user = db.prepare('SELECT * FROM users WHERE id = ?').get(userId);
  return user;
}

// Find user by email address
function getUserByEmail(email) {
  const db = getDatabase();
  const user = db.prepare('SELECT * FROM users WHERE email = ?').get(email);
  return user;
}

// Get all users (for admin dashboard)
function getAllUsers() {
  const db = getDatabase();
  // Don't return password hashes
  const users = db.prepare(`
    SELECT id, name, email, role, status, created_at
    FROM users
    ORDER BY created_at DESC
  `).all();
  return users;
}

// Create a new user account
function createNewUser(userData) {
  const db = getDatabase();
  const { name, email, password, role } = userData;
  
  const result = db.prepare(`
    INSERT INTO users (name, email, password, role)
    VALUES (?, ?, ?, ?)
  `).run(name, email, password, role);
  
  // Return the newly created user
  return getUserById(result.lastInsertRowid);
}

// Toggle user active/inactive status
function toggleUserActiveStatus(userId) {
  const db = getDatabase();
  const user = getUserById(userId);
  
  if (!user) {
    return null;
  }
  
  // Flip between active and inactive
  const newStatus = user.status === 'active' ? 'inactive' : 'active';
  
  db.prepare('UPDATE users SET status = ? WHERE id = ?').run(newStatus, userId);
  
  return getUserById(userId);
}

// Update user fields
function updateUserFields(userId, updates) {
  const db = getDatabase();
  
  // Only allow updating these specific fields
  const allowedFields = ['name', 'role', 'status'];
  const fieldsToUpdate = {};
  
  for (const [key, value] of Object.entries(updates)) {
    if (allowedFields.includes(key) && value !== undefined) {
      fieldsToUpdate[key] = value;
    }
  }
  
  // Nothing to update
  if (Object.keys(fieldsToUpdate).length === 0) {
    return getUserById(userId);
  }
  
  // Build the UPDATE query dynamically
  const setClauses = Object.keys(fieldsToUpdate).map(key => `${key} = ?`).join(', ');
  const values = Object.values(fieldsToUpdate);
  
  db.prepare(`UPDATE users SET ${setClauses} WHERE id = ?`).run(...values, userId);
  
  return getUserById(userId);
}

module.exports = {
  getUserById,
  getUserByEmail,
  getAllUsers,
  createNewUser,
  toggleUserActiveStatus,
  updateUserFields
};
