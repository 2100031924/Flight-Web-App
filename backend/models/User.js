/**
 * User Model
 * Handles database operations for users
 */

const { promisePool } = require('../config/db');

const User = {
  /**
   * Create a new user in the database
   * @param {Object} userData - User data object
   * @returns {Promise} - Insert result
   */
  async create(userData) {
    const { name, email, password, phone } = userData;
    const [result] = await promisePool.execute(
      'INSERT INTO users (name, email, password, phone) VALUES (?, ?, ?, ?)',
      [name, email, password, phone || null]
    );
    return result;
  },

  /**
   * Find user by email
   * @param {string} email - User email
   * @returns {Promise} - User object
   */
  async findByEmail(email) {
    const [rows] = await promisePool.execute(
      'SELECT * FROM users WHERE email = ?',
      [email]
    );
    return rows[0];
  },

  /**
   * Find user by ID
   * @param {number} id - User ID
   * @returns {Promise} - User object
   */
  async findById(id) {
    const [rows] = await promisePool.execute(
      'SELECT id, name, email, phone, created_at FROM users WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  /**
   * Update user profile
   * @param {number} id - User ID
   * @param {Object} userData - Updated user data
   * @returns {Promise} - Update result
   */
  async update(id, userData) {
    const { name, phone } = userData;
    const [result] = await promisePool.execute(
      'UPDATE users SET name = ?, phone = ? WHERE id = ?',
      [name, phone, id]
    );
    return result;
  },

  /**
   * Get count of all users
   * @returns {Promise} - Count
   */
  async getCount() {
    const [rows] = await promisePool.execute('SELECT COUNT(*) as count FROM users');
    return rows[0].count;
  },

  /**
   * Get all users
   * @returns {Promise} - Array of users
   */
  async findAll() {
    const [rows] = await promisePool.execute('SELECT id, name, email, phone, created_at FROM users ORDER BY created_at DESC');
    return rows;
  }
};

module.exports = User;
