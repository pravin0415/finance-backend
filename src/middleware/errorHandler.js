// Global error handling middleware
// Catches all errors and sends a consistent response format

function handleErrors(err, req, res, next) {
  // Log the error for debugging
  console.error('Error occurred:', err.message);
  
  // Default to 500 if no status code is set
  const statusCode = err.statusCode || err.status || 500;
  
  // Some errors might have validation details
  const errors = err.errors || [];
  
  // Send error response
  res.status(statusCode).json({
    error: err.message || 'Something went wrong',
    details: errors.length > 0 ? errors : undefined,
    ...(process.env.NODE_ENV === 'development' && { stack: err.stack })
  });
}

// Helper function to create custom errors
function createError(message, statusCode = 500) {
  const error = new Error(message);
  error.statusCode = statusCode;
  return error;
}

module.exports = {
  handleErrors,
  createError
};
