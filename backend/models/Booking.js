/**
 * Booking Model
 * Handles database operations for bookings
 */

const { promisePool } = require('../config/db');

const Booking = {
  /**
   * Create a new booking
   * @param {Object} bookingData - Booking data
   * @returns {Promise} - Insert result
   */
  async create(bookingData) {
    const { userId, flightId, passengers, totalPrice, passengerDetails } = bookingData;

    const [result] = await promisePool.execute(
      `INSERT INTO bookings (user_id, flight_id, passengers, total_price, passenger_details, booking_date)
       VALUES (?, ?, ?, ?, ?, NOW())`,
      [userId, flightId, passengers, totalPrice, JSON.stringify(passengerDetails)]
    );
    return result;
  },

  /**
   * Get booking by ID
   * @param {number} id - Booking ID
   * @returns {Promise} - Booking object
   */
  async findById(id) {
    const [rows] = await promisePool.execute(
      `SELECT b.*,
        f.airline, f.flight_number, f.source, f.destination,
        f.departure_time, f.arrival_time, f.duration,
        TIME_FORMAT(f.departure_time, '%H:%i') as departure_time_formatted,
        TIME_FORMAT(f.arrival_time, '%H:%i') as arrival_time_formatted
       FROM bookings b
       JOIN flights f ON b.flight_id = f.id
       WHERE b.id = ?`,
      [id]
    );
    return rows[0];
  },

  /**
   * Get all bookings for a user
   * @param {number} userId - User ID
   * @returns {Promise} - Array of bookings
   */
  async findByUserId(userId) {
    const [rows] = await promisePool.execute(
      `SELECT b.*,
        f.airline, f.flight_number, f.source, f.destination,
        f.departure_time, f.arrival_time, f.duration,
        TIME_FORMAT(f.departure_time, '%H:%i') as departure_time_formatted,
        TIME_FORMAT(f.arrival_time, '%H:%i') as arrival_time_formatted
       FROM bookings b
       JOIN flights f ON b.flight_id = f.id
       WHERE b.user_id = ?
       ORDER BY b.booking_date DESC`,
      [userId]
    );
    return rows;
  },

  /**
   * Get booking by user and booking ID
   * @param {number} userId - User ID
   * @param {number} bookingId - Booking ID
   * @returns {Promise} - Booking object
   */
  async findByUserAndBookingId(userId, bookingId) {
    const [rows] = await promisePool.execute(
      'SELECT * FROM bookings WHERE user_id = ? AND id = ?',
      [userId, bookingId]
    );
    return rows[0];
  },

  /**
   * Cancel a booking
   * @param {number} id - Booking ID
   * @returns {Promise} - Update result
   */
  async cancel(id) {
    const [result] = await promisePool.execute(
      'UPDATE bookings SET status = ? WHERE id = ?',
      ['cancelled', id]
    );
    return result;
  },

  /**
   * Get booking with flight details for admin
   * @param {number} id - Booking ID
   * @returns {Promise} - Booking object with flight details
   */
  async findByIdWithDetails(id) {
    const [rows] = await promisePool.execute(
      `SELECT b.*,
        u.name as user_name, u.email as user_email, u.phone as user_phone,
        f.airline, f.flight_number, f.source, f.destination,
        f.departure_time, f.arrival_time, f.duration,
        f.price as flight_price
       FROM bookings b
       JOIN flights f ON b.flight_id = f.id
       JOIN users u ON b.user_id = u.id
       WHERE b.id = ?`,
      [id]
    );
    return rows[0];
  },

  /**
   * Get all bookings (for admin)
   * @param {number} limit - Number of bookings to fetch
   * @param {number} offset - Offset for pagination
   * @returns {Promise} - Array of bookings
   */
  async findAll(limit = 50, offset = 0) {
    const [rows] = await promisePool.execute(
      `SELECT b.*,
        u.name as user_name, u.email as user_email,
        f.airline, f.flight_number, f.source, f.destination
       FROM bookings b
       JOIN flights f ON b.flight_id = f.id
       JOIN users u ON b.user_id = u.id
       ORDER BY b.booking_date DESC
       LIMIT ? OFFSET ?`,
      [limit, offset]
    );
    return rows;
  },

  /**
   * Get count of all bookings
   * @returns {Promise} - Count
   */
  async count() {
    const [rows] = await promisePool.execute('SELECT COUNT(*) as count FROM bookings');
    return rows[0].count;
  },

  /**
   * Get total revenue from completed bookings
   * @returns {Promise} - Total revenue
   */
  async getTotalRevenue() {
    const [rows] = await promisePool.execute(
      "SELECT COALESCE(SUM(total_price), 0) as total FROM bookings WHERE status = 'confirmed'"
    );
    return rows[0].total;
  },

  /**
   * Update booking status
   * @param {number} id - Booking ID
   * @param {string} status - Status
   * @returns {Promise} - Update result
   */
  async updateStatus(id, status) {
    const [result] = await promisePool.execute(
      'UPDATE bookings SET status = ? WHERE id = ?',
      [status, id]
    );
    return result;
  }
};

module.exports = Booking;
