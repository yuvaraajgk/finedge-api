const transactionModel = require('../models/transactionModel');
const { ValidationError, NotFoundError } = require('../utils/errors');

async function addTransaction(transactionData) {
  const { type, category, amount, date, userId } = transactionData;
  
  if (!type || !category || amount === undefined || !date || !userId) {
    throw new ValidationError('Type, category, amount, date, and userId are required');
  }
  
  if (type !== 'income' && type !== 'expense') {
    throw new ValidationError('Type must be either "income" or "expense"');
  }
  
  if (typeof amount !== 'number' || amount <= 0) {
    throw new ValidationError('Amount must be a positive number');
  }
  
  return await transactionModel.createTransaction({
    type,
    category,
    amount,
    date,
    userId
  });
}

async function getTransaction(id) {
  const transaction = await transactionModel.getTransactionById(id);
  if (!transaction) {
    throw new NotFoundError('Transaction');
  }
  return transaction;
}

async function getAllTransactions(userId) {
  const transactions = await transactionModel.getAllTransactions();
  if (userId) {
    return transactions.filter(t => t.userId === userId);
  }
  return transactions;
}

async function updateTransaction(id, updates) {
  const transaction = await transactionModel.getTransactionById(id);
  if (!transaction) {
    throw new NotFoundError('Transaction');
  }
  
  if (updates.type && updates.type !== 'income' && updates.type !== 'expense') {
    throw new ValidationError('Type must be either "income" or "expense"');
  }
  
  if (updates.amount !== undefined && (typeof updates.amount !== 'number' || updates.amount <= 0)) {
    throw new ValidationError('Amount must be a positive number');
  }
  
  return await transactionModel.updateTransaction(id, updates);
}

async function deleteTransaction(id) {
  const transaction = await transactionModel.getTransactionById(id);
  if (!transaction) {
    throw new NotFoundError('Transaction');
  }
  return await transactionModel.deleteTransaction(id);
}

module.exports = {
  addTransaction,
  getTransaction,
  getAllTransactions,
  updateTransaction,
  deleteTransaction
};
