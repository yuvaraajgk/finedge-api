const { readFile, writeFile } = require('../utils/fileHelper');

const TRANSACTIONS_FILE = 'transactions.json';

async function getAllTransactions() {
  return await readFile(TRANSACTIONS_FILE);
}

async function getTransactionById(id) {
  const transactions = await getAllTransactions();
  return transactions.find(t => t.id === id);
}

async function createTransaction(transactionData) {
  const transactions = await getAllTransactions();
  const newTransaction = {
    id: Date.now().toString(),
    ...transactionData,
    createdAt: new Date().toISOString()
  };
  transactions.push(newTransaction);
  await writeFile(TRANSACTIONS_FILE, transactions);
  return newTransaction;
}

async function updateTransaction(id, updates) {
  const transactions = await getAllTransactions();
  const index = transactions.findIndex(t => t.id === id);
  if (index === -1) return null;
  
  transactions[index] = {
    ...transactions[index],
    ...updates,
    updatedAt: new Date().toISOString()
  };
  await writeFile(TRANSACTIONS_FILE, transactions);
  return transactions[index];
}

async function deleteTransaction(id) {
  const transactions = await getAllTransactions();
  const index = transactions.findIndex(t => t.id === id);
  if (index === -1) return null;
  
  const deleted = transactions.splice(index, 1)[0];
  await writeFile(TRANSACTIONS_FILE, transactions);
  return deleted;
}

module.exports = {
  getAllTransactions,
  getTransactionById,
  createTransaction,
  updateTransaction,
  deleteTransaction
};
