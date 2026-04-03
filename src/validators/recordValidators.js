const { body, query } = require('express-validator');
const { TRANSACTION_TYPES, CATEGORIES } = require('../config/constants');

// Validation for creating a new record
const validateCreateRecord = [
  body('amount')
    .notEmpty()
    .withMessage('Amount is required')
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be a positive number'),
  
  body('type')
    .notEmpty()
    .withMessage('Transaction type is required')
    .isIn(Object.values(TRANSACTION_TYPES))
    .withMessage('Type must be either income or expense'),
  
  body('category')
    .notEmpty()
    .withMessage('Category is required')
    .isIn(Object.values(CATEGORIES))
    .withMessage('Invalid category'),
  
  body('date')
    .notEmpty()
    .withMessage('Date is required')
    .isISO8601()
    .withMessage('Date must be in valid ISO format (YYYY-MM-DD)'),
  
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
];

// Validation for updating a record
const validateUpdateRecord = [
  body('amount')
    .optional()
    .isFloat({ min: 0.01 })
    .withMessage('Amount must be a positive number'),
  
  body('type')
    .optional()
    .isIn(Object.values(TRANSACTION_TYPES))
    .withMessage('Type must be either income or expense'),
  
  body('category')
    .optional()
    .isIn(Object.values(CATEGORIES))
    .withMessage('Invalid category'),
  
  body('date')
    .optional()
    .isISO8601()
    .withMessage('Date must be in valid ISO format'),
  
  body('notes')
    .optional()
    .trim()
    .isLength({ max: 500 })
    .withMessage('Notes cannot exceed 500 characters')
];

// Validation for query parameters when listing records
const validateRecordQuery = [
  query('type')
    .optional()
    .isIn(Object.values(TRANSACTION_TYPES))
    .withMessage('Type must be either income or expense'),
  
  query('category')
    .optional()
    .isIn(Object.values(CATEGORIES))
    .withMessage('Invalid category'),
  
  query('date_from')
    .optional()
    .isISO8601()
    .withMessage('date_from must be in valid ISO format'),
  
  query('date_to')
    .optional()
    .isISO8601()
    .withMessage('date_to must be in valid ISO format'),
  
  query('page')
    .optional()
    .isInt({ min: 1 })
    .withMessage('Page must be a positive integer'),
  
  query('limit')
    .optional()
    .isInt({ min: 1, max: 100 })
    .withMessage('Limit must be between 1 and 100')
];

module.exports = {
  validateCreateRecord,
  validateUpdateRecord,
  validateRecordQuery
};
