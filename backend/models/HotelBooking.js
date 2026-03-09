/**
 * Hotel Booking Model
 * Handles database operations for hotel bookings
 */

const { promisePool } = require('../config/db');

const HotelBooking = {
  /**
   * Create a new hotel booking
   */
  async create(bookingData) {
    const { userId, hotelName, hotelLocation, checkIn, checkOut, guests, rooms, totalPrice, guestDetails } = bookingData;

    // Generate booking reference
    const bookingRef = 'HTL' + Date.now().toString(36).toUpperCase();

    const [result] = await promisePool.execute(
      `INSERT INTO hotel_bookings (user_id, hotel_name, hotel_location, check_in, check_out, guests, rooms, total_price, guest_details, booking_reference)
       VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`,
      [userId, hotelName, hotelLocation, checkIn, checkOut, guests, rooms, totalPrice, JSON.stringify(guestDetails), bookingRef]
    );
    return result;
  },

  /**
   * Get hotel booking by ID
   */
  async findById(id) {
    const [rows] = await promisePool.execute(
      'SELECT * FROM hotel_bookings WHERE id = ?',
      [id]
    );
    return rows[0];
  },

  /**
   * Get all hotel bookings for a user
   */
  async findByUserId(userId) {
    const [rows] = await promisePool.execute(
      'SELECT * FROM hotel_bookings WHERE user_id = ? ORDER BY booking_date DESC',
      [userId]
    );
    return rows;
  },

  /**
   * Cancel a hotel booking
   */
  async cancel(id) {
    const [result] = await promisePool.execute(
      'UPDATE hotel_bookings SET status = ? WHERE id = ?',
      ['cancelled', id]
    );
    return result;
  }
};

module.exports = HotelBooking;
