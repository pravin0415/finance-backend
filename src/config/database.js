const Database = require('better-sqlite3');
const path = require('path');

const DB_PATH = path.join(__dirname, '../../database.sqlite');

let dbInstance = null;

// Initialize the database connection
function initDatabase() {
  if (dbInstance) {
    return dbInstance;
  }

  console.log('Setting up database connection...');
  dbInstance = new Database(DB_PATH);
  
  // Enable foreign keys
  dbInstance.pragma('foreign_keys = ON');
  
  // Create tables if they don't exist
  setupTables();
  
  console.log('Database ready!');
  return dbInstance;
}

// Get the database instance (creates it if needed)
function getDatabase() {
  if (!dbInstance) {
    return initDatabase();
  }
  return dbInstance;
}

// Set up database schema
function setupTables() {
  const db = dbInstance;
  
  // Users table
  db.exec(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      name TEXT NOT NULL,
      email TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      role TEXT NOT NULL DEFAULT 'viewer',
      status TEXT NOT NULL DEFAULT 'active',
      created_at TEXT NOT NULL DEFAULT (datetime('now'))
    )
  `);
  
  // Financial records table
  db.exec(`
    CREATE TABLE IF NOT EXISTS records (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      amount REAL NOT NULL,
      type TEXT NOT NULL,
      category TEXT NOT NULL,
      date TEXT NOT NULL,
      notes TEXT,
      created_by INTEGER NOT NULL,
      created_at TEXT NOT NULL DEFAULT (datetime('now')),
      updated_at TEXT NOT NULL DEFAULT (datetime('now')),
      FOREIGN KEY (created_by) REFERENCES users(id)
    )
  `);
  
  // Check if we need to create a default admin user
  const adminExists = db.prepare('SELECT COUNT(*) as count FROM users WHERE role = ?')
    .get('admin');
  
  if (adminExists.count === 0) {
    console.log('No admin user found - creating default admin...');
    // Default password: admin123 (hashed with bcrypt)
    const bcrypt = require('bcryptjs');
    const hashedPassword = bcrypt.hashSync('admin123', 12);
    
    db.prepare(`
      INSERT INTO users (name, email, password, role)
      VALUES (?, ?, ?, ?)
    `).run('Admin User', 'admin@example.com', hashedPassword, 'admin');
    
    console.log('✓ Default admin created: admin@example.com / admin123');
  }
}

module.exports = {
  initDatabase,
  getDatabase
};
