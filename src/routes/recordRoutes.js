const express = require('express');
const {
  listRecords,
  getRecord,
  createRecord,
  updateRecord,
  deleteRecord
} = require('../controllers/recordController');
const {
  validateCreateRecord,
  validateUpdateRecord,
  validateRecordQuery
} = require('../validators/recordValidators');
const { checkValidation } = require('../middleware/validate');
const { requireAuth } = require('../middleware/authenticate');
const { requireEditor, requireViewer } = require('../middleware/authorize');

const router = express.Router();

// All record routes require authentication
router.use(requireAuth);

// GET /api/records - List all records with optional filters
router.get('/', requireViewer, validateRecordQuery, checkValidation, listRecords);

// GET /api/records/:id - Get a specific record
router.get('/:id', requireViewer, getRecord);

// POST /api/records - Create a new record (editor/admin only)
router.post('/', requireEditor, validateCreateRecord, checkValidation, createRecord);

// PUT /api/records/:id - Update a record (editor/admin only)
router.put('/:id', requireEditor, validateUpdateRecord, checkValidation, updateRecord);

// DELETE /api/records/:id - Delete a record (editor/admin only)
router.delete('/:id', requireEditor, deleteRecord);

module.exports = router;
