const express = require('express');
const { login, register } = require('../controllers/authController');
const { validateLogin, validateRegister } = require('../validators/authValidators');
const { checkValidation } = require('../middleware/validate');
const { requireAuth } = require('../middleware/authenticate');
const { requireAdmin } = require('../middleware/authorize');

const router = express.Router();

// POST /api/auth/login - Login endpoint (public)
router.post('/login', validateLogin, checkValidation, login);

// POST /api/auth/register - Register new user (admin only)
router.post(
  '/register',
  requireAuth,
  requireAdmin,
  validateRegister,
  checkValidation,
  register
);

module.exports = router;
