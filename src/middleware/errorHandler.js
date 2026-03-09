const { AppError } = require('../utils/errors');

// Global error handling middleware
function errorHandler(err, req, res, next) {
  // Log error
  console.error('Error:', err);
  
  // If it's our custom AppError (has isOperational flag), use its statusCode
  if (err.isOperational && err.statusCode) {
    return res.status(err.statusCode).json({
      success: false,
      error: err.message || 'Server Error'
    });
  }
  
  // Mongoose bad ObjectId
  if (err.name === 'CastError') {
    return res.status(404).json({
      success: false,
      error: 'Resource not found'
    });
  }
  
  // Mongoose validation error (has errors object)
  if (err.name === 'ValidationError' && err.errors) {
    const message = Object.values(err.errors).map(val => val.message).join(', ');
    return res.status(400).json({
      success: false,
      error: message
    });
  }
  
  // Default server error
  res.status(500).json({
    success: false,
    error: err.message || 'Server Error'
  });
}

module.exports = errorHandler;
