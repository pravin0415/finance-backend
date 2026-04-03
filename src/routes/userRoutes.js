const express = require('express');
const {
  listUsers,
  getUser,
  editUser,
  toggleUserStatus
} = require('../controllers/userController');
const { validateUpdateUser } = require('../validators/userValidators');
const { checkValidation } = require('../middleware/validate');
const { requireAuth } = require('../middleware/authenticate');
const { requireAdmin } = require('../middleware/authorize');

const router = express.Router();

// All user management routes are admin-only
router.use(requireAuth);
router.use(requireAdmin);

// GET /api/users - List all users
router.get('/', listUsers);

// GET /api/users/:id - Get specific user
router.get('/:id', getUser);

// PUT /api/users/:id - Update user details
router.put('/:id', validateUpdateUser, checkValidation, editUser);

// POST /api/users/:id/toggle-status - Activate/deactivate user
router.post('/:id/toggle-status', toggleUserStatus);

module.exports = router;
