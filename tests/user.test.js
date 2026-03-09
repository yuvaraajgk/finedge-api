const request = require('supertest');
const app = require('../src/app');
const { writeFile } = require('../src/utils/fileHelper');

describe('User API', () => {
  beforeEach(async () => {
    // Clear users before each test
    await writeFile('users.json', []);
  });

  describe('POST /users', () => {
    it('should register a new user', async () => {
      const user = {
        email: 'test@example.com',
        name: 'Test User',
        password: 'password123'
      };

      const res = await request(app)
        .post('/users')
        .send(user)
        .expect(201);

      expect(res.body.success).toBe(true);
      expect(res.body.data.email).toBe('test@example.com');
      expect(res.body.data.name).toBe('Test User');
    });

    it('should return 400 for missing required fields', async () => {
      const res = await request(app)
        .post('/users')
        .send({ email: 'test@example.com' })
        .expect(400);

      expect(res.body.success).toBe(false);
    });

    it('should return 400 for duplicate email', async () => {
      const user = {
        email: 'test@example.com',
        name: 'Test User',
        password: 'password123'
      };

      await request(app).post('/users').send(user);

      const res = await request(app)
        .post('/users')
        .send(user)
        .expect(400);

      expect(res.body.success).toBe(false);
    });
  });
});
