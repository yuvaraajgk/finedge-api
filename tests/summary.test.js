const request = require('supertest');
const app = require('../src/app');
const { writeFile } = require('../src/utils/fileHelper');
const summaryService = require('../src/services/summaryService');

describe('Summary API', () => {
  beforeEach(async () => {
    // Clear transactions and cache before each test
    await writeFile('transactions.json', []);
    summaryService.clearCache();
  });

  describe('GET /summary', () => {
    it('should get income-expense summary', async () => {
      // Create some transactions
      await request(app).post('/transactions').send({
        type: 'income',
        category: 'Salary',
        amount: 1000,
        date: '2024-01-15',
        userId: 'user1'
      });

      await request(app).post('/transactions').send({
        type: 'expense',
        category: 'Food',
        amount: 200,
        date: '2024-01-15',
        userId: 'user1'
      });

      const expense2Res = await request(app).post('/transactions').send({
        type: 'expense',
        category: 'Transport',
        amount: 100,
        date: '2024-01-15',
        userId: 'user1'
      });

      // Ensure all transactions are created
      expect(expense2Res.status).toBe(201);

      const res = await request(app)
        .get('/summary?userId=user1')
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.totalIncome).toBe(1000);
      expect(res.body.data.totalExpenses).toBe(300);
      expect(res.body.data.balance).toBe(700);
    });
  });
});
