const { getDatabase } = require('../config/database');

// Get a single record by ID
function getRecordById(recordId) {
  const db = getDatabase();
  const record = db.prepare('SELECT * FROM records WHERE id = ?').get(recordId);
  return record;
}

// Get all records with optional filtering and pagination
function getRecords(filters = {}) {
  const db = getDatabase();
  
  const { type, category, date_from, date_to, page = 1, limit = 50 } = filters;
  
  // Start building the query
  let query = 'SELECT * FROM records WHERE 1=1';
  const params = [];
  
  // Add filters if provided
  if (type) {
    query += ' AND type = ?';
    params.push(type);
  }
  
  if (category) {
    query += ' AND category = ?';
    params.push(category);
  }
  
  if (date_from) {
    query += ' AND date >= ?';
    params.push(date_from);
  }
  
  if (date_to) {
    query += ' AND date <= ?';
    params.push(date_to);
  }
  
  // Add sorting
  query += ' ORDER BY date DESC, created_at DESC';
  
  // Add pagination
  const offset = (page - 1) * limit;
  query += ' LIMIT ? OFFSET ?';
  params.push(limit, offset);
  
  const records = db.prepare(query).all(...params);
  
  // Get total count for pagination info
  let countQuery = 'SELECT COUNT(*) as total FROM records WHERE 1=1';
  const countParams = [];
  
  if (type) {
    countQuery += ' AND type = ?';
    countParams.push(type);
  }
  if (category) {
    countQuery += ' AND category = ?';
    countParams.push(category);
  }
  if (date_from) {
    countQuery += ' AND date >= ?';
    countParams.push(date_from);
  }
  if (date_to) {
    countQuery += ' AND date <= ?';
    countParams.push(date_to);
  }
  
  const { total } = db.prepare(countQuery).get(...countParams);
  
  return {
    records,
    pagination: {
      total,
      page: parseInt(page),
      limit: parseInt(limit),
      totalPages: Math.ceil(total / limit)
    }
  };
}

// Create a new financial record
function createRecord(recordData) {
  const db = getDatabase();
  const { amount, type, category, date, notes, created_by } = recordData;
  
  const result = db.prepare(`
    INSERT INTO records (amount, type, category, date, notes, created_by)
    VALUES (?, ?, ?, ?, ?, ?)
  `).run(amount, type, category, date, notes || null, created_by);
  
  return getRecordById(result.lastInsertRowid);
}

// Update an existing record
function updateRecord(recordId, updates) {
  const db = getDatabase();
  
  const allowedFields = ['amount', 'type', 'category', 'date', 'notes'];
  const fieldsToUpdate = {};
  
  for (const [key, value] of Object.entries(updates)) {
    if (allowedFields.includes(key) && value !== undefined) {
      fieldsToUpdate[key] = value;
    }
  }
  
  if (Object.keys(fieldsToUpdate).length === 0) {
    return getRecordById(recordId);
  }
  
  // Build update query
  const setClauses = Object.keys(fieldsToUpdate).map(key => `${key} = ?`).join(', ');
  const values = Object.values(fieldsToUpdate);
  
  // Also update the updated_at timestamp
  db.prepare(`
    UPDATE records 
    SET ${setClauses}, updated_at = datetime('now')
    WHERE id = ?
  `).run(...values, recordId);
  
  return getRecordById(recordId);
}

// Delete a record
function deleteRecord(recordId) {
  const db = getDatabase();
  const result = db.prepare('DELETE FROM records WHERE id = ?').run(recordId);
  return result.changes > 0;
}

module.exports = {
  getRecordById,
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord
};
