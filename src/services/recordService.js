const {
  getRecordById,
  getRecords,
  createRecord,
  updateRecord,
  deleteRecord
} = require('../models/recordModel');
const { createError } = require('../middleware/errorHandler');

// Get list of records with filters
function fetchRecords(filters) {
  return getRecords(filters);
}

// Get a single record
function fetchRecord(recordId) {
  const record = getRecordById(recordId);
  
  if (!record) {
    throw createError('Record not found', 404);
  }
  
  return record;
}

// Create a new financial record
function createNewRecord(recordData) {
  return createRecord(recordData);
}

// Update an existing record
function updateExistingRecord(recordId, updates) {
  // Make sure record exists
  const record = getRecordById(recordId);
  if (!record) {
    throw createError('Record not found', 404);
  }
  
  return updateRecord(recordId, updates);
}

// Delete a record
function deleteExistingRecord(recordId) {
  // Make sure record exists
  const record = getRecordById(recordId);
  if (!record) {
    throw createError('Record not found', 404);
  }
  
  const deleted = deleteRecord(recordId);
  
  if (!deleted) {
    throw createError('Failed to delete record', 500);
  }
  
  return true;
}

module.exports = {
  fetchRecords,
  fetchRecord,
  createNewRecord,
  updateExistingRecord,
  deleteExistingRecord
};
