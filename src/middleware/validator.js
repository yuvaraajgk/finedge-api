const { ValidationError } = require('../utils/errors');

// Validate transaction input
function validateTransaction(req, res, next) {
  const { type, category, amount, date, userId } = req.body;
  
  if (!type || !category || amount === undefined || !date || !userId) {
    return next(new ValidationError('Type, category, amount, date, and userId are required'));
  }
  
  if (type !== 'income' && type !== 'expense') {
    return next(new ValidationError('Type must be either "income" or "expense"'));
  }
  
  if (typeof amount !== 'number' || amount <= 0) {
    return next(new ValidationError('Amount must be a positive number'));
  }
  
  if (isNaN(Date.parse(date))) {
    return next(new ValidationError('Invalid date format'));
  }
  
  next();
}

module.exports = {
  validateTransaction
};
