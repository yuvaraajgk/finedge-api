const transactionService = require('../services/transactionService');
const summaryService = require('../services/summaryService');
const analytics = require('../utils/analytics');

async function addTransaction(req, res, next) {
  try {
    const transaction = await transactionService.addTransaction(req.body);
    res.status(201).json({
      success: true,
      data: transaction
    });
  } catch (error) {
    next(error);
  }
}

async function getTransactions(req, res, next) {
  try {
    const { userId } = req.query;
    const transactions = await transactionService.getAllTransactions(userId);
    res.json({
      success: true,
      count: transactions.length,
      data: transactions
    });
  } catch (error) {
    next(error);
  }
}

async function getTransaction(req, res, next) {
  try {
    const transaction = await transactionService.getTransaction(req.params.id);
    res.json({
      success: true,
      data: transaction
    });
  } catch (error) {
    next(error);
  }
}

async function updateTransaction(req, res, next) {
  try {
    const transaction = await transactionService.updateTransaction(
      req.params.id,
      req.body
    );
    res.json({
      success: true,
      data: transaction
    });
  } catch (error) {
    next(error);
  }
}

async function deleteTransaction(req, res, next) {
  try {
    await transactionService.deleteTransaction(req.params.id);
    res.json({
      success: true,
      message: 'Transaction deleted successfully'
    });
  } catch (error) {
    next(error);
  }
}

async function getSummary(req, res, next) {
  try {
    const { userId } = req.query;
    const summary = await summaryService.getSummary(userId);
    res.json({
      success: true,
      data: summary
    });
  } catch (error) {
    next(error);
  }
}

async function getAnalytics(req, res, next) {
  try {
    const { userId, category, startDate, endDate, type } = req.query;
    
    if (req.query.trends === 'true') {
      const trends = await analytics.getMonthlyTrends(userId);
      return res.json({
        success: true,
        data: { trends }
      });
    }
    
    const filtered = await analytics.filterTransactions({
      userId,
      category,
      startDate,
      endDate,
      type
    });
    
    res.json({
      success: true,
      count: filtered.length,
      data: filtered
    });
  } catch (error) {
    next(error);
  }
}

module.exports = {
  addTransaction,
  getTransactions,
  getTransaction,
  updateTransaction,
  deleteTransaction,
  getSummary,
  getAnalytics
};
