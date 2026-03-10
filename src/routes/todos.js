const express = require('express');
const router = express.Router();
const TodoController = require('../controllers/todoController');
const authMiddleware = require('../middleware/auth');
const {
  createTodoValidation,
  updateTodoValidation,
  todoIdValidation,
  todoQueryValidation
} = require('../middleware/validate');

// All todo routes require authentication
router.use(authMiddleware);

/**
 * @route   GET /api/todos
 * @desc    Get all todos for current user
 * @access  Private
 */
router.get('/', todoQueryValidation, TodoController.getAll);

/**
 * @route   GET /api/todos/:id
 * @desc    Get a single todo
 * @access  Private
 */
router.get('/:id', todoIdValidation, TodoController.getById);

/**
 * @route   POST /api/todos
 * @desc    Create a new todo
 * @access  Private
 */
router.post('/', createTodoValidation, TodoController.create);

/**
 * @route   PUT /api/todos/:id
 * @desc    Update a todo
 * @access  Private
 */
router.put('/:id', updateTodoValidation, TodoController.update);

/**
 * @route   DELETE /api/todos/:id
 * @desc    Delete a todo
 * @access  Private
 */
router.delete('/:id', todoIdValidation, TodoController.delete);

/**
 * @route   PATCH /api/todos/:id/toggle
 * @desc    Toggle todo completion status
 * @access  Private
 */
router.patch('/:id/toggle', todoIdValidation, TodoController.toggleComplete);

module.exports = router;