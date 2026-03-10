const TodoService = require('../services/todoService');
const { successResponse, errorResponse } = require('../utils/response');

class TodoController {
  /**
   * Get all todos
   * GET /api/todos
   */
  static async getAll(req, res) {
    try {
      const { completed } = req.query;
      const filters = {};

      if (completed !== undefined) {
        filters.completed = completed === 'true';
      }

      const todos = await TodoService.getAll(req.userId, filters);
      return successResponse(res, todos, 'Todos retrieved successfully');
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        error.code || 'GET_TODOS_ERROR',
        error.statusCode || 400
      );
    }
  }

  /**
   * Get a single todo
   * GET /api/todos/:id
   */
  static async getById(req, res) {
    try {
      const { id } = req.params;
      const todo = await TodoService.getById(parseInt(id), req.userId);
      return successResponse(res, todo, 'Todo retrieved successfully');
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        error.code || 'GET_TODO_ERROR',
        error.statusCode || 404
      );
    }
  }

  /**
   * Create a new todo
   * POST /api/todos
   */
  static async create(req, res) {
    try {
      const { title, description } = req.body;
      const todo = await TodoService.create(req.userId, title, description);
      return successResponse(res, todo, 'Todo created successfully', 201);
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        error.code || 'CREATE_TODO_ERROR',
        error.statusCode || 400
      );
    }
  }

  /**
   * Update a todo
   * PUT /api/todos/:id
   */
  static async update(req, res) {
    try {
      const { id } = req.params;
      const { title, description, completed } = req.body;

      const updates = {};
      if (title !== undefined) updates.title = title;
      if (description !== undefined) updates.description = description;
      if (completed !== undefined) updates.completed = completed;

      const todo = await TodoService.update(parseInt(id), req.userId, updates);
      return successResponse(res, todo, 'Todo updated successfully');
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        error.code || 'UPDATE_TODO_ERROR',
        error.statusCode || 400
      );
    }
  }

  /**
   * Delete a todo
   * DELETE /api/todos/:id
   */
  static async delete(req, res) {
    try {
      const { id } = req.params;
      await TodoService.delete(parseInt(id), req.userId);
      return successResponse(res, null, 'Todo deleted successfully');
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        error.code || 'DELETE_TODO_ERROR',
        error.statusCode || 404
      );
    }
  }

  /**
   * Toggle todo completion
   * PATCH /api/todos/:id/toggle
   */
  static async toggleComplete(req, res) {
    try {
      const { id } = req.params;
      const todo = await TodoService.toggleComplete(parseInt(id), req.userId);
      return successResponse(res, todo, 'Todo status toggled successfully');
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        error.code || 'TOGGLE_TODO_ERROR',
        error.statusCode || 400
      );
    }
  }
}

module.exports = TodoController;