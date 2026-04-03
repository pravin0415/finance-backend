const {
  fetchRecords,
  fetchRecord,
  createNewRecord,
  updateExistingRecord,
  deleteExistingRecord
} = require('../services/recordService');

// GET /api/records
async function listRecords(req, res, next) {
  try {
    const filters = {
      type: req.query.type,
      category: req.query.category,
      date_from: req.query.date_from,
      date_to: req.query.date_to,
      page: req.query.page,
      limit: req.query.limit
    };
    
    const result = fetchRecords(filters);
    
    res.json({
      success: true,
      data: result
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/records/:id
async function getRecord(req, res, next) {
  try {
    const recordId = parseInt(req.params.id);
    const record = fetchRecord(recordId);
    
    res.json({
      success: true,
      data: { record }
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/records
async function createRecord(req, res, next) {
  try {
    const { amount, type, category, date, notes } = req.body;
    
    const record = createNewRecord({
      amount: parseFloat(amount),
      type,
      category,
      date,
      notes,
      created_by: req.user.id
    });
    
    res.status(201).json({
      success: true,
      message: 'Record created successfully',
      data: { record }
    });
  } catch (error) {
    next(error);
  }
}

// PUT /api/records/:id
async function updateRecord(req, res, next) {
  try {
    const recordId = parseInt(req.params.id);
    const { amount, type, category, date, notes } = req.body;
    
    const updates = {
      amount: amount ? parseFloat(amount) : undefined,
      type,
      category,
      date,
      notes
    };
    
    const record = updateExistingRecord(recordId, updates);
    
    res.json({
      success: true,
      message: 'Record updated successfully',
      data: { record }
    });
  } catch (error) {
    next(error);
  }
}

// DELETE /api/records/:id
async function deleteRecord(req, res, next) {
  try {
    const recordId = parseInt(req.params.id);
    deleteExistingRecord(recordId);
    
    res.json({
      success: true,
      message: 'Record deleted successfully'
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listRecords,
  getRecord,
  createRecord,
  updateRecord,
  deleteRecord
};
