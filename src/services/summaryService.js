const transactionModel = require('../models/transactionModel');
const { readFile } = require('../utils/fileHelper');

// Simple in-memory cache with TTL
const cache = {
  data: null,
  expiry: null,
  ttl: 60000 // 60 seconds
};

function getCachedSummary() {
  if (cache.data && cache.expiry && Date.now() < cache.expiry) {
    return cache.data;
  }
  return null;
}

function setCachedSummary(data) {
  cache.data = data;
  cache.expiry = Date.now() + cache.ttl;
}

function clearCache() {
  cache.data = null;
  cache.expiry = null;
}

async function getSummary(userId) {
  // Normalize userId for comparison (undefined/null becomes 'all')
  const normalizedUserId = userId || 'all';
  
  // Check cache first
  const cached = getCachedSummary();
  if (cached && cached.userId === normalizedUserId) {
    return cached;
  }
  
  const transactions = await transactionModel.getAllTransactions();
  const userTransactions = userId 
    ? transactions.filter(t => t.userId === userId)
    : transactions;
  
  const income = userTransactions
    .filter(t => t.type === 'income')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const expenses = userTransactions
    .filter(t => t.type === 'expense')
    .reduce((sum, t) => sum + t.amount, 0);
  
  const balance = income - expenses;
  
  // Group by category
  const categoryBreakdown = {};
  userTransactions.forEach(t => {
    if (!categoryBreakdown[t.category]) {
      categoryBreakdown[t.category] = { income: 0, expense: 0 };
    }
    if (t.type === 'income') {
      categoryBreakdown[t.category].income += t.amount;
    } else {
      categoryBreakdown[t.category].expense += t.amount;
    }
  });
  
  const summary = {
    userId: normalizedUserId,
    totalIncome: income,
    totalExpenses: expenses,
    balance,
    transactionCount: userTransactions.length,
    categoryBreakdown
  };
  
  // Cache the result
  setCachedSummary(summary);
  
  return summary;
}

module.exports = {
  getSummary,
  clearCache
};
