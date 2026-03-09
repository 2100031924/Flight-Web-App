/**
 * Car Rental Model
 * Handles database operations for car rentals
 */

const { promisePool } = require('../config/db');

const CarRental = {
  /**
   * Create a new car rental
   */
  async create(rentalData) {
    const { userId, carName, carCategory, pickupLocation, dropoffLocation, pickupDate, dropoffDate, totalPrice, driverDetails } = rentalData;

    // Generate booking reference
    const bookingRef = 'CAR' + Date.now().toString(36).toUpperCase();

    const [result] = await promisePool.execute(
      `INSERT INTO car_rentals (user_id, car_name, car_category, pickup_location, dropoff_location, pickup_date, dropoff_date, total_price, driver_details, booking_reference)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, carName, carCategory, pickupLocation, dropoffLocation, pickupDate, dropoffDate, totalPrice, JSON.stringify(driverDetails), bookingRef]
    );
    return result;
  },

  /**
   * Get car rental by ID
   */
  async findById(id) {
    const [rows] = await promisePool.execute(
      'SELECT * FROM car_rentals WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  /**
   * Get all car rentals for a user
   */
  async findByUserId(userId) {
    const [rows] = await promisePool.execute(
      'SELECT * FROM car_rentals WHERE user_id = ? ORDER BY booking_date DESC',
      [userId]
    );
    return rows;
  },

  /**
   * Cancel a car rental
   */
  async cancel(id) {
    const [result] = await promisePool.execute(
      'UPDATE car_rentals SET status = ? WHERE id = ?',
      ['cancelled', id]
    );
    return result;
  }
};

module.exports = CarRental;
