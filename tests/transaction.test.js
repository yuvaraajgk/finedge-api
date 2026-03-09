const request = require('supertest');
const app = require('../src/app');
const { readFile, writeFile } = require('../src/utils/fileHelper');

describe('Transaction API', () => {
  beforeEach(async () => {
    // Clear transactions before each test
    await writeFile('transactions.json', []);
  });

  describe('POST /transactions', () => {
    it('should create a new transaction', async () => {
      const transaction = {
        type: 'expense',
        category: 'Food',
        amount: 50,
        date: '2024-01-15',
        userId: 'user1'
      };

      const res = await request(app)
        .post('/transactions')
        .send(transaction)
        .expect(201);

      expect(res.body.success).toBe(true);
      expect(res.body.data.type).toBe('expense');
      expect(res.body.data.category).toBe('Food');
      expect(res.body.data.amount).toBe(50);
    });

    it('should return 400 for invalid transaction data', async () => {
      const res = await request(app)
        .post('/transactions')
        .send({ type: 'expense' })
        .expect(400);

      expect(res.body.success).toBe(false);
    });
  });

  describe('GET /transactions', () => {
    it('should get all transactions', async () => {
      const transaction = {
        type: 'income',
        category: 'Salary',
        amount: 1000,
        date: '2024-01-15',
        userId: 'user1'
      };

      await request(app).post('/transactions').send(transaction);

      const res = await request(app)
        .get('/transactions')
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.length).toBeGreaterThan(0);
    });
  });

  describe('GET /transactions/:id', () => {
    it('should get a single transaction', async () => {
      const transaction = {
        type: 'expense',
        category: 'Transport',
        amount: 30,
        date: '2024-01-15',
        userId: 'user1'
      };

      const createRes = await request(app)
        .post('/transactions')
        .send(transaction);

      const transactionId = createRes.body.data.id;

      const res = await request(app)
        .get(`/transactions/${transactionId}`)
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.id).toBe(transactionId);
    });

    it('should return 404 for non-existent transaction', async () => {
      const res = await request(app)
        .get('/transactions/nonexistent')
        .expect(404);

      expect(res.body.success).toBe(false);
    });
  });

  describe('PATCH /transactions/:id', () => {
    it('should update a transaction', async () => {
      const transaction = {
        type: 'expense',
        category: 'Food',
        amount: 50,
        date: '2024-01-15',
        userId: 'user1'
      };

      const createRes = await request(app)
        .post('/transactions')
        .send(transaction);

      const transactionId = createRes.body.data.id;

      const res = await request(app)
        .patch(`/transactions/${transactionId}`)
        .send({ amount: 75 })
        .expect(200);

      expect(res.body.success).toBe(true);
      expect(res.body.data.amount).toBe(75);
    });
  });

  describe('DELETE /transactions/:id', () => {
    it('should delete a transaction', async () => {
      const transaction = {
        type: 'expense',
        category: 'Food',
        amount: 50,
        date: '2024-01-15',
        userId: 'user1'
      };

      const createRes = await request(app)
        .post('/transactions')
        .send(transaction);

      const transactionId = createRes.body.data.id;

      const res = await request(app)
        .delete(`/transactions/${transactionId}`)
        .expect(200);

      expect(res.body.success).toBe(true);
    });
  });
});
