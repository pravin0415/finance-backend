const express = require('express');
const {
  getSummary,
  getTrends,
  getCategories
} = require('../controllers/dashboardController');
const { requireAuth } = require('../middleware/authenticate');
const { requireViewer } = require('../middleware/authorize');

const router = express.Router();

// All dashboard routes require authentication
router.use(requireAuth);
router.use(requireViewer);

// GET /api/dashboard/summary - Get financial summary
router.get('/summary', getSummary);

// GET /api/dashboard/trends - Get monthly trends
router.get('/trends', getTrends);

// GET /api/dashboard/categories - Get category breakdown
router.get('/categories', getCategories);

module.exports = router;
