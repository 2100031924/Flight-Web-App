/**
 * Flight Model
 * Handles database operations for flights
 */

const { promisePool } = require('../config/db');

const Flight = {
  /**
   * Get all flights
   * @returns {Promise} - Array of flights
   */
  async findAll() {
    const [rows] = await promisePool.execute(
      'SELECT * FROM flights ORDER BY departure_time ASC'
    );
    return rows;
  },

  /**
   * Search flights by source, destination, and date
   * @param {string} source - Source city/airport
   * @param {string} destination - Destination city/airport
   * @param {string} date - Departure date
   * @returns {Promise} - Array of matching flights
   */
  async search(source, destination, date) {
    let query = `
      SELECT f.*,
        TIME_FORMAT(f.departure_time, '%H:%i') as departure_time_formatted,
        TIME_FORMAT(f.arrival_time, '%H:%i') as arrival_time_formatted
      FROM flights f
      WHERE LOWER(f.source) = LOWER(?)
      AND LOWER(f.destination) = LOWER(?)
    `;
    const params = [source, destination];

    if (date) {
      query += ' AND DATE(f.departure_time) = ?';
      params.push(date);
    }

    query += ' ORDER BY f.departure_time ASC';

    const [rows] = await promisePool.execute(query, params);
    return rows;
  },

  /**
   * Get flight by ID
   * @param {number} id - Flight ID
   * @returns {Promise} - Flight object
   */
  async findById(id) {
    const [rows] = await promisePool.execute(
      `SELECT f.*,
        TIME_FORMAT(f.departure_time, '%H:%i') as departure_time_formatted,
        TIME_FORMAT(f.arrival_time, '%H:%i') as arrival_time_formatted
      FROM flights f
      WHERE f.id = ?`,
      [id]
    );
    return rows[0];
  },

  /**
   * Get available flights (with available seats)
   * @returns {Promise} - Array of available flights
   */
  async findAvailable() {
    const [rows] = await promisePool.execute(
      `SELECT f.*,
        TIME_FORMAT(f.departure_time, '%H:%i') as departure_time_formatted,
        TIME_FORMAT(f.arrival_time, '%H:%i') as arrival_time_formatted
      FROM flights f
      WHERE f.available_seats > 0
      ORDER BY f.departure_time ASC`
    );
    return rows;
  },

  /**
   * Create a new flight (for admin)
   * @param {Object} flightData - Flight data
   * @returns {Promise} - Insert result
   */
  async create(flightData) {
    const {
      airline, flight_number, source, destination,
      departure_time, arrival_time, duration,
      price, available_seats, status
    } = flightData;

    const [result] = await promisePool.execute(
      `INSERT INTO flights
        (airline, flight_number, source, destination, departure_time, arrival_time, duration, price, available_seats, status)
      VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [airline, flight_number, source, destination,
        departure_time, arrival_time, duration,
        price, available_seats || 100, status || 'on_time']
    );
    return result;
  },

  /**
   * Update flight availability after booking
   * @param {number} flightId - Flight ID
   * @param {number} seats - Number of seats to reduce
   * @returns {Promise} - Update result
   */
  async updateAvailability(flightId, seats) {
    const [result] = await promisePool.execute(
      'UPDATE flights SET available_seats = available_seats - ? WHERE id = ?',
      [seats, flightId]
    );
    return result;
  },

  /**
   * Restore flight availability after cancellation
   * @param {number} flightId - Flight ID
   * @param {number} seats - Number of seats to restore
   * @returns {Promise} - Update result
   */
  async restoreAvailability(flightId, seats) {
    const [result] = await promisePool.execute(
      'UPDATE flights SET available_seats = available_seats + ? WHERE id = ?',
      [seats, flightId]
    );
    return result;
  },

  /**
   * Get count of all flights
   * @returns {Promise} - Count
   */
  async getCount() {
    const [rows] = await promisePool.execute('SELECT COUNT(*) as count FROM flights');
    return rows[0].count;
  },

  /**
   * Delete a flight
   * @param {number} id - Flight ID
   * @returns {Promise} - Delete result
   */
  async delete(id) {
    const [result] = await promisePool.execute('DELETE FROM flights WHERE id = ?', [id]);
    return result;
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

module.exports = Flight;
