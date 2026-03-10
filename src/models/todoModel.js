const { getDatabase, saveDatabase } = require('../config/database');

class TodoModel {
  /**
   * Create a new todo
   */
  static create(userId, title, description = null) {
    const db = getDatabase();

    db.run(
      'INSERT INTO todos (user_id, title, description) VALUES (?, ?, ?)',
      [userId, title, description]
    );
    saveDatabase();

    const result = db.exec('SELECT last_insert_rowid() as id');
    const id = result[0]?.values[0]?.[0];

    return this.findById(id, userId);
  }

  /**
   * Find todo by ID (for specific user)
   */
  static findById(id, userId) {
    const db = getDatabase();
    const result = db.exec(
      `SELECT id, user_id, title, description, completed, created_at, updated_at
       FROM todos
       WHERE id = ? AND user_id = ?`,
      [id, userId]
    );

    if (!result[0] || !result[0].values[0]) {
      return null;
    }

    return this.mapRow(result[0].columns, result[0].values[0]);
  }

  /**
   * Find all todos for a user
   */
  static findByUserId(userId, filters = {}) {
    const db = getDatabase();

    let query = 'SELECT id, user_id, title, description, completed, created_at, updated_at FROM todos WHERE user_id = ?';
    const params = [userId];

    // Apply filters
    if (filters.completed !== undefined) {
      query += ' AND completed = ?';
      params.push(filters.completed ? 1 : 0);
    }

    query += ' ORDER BY created_at DESC';

    const result = db.exec(query, params);

    if (!result[0]) {
      return [];
    }

    return result[0].values.map(row => this.mapRow(result[0].columns, row));
  }

  /**
   * Update todo
   */
  static update(id, userId, updates) {
    const db = getDatabase();

    // Check if todo exists and belongs to user
    const existingTodo = this.findById(id, userId);
    if (!existingTodo) {
      return null;
    }

    const setClauses = [];
    const params = [];

    if (updates.title !== undefined) {
      setClauses.push('title = ?');
      params.push(updates.title);
    }

    if (updates.description !== undefined) {
      setClauses.push('description = ?');
      params.push(updates.description);
    }

    if (updates.completed !== undefined) {
      setClauses.push('completed = ?');
      params.push(updates.completed ? 1 : 0);
    }

    if (setClauses.length === 0) {
      return existingTodo;
    }

    setClauses.push('updated_at = CURRENT_TIMESTAMP');
    params.push(id, userId);

    db.run(
      `UPDATE todos SET ${setClauses.join(', ')} WHERE id = ? AND user_id = ?`,
      params
    );
    saveDatabase();

    return this.findById(id, userId);
  }

  /**
   * Delete todo
   */
  static delete(id, userId) {
    const db = getDatabase();

    // Check if todo exists and belongs to user
    const existingTodo = this.findById(id, userId);
    if (!existingTodo) {
      return false;
    }

    db.run('DELETE FROM todos WHERE id = ? AND user_id = ?', [id, userId]);
    saveDatabase();

    return true;
  }

  /**
   * Map database row to object
   */
  static mapRow(columns, values) {
    const todo = {};
    columns.forEach((col, index) => {
      if (col === 'completed') {
        todo[col] = values[index] === 1;
      } else {
        todo[col] = values[index];
      }
    });
    return todo;
  }
}

module.exports = TodoModel;