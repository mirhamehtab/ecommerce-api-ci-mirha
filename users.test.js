const request = require('supertest');
const app = require('./app');
const { pool, initializeDatabase } = require('./db');

describe('POST /users Integration Test', () => {
  const testUser = {
    full_name: 'Test User',
    email: 'testuser@example.com',
  };

  // Create users table automatically if needed
  beforeAll(async () => {
    await initializeDatabase();
  });

  // Clean up test data after execution
  afterEach(async () => {
    await pool.query('DELETE FROM users WHERE email = $1', [testUser.email]);
  });

  // Close database connection pool after all tests finish
  afterAll(async () => {
    await pool.end();
  });

  test('should register a new user and store them in PostgreSQL', async () => {
    // Send real HTTP POST request to the API
    const response = await request(app).post('/users').send(testUser);

    // Verify API response
    expect(response.statusCode).toBe(201);
    expect(response.body.full_name).toBe(testUser.full_name);
    expect(response.body.email).toBe(testUser.email);

    // Verify user is stored directly in PostgreSQL (no mocking)
    const dbCheck = await pool.query('SELECT * FROM users WHERE email = $1', [
      testUser.email,
    ]);
    expect(dbCheck.rows.length).toBe(1);
    expect(dbCheck.rows[0].full_name).toBe(testUser.full_name);
  });
});