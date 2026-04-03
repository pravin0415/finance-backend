// App configuration constants
// TODO: Move these to environment variables for production

const JWT_SECRET = 'your-super-secret-jwt-key-change-this-in-production';
const TOKEN_EXPIRY = '24h'; // Tokens expire after 24 hours

// User role definitions
const USER_ROLES = {
  ADMIN: 'admin',
  EDITOR: 'editor',
  VIEWER: 'viewer'
};

// Transaction types
const TRANSACTION_TYPES = {
  INCOME: 'income',
  EXPENSE: 'expense'
};

// Standard categories for financial records
const CATEGORIES = {
  // Income categories
  SALARY: 'salary',
  FREELANCE: 'freelance',
  INVESTMENT: 'investment',
  OTHER_INCOME: 'other_income',
  
  // Expense categories
  FOOD: 'food',
  TRANSPORT: 'transport',
  UTILITIES: 'utilities',
  ENTERTAINMENT: 'entertainment',
  HEALTHCARE: 'healthcare',
  SHOPPING: 'shopping',
  OTHER_EXPENSE: 'other_expense'
};

module.exports = {
  JWT_SECRET,
  TOKEN_EXPIRY,
  USER_ROLES,
  TRANSACTION_TYPES,
  CATEGORIES
};
