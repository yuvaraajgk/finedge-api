const transactionModel = require('../models/transactionModel');

async function getMonthlyTrends(userId) {
  const transactions = await transactionModel.getAllTransactions();
  const userTransactions = userId 
    ? transactions.filter(t => t.userId === userId)
    : transactions;
  
  const monthlyData = {};
  
  userTransactions.forEach(t => {
    const date = new Date(t.date);
    const monthKey = `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
    
    if (!monthlyData[monthKey]) {
      monthlyData[monthKey] = { income: 0, expense: 0 };
    }
    
    if (t.type === 'income') {
      monthlyData[monthKey].income += t.amount;
    } else {
      monthlyData[monthKey].expense += t.amount;
    }
  });
  
  return monthlyData;
}

async function filterTransactions(filters) {
  const { userId, category, startDate, endDate, type } = filters;
  let transactions = await transactionModel.getAllTransactions();
  
  if (userId) {
    transactions = transactions.filter(t => t.userId === userId);
  }
  
  if (category) {
    transactions = transactions.filter(t => t.category === category);
  }
  
  if (type) {
    transactions = transactions.filter(t => t.type === type);
  }
  
  if (startDate) {
    transactions = transactions.filter(t => new Date(t.date) >= new Date(startDate));
  }
  
  if (endDate) {
    transactions = transactions.filter(t => new Date(t.date) <= new Date(endDate));
  }
  
  return transactions;
}

module.exports = {
  getMonthlyTrends,
  filterTransactions
};
