const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const UserModel = require('../models/userModel');
const { ConflictError, UnauthorizedError } = require('../utils/errors');

const JWT_SECRET = process.env.JWT_SECRET || 'default-secret-change-in-production';
const JWT_EXPIRES_IN = process.env.JWT_EXPIRES_IN || '7d';

class AuthService {
  /**
   * Register a new user
   */
  static async register(username, password) {
    // Check if username already exists
    const existingUser = UserModel.findByUsername(username);
    if (existingUser) {
      throw new ConflictError('Username already exists');
    }

    // Hash password
    const hashedPassword = await bcrypt.hash(password, 10);

    // Create user
    const user = UserModel.create(username, hashedPassword);
    if (!user) {
      throw new ConflictError('Failed to create user');
    }

    // Generate token
    const token = this.generateToken(user.id);

    return {
      user,
      token
    };
  }

  /**
   * Login user
   */
  static async login(username, password) {
    // Find user
    const user = UserModel.findByUsername(username);
    if (!user) {
      throw new UnauthorizedError('Invalid credentials');
    }

    // Verify password
    const isValidPassword = await bcrypt.compare(password, user.password);
    if (!isValidPassword) {
      throw new UnauthorizedError('Invalid credentials');
    }

    // Generate token
    const token = this.generateToken(user.id);

    // Return user without password
    const { password: _, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
      token
    };
  }

  /**
   * Generate JWT token
   */
  static generateToken(userId) {
    return jwt.sign(
      { userId },
      JWT_SECRET,
      { expiresIn: JWT_EXPIRES_IN }
    );
  }

  /**
   * Verify JWT token
   */
  static verifyToken(token) {
    try {
      return jwt.verify(token, JWT_SECRET);
    } catch (error) {
      return null;
    }
  }

  /**
   * Get user by ID
   */
  static getUserById(userId) {
    return UserModel.findById(userId);
  }
}

module.exports = AuthService;