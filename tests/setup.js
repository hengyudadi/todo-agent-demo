const { initDatabase, closeDatabase, resetDatabase } = require('../src/config/database');

// Increase timeout for database operations
jest.setTimeout(10000);

// Reset and initialize database before each test file
beforeAll(async () => {
  process.env.DB_PATH = ':memory:';
  process.env.JWT_SECRET = 'test-secret-key';
  resetDatabase();
  await initDatabase();
});

// Close database after all tests
afterAll(() => {
  closeDatabase();
});