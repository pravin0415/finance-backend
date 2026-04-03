const { handleLogin, handleRegistration } = require('../services/authService');

// POST /api/auth/login
async function login(req, res, next) {
  try {
    const { email, password } = req.body;
    const result = await handleLogin(email, password);
    
    res.json({
      success: true,
      message: 'Login successful',
      data: result
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/auth/register
async function register(req, res, next) {
  try {
    const { name, email, password, role } = req.body;
    const result = await handleRegistration({ name, email, password, role });
    
    res.status(201).json({
      success: true,
      message: 'User registered successfully',
      data: result
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  login,
  register
};
