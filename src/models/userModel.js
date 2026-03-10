const { getDatabase, saveDatabase } = require('../config/database');

class UserModel {
  /**
   * Create a new user
   */
  static create(username, hashedPassword) {
    const db = getDatabase();

    try {
      db.run(
        'INSERT INTO users (username, password) VALUES (?, ?)',
        [username, hashedPassword]
      );
      saveDatabase();

      const result = db.exec('SELECT last_insert_rowid() as id');
      const id = result[0]?.values[0]?.[0];

      return this.findById(id);
    } catch (error) {
      if (error.message.includes('UNIQUE constraint failed')) {
        return null; // Username already exists
      }
      throw error;
    }
  }

  /**
   * Find user by ID
   */
  static findById(id) {
    const db = getDatabase();
    const result = db.exec(
      'SELECT id, username, created_at FROM users WHERE id = ?',
      [id]
    );

    if (!result[0] || !result[0].values[0]) {
      return null;
    }

    const columns = result[0].columns;
    const values = result[0].values[0];

    return {
      id: values[0],
      username: values[1],
      created_at: values[2]
    };
  }

  /**
   * Find user by username
   */
  static findByUsername(username) {
    const db = getDatabase();
    const result = db.exec(
      'SELECT id, username, password, created_at FROM users WHERE username = ?',
      [username]
    );

    if (!result[0] || !result[0].values[0]) {
      return null;
    }

    const values = result[0].values[0];

    return {
      id: values[0],
      username: values[1],
      password: values[2],
      created_at: values[3]
    };
  }

  /**
   * Get all users
   */
  static findAll() {
    const db = getDatabase();
    const result = db.exec('SELECT id, username, created_at FROM users');

    if (!result[0]) {
      return [];
    }

    return result[0].values.map(row => ({
      id: row[0],
      username: row[1],
      created_at: row[2]
    }));
  }

  /**
   * Delete user by ID
   */
  static delete(id) {
    const db = getDatabase();
    const user = this.findById(id);

    if (!user) {
      return false;
    }

    db.run('DELETE FROM users WHERE id = ?', [id]);
    saveDatabase();

    return true;
  }
}

module.exports = UserModel;