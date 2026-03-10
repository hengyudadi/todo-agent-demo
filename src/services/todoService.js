const TodoModel = require('../models/todoModel');
const { NotFoundError, ValidationError } = require('../utils/errors');

class TodoService {
  /**
   * Create a new todo
   */
  static create(userId, title, description) {
    if (!title || title.trim().length === 0) {
      throw new ValidationError('Title is required');
    }

    if (title.length > 200) {
      throw new ValidationError('Title must be less than 200 characters');
    }

    return TodoModel.create(userId, title.trim(), description?.trim() || null);
  }

  /**
   * Get all todos for a user
   */
  static getAll(userId, filters = {}) {
    return TodoModel.findByUserId(userId, filters);
  }

  /**
   * Get a single todo by ID
   */
  static getById(id, userId) {
    const todo = TodoModel.findById(id, userId);

    if (!todo) {
      throw new NotFoundError('Todo not found');
    }

    return todo;
  }

  /**
   * Update a todo
   */
  static update(id, userId, updates) {
    if (updates.title !== undefined) {
      if (!updates.title || updates.title.trim().length === 0) {
        throw new ValidationError('Title cannot be empty');
      }

      if (updates.title.length > 200) {
        throw new ValidationError('Title must be less than 200 characters');
      }
    }

    const todo = TodoModel.update(id, userId, updates);

    if (!todo) {
      throw new NotFoundError('Todo not found');
    }

    return todo;
  }

  /**
   * Delete a todo
   */
  static delete(id, userId) {
    const deleted = TodoModel.delete(id, userId);

    if (!deleted) {
      throw new NotFoundError('Todo not found');
    }

    return true;
  }

  /**
   * Toggle todo completion status
   */
  static toggleComplete(id, userId) {
    const todo = TodoModel.findById(id, userId);

    if (!todo) {
      throw new NotFoundError('Todo not found');
    }

    return TodoModel.update(id, userId, { completed: !todo.completed });
  }
}

module.exports = TodoService;