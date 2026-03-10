const AuthService = require('../services/authService');
const { successResponse, errorResponse } = require('../utils/response');
const { ValidationError } = require('../utils/errors');

class AuthController {
  /**
   * Register a new user
   * POST /api/auth/register
   */
  static async register(req, res) {
    try {
      const { username, password } = req.body;

      // Validation
      if (!username || !password) {
        throw new ValidationError('Username and password are required');
      }

      if (username.length < 3 || username.length > 50) {
        throw new ValidationError('Username must be between 3 and 50 characters');
      }

      if (password.length < 6) {
        throw new ValidationError('Password must be at least 6 characters');
      }

      const result = await AuthService.register(username, password);

      return successResponse(res, result, 'User registered successfully', 201);
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        error.code || 'REGISTER_ERROR',
        error.statusCode || 400
      );
    }
  }

  /**
   * Login user
   * POST /api/auth/login
   */
  static async login(req, res) {
    try {
      const { username, password } = req.body;

      // Validation
      if (!username || !password) {
        throw new ValidationError('Username and password are required');
      }

      const result = await AuthService.login(username, password);

      return successResponse(res, result, 'Login successful');
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        error.code || 'LOGIN_ERROR',
        error.statusCode || 401
      );
    }
  }

  /**
   * Get current user profile
   * GET /api/auth/me
   */
  static async getProfile(req, res) {
    try {
      const user = await AuthService.getUserById(req.userId);

      if (!user) {
        return errorResponse(res, 'User not found', 'NOT_FOUND', 404);
      }

      return successResponse(res, user, 'Profile retrieved successfully');
    } catch (error) {
      return errorResponse(
        res,
        error.message,
        error.code || 'PROFILE_ERROR',
        error.statusCode || 400
      );
    }
  }
}

module.exports = AuthController;