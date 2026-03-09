const { readFile, writeFile } = require('../utils/fileHelper');

const BUDGETS_FILE = 'budgets.json';

async function getAllBudgets() {
  return await readFile(BUDGETS_FILE);
}

async function getBudgetByUserId(userId) {
  const budgets = await getAllBudgets();
  return budgets.find(b => b.userId === userId);
}

async function createOrUpdateBudget(budgetData) {
  const budgets = await getAllBudgets();
  const existingIndex = budgets.findIndex(b => b.userId === budgetData.userId);
  
  const budget = {
    ...budgetData,
    updatedAt: new Date().toISOString()
  };
  
  if (existingIndex === -1) {
    budget.id = Date.now().toString();
    budget.createdAt = new Date().toISOString();
    budgets.push(budget);
  } else {
    budgets[existingIndex] = { ...budgets[existingIndex], ...budget };
  }
  
  await writeFile(BUDGETS_FILE, budgets);
  return existingIndex === -1 ? budget : budgets[existingIndex];
}

module.exports = {
  getAllBudgets,
  getBudgetByUserId,
  createOrUpdateBudget
};
