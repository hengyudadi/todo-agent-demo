const initSqlJs = require('sql.js');
const fs = require('fs');
const path = require('path');
const logger = require('pino')();

let db = null;

/**
 * Get database path
 */
function getDbPath() {
  return process.env.DB_PATH || './data/todo.db';
}

/**
 * Initialize the SQLite database
 */
async function initDatabase() {
  const DB_PATH = getDbPath();
  const SQL = await initSqlJs();

  // Memory database (for testing)
  if (DB_PATH === ':memory:') {
    db = new SQL.Database();
    logger.info('In-memory database created');
    createTables();
    return db;
  }

  if (db) return db;

  // Ensure data directory exists
  const dbDir = path.dirname(DB_PATH);
  if (!fs.existsSync(dbDir)) {
    fs.mkdirSync(dbDir, { recursive: true });
  }

  // Load existing database or create new one
  if (fs.existsSync(DB_PATH)) {
    const fileBuffer = fs.readFileSync(DB_PATH);
    db = new SQL.Database(fileBuffer);
    logger.info('Database loaded from file');
  } else {
    db = new SQL.Database();
    logger.info('New database created');
  }

  // Create tables
  createTables();

  return db;
}

/**
 * Create database tables
 */
function createTables() {
  // Users table
  db.run(`
    CREATE TABLE IF NOT EXISTS users (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      username TEXT UNIQUE NOT NULL,
      password TEXT NOT NULL,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP
    )
  `);

  // Todos table
  db.run(`
    CREATE TABLE IF NOT EXISTS todos (
      id INTEGER PRIMARY KEY AUTOINCREMENT,
      user_id INTEGER NOT NULL,
      title TEXT NOT NULL,
      description TEXT,
      completed INTEGER DEFAULT 0,
      created_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      updated_at DATETIME DEFAULT CURRENT_TIMESTAMP,
      FOREIGN KEY (user_id) REFERENCES users(id) ON DELETE CASCADE
    )
  `);

  saveDatabase();
  logger.info('Database tables created');
}

/**
 * Save database to file
 */
function saveDatabase() {
  const DB_PATH = getDbPath();
  if (db && DB_PATH !== ':memory:') {
    const data = db.export();
    const buffer = Buffer.from(data);
    const dbDir = path.dirname(DB_PATH);
    if (!fs.existsSync(dbDir)) {
      fs.mkdirSync(dbDir, { recursive: true });
    }
    fs.writeFileSync(DB_PATH, buffer);
  }
}

/**
 * Get database instance
 */
function getDatabase() {
  if (!db) {
    throw new Error('Database not initialized. Call initDatabase() first.');
  }
  return db;
}

/**
 * Close database connection
 */
function closeDatabase() {
  if (db) {
    saveDatabase();
    db.close();
    db = null;
    logger.info('Database connection closed');
  }
}

/**
 * Reset database (for testing)
 */
function resetDatabase() {
  if (db) {
    db.close();
    db = null;
  }
}

module.exports = {
  initDatabase,
  getDatabase,
  saveDatabase,
  closeDatabase,
  resetDatabase
};