const { getDatabase } = require('../config/database');

// Get financial summary (totals, balance, etc.)
function getFinancialSummary(filters = {}) {
  const db = getDatabase();
  const { date_from, date_to } = filters;
  
  // Build query with optional date filters
  let whereClause = '1=1';
  const params = [];
  
  if (date_from) {
    whereClause += ' AND date >= ?';
    params.push(date_from);
  }
  
  if (date_to) {
    whereClause += ' AND date <= ?';
    params.push(date_to);
  }
  
  // Get total income
  const incomeQuery = `
    SELECT COALESCE(SUM(amount), 0) as total
    FROM records
    WHERE type = 'income' AND ${whereClause}
  `;
  const { total: totalIncome } = db.prepare(incomeQuery).get(...params);
  
  // Get total expenses
  const expenseQuery = `
    SELECT COALESCE(SUM(amount), 0) as total
    FROM records
    WHERE type = 'expense' AND ${whereClause}
  `;
  const { total: totalExpense } = db.prepare(expenseQuery).get(...params);
  
  // Calculate balance
  const balance = totalIncome - totalExpense;
  
  // Get record counts
  const countQuery = `
    SELECT 
      COUNT(*) as total_records,
      COUNT(CASE WHEN type = 'income' THEN 1 END) as income_count,
      COUNT(CASE WHEN type = 'expense' THEN 1 END) as expense_count
    FROM records
    WHERE ${whereClause}
  `;
  const counts = db.prepare(countQuery).get(...params);
  
  return {
    totalIncome: parseFloat(totalIncome.toFixed(2)),
    totalExpense: parseFloat(totalExpense.toFixed(2)),
    balance: parseFloat(balance.toFixed(2)),
    recordCounts: counts
  };
}

// Get spending breakdown by category
function getCategoryBreakdown(filters = {}) {
  const db = getDatabase();
  const { type = 'expense', date_from, date_to } = filters;
  
  let whereClause = 'type = ?';
  const params = [type];
  
  if (date_from) {
    whereClause += ' AND date >= ?';
    params.push(date_from);
  }
  
  if (date_to) {
    whereClause += ' AND date <= ?';
    params.push(date_to);
  }
  
  const query = `
    SELECT 
      category,
      COUNT(*) as count,
      SUM(amount) as total,
      AVG(amount) as average
    FROM records
    WHERE ${whereClause}
    GROUP BY category
    ORDER BY total DESC
  `;
  
  const breakdown = db.prepare(query).all(...params);
  
  // Format numbers
  return breakdown.map(item => ({
    category: item.category,
    count: item.count,
    total: parseFloat(item.total.toFixed(2)),
    average: parseFloat(item.average.toFixed(2))
  }));
}

// Get monthly trends
function getMonthlyTrends(year) {
  const db = getDatabase();
  
  const query = `
    SELECT 
      strftime('%m', date) as month,
      type,
      SUM(amount) as total
    FROM records
    WHERE strftime('%Y', date) = ?
    GROUP BY month, type
    ORDER BY month
  `;
  
  const results = db.prepare(query).all(year.toString());
  
  // Organize data by month
  const monthlyData = {};
  
  for (let i = 1; i <= 12; i++) {
    const monthKey = i.toString().padStart(2, '0');
    monthlyData[monthKey] = {
      month: monthKey,
      income: 0,
      expense: 0
    };
  }
  
  // Fill in actual data
  results.forEach(row => {
    if (row.type === 'income') {
      monthlyData[row.month].income = parseFloat(row.total.toFixed(2));
    } else {
      monthlyData[row.month].expense = parseFloat(row.total.toFixed(2));
    }
  });
  
  // Convert to array
  return Object.values(monthlyData);
}

module.exports = {
  getFinancialSummary,
  getCategoryBreakdown,
  getMonthlyTrends
};
