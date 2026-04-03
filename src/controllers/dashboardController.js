const {
  getFinancialSummary,
  getCategoryBreakdown,
  getMonthlyTrends
} = require('../services/dashboardService');

// GET /api/dashboard/summary
async function getSummary(req, res, next) {
  try {
    const filters = {
      date_from: req.query.date_from,
      date_to: req.query.date_to
    };
    
    const summary = getFinancialSummary(filters);
    
    res.json({
      success: true,
      data: summary
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/dashboard/trends
async function getTrends(req, res, next) {
  try {
    const year = req.query.year || new Date().getFullYear();
    const trends = getMonthlyTrends(year);
    
    res.json({
      success: true,
      data: {
        year: parseInt(year),
        trends
      }
    });
  } catch (error) {
    next(error);
  }
}

// GET /api/dashboard/categories
async function getCategories(req, res, next) {
  try {
    const filters = {
      type: req.query.type || 'expense',
      date_from: req.query.date_from,
      date_to: req.query.date_to
    };
    
    const breakdown = getCategoryBreakdown(filters);
    
    res.json({
      success: true,
      data: {
        type: filters.type,
        breakdown
      }
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  getSummary,
  getTrends,
  getCategories
};
