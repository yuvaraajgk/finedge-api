const express = require('express');
const router = express.Router();
const transactionController = require('../controllers/transactionController');
const { validateTransaction } = require('../middleware/validator');

router.post('/', validateTransaction, transactionController.addTransaction);
router.get('/', transactionController.getTransactions);
router.get('/analytics', transactionController.getAnalytics);
router.get('/:id', transactionController.getTransaction);
router.patch('/:id', transactionController.updateTransaction);
router.delete('/:id', transactionController.deleteTransaction);

module.exports = router;
