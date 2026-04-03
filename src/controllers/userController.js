const {
  fetchAllUsers,
  fetchUser,
  updateUser,
  toggleStatus
} = require('../services/userService');

// GET /api/users
async function listUsers(req, res, next) {
  try {
    const users = fetchAllUsers();
    
    res.json({
      success: true,
      data: { users }
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/users/:id
async function getUser(req, res, next) {
  try {
    const userId = parseInt(req.params.id);
    const user = fetchUser(userId);
    
    res.json({
      success: true,
      data: { user }
    });
  } catch (error) {
    next(error);
  }
}

// PUT /api/users/:id
async function editUser(req, res, next) {
  try {
    const userId = parseInt(req.params.id);
    const { name, role, status } = req.body;
    
    const user = updateUser(userId, { name, role, status });
    
    res.json({
      success: true,
      message: 'User updated successfully',
      data: { user }
    });
  } catch (error) {
    next(error);
  }
}

// POST /api/users/:id/toggle-status
async function toggleUserStatus(req, res, next) {
  try {
    const userId = parseInt(req.params.id);
    const user = toggleStatus(userId);
    
    res.json({
      success: true,
      message: `User ${user.status === 'active' ? 'activated' : 'deactivated'} successfully`,
      data: { user }
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  listUsers,
  getUser,
  editUser,
  toggleUserStatus
};
