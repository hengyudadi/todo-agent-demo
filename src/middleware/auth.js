const AuthService = require('../services/authService');
const { UnauthorizedError } = require('../utils/errors');

/**
 * JWT Authentication Middleware
 */
function authMiddleware(req, res, next) {
  try {
    // Get token from header
    const authHeader = req.headers.authorization;

    if (!authHeader || !authHeader.startsWith('Bearer ')) {
      throw new UnauthorizedError('No token provided');
    }

    const token = authHeader.split(' ')[1];

    // Verify token
    const decoded = AuthService.verifyToken(token);

    if (!decoded) {
      throw new UnauthorizedError('Invalid or expired token');
    }

    // Attach user ID to request
    req.userId = decoded.userId;

    next();
  } catch (error) {
    res.status(error.statusCode || 401).json({
      success: false,
      error: error.message,
      code: error.code || 'UNAUTHORIZED'
    });
  }
}

module.exports = authMiddleware;