/**
 * Booking Controller
 * Handles booking-related operations
 */

const { validationResult } = require('express-validator');
const Booking = require('../models/Booking');
const Flight = require('../models/Flight');
const User = require('../models/User');
const { sendBookingConfirmation, sendCancellationEmail } = require('../services/emailService');

/**
 * @desc    Create a new booking
 * @route   POST /api/bookings
 * @access  Private
 */
exports.createBooking = async (req, res) => {
  try {
    // Check validation errors
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({
        success: false,
        errors: errors.array()
      });
    }

    const { flightId, passengers, passengerDetails } = req.body;
    const userId = req.user.id;

    // Get flight details
    const flight = await Flight.findById(flightId);
    if (!flight) {
      return res.status(404).json({
        success: false,
        message: 'Flight not found'
      });
    }

    // Check availability
    if (flight.available_seats < passengers) {
      return res.status(400).json({
        success: false,
        message: `Only ${flight.available_seats} seats available`
      });
    }

    // Calculate total price
    const totalPrice = flight.price * passengers;

    // Create booking
    const booking = await Booking.create({
      userId,
      flightId,
      passengers,
      totalPrice,
      passengerDetails
    });

    // Update flight availability
    await Flight.updateAvailability(flightId, passengers);

    // Get booking with flight details
    const bookingDetails = await Booking.findById(booking.insertId);

    // Send confirmation email (async, don't wait)
    const user = await User.findById(userId);
    if (user && user.email) {
      sendBookingConfirmation(user, bookingDetails, flight).catch(err => console.error('Email error:', err));
    }

    res.status(201).json({
      success: true,
      message: 'Booking created successfully',
      booking: {
        ...bookingDetails,
        passenger_details: JSON.parse(bookingDetails.passenger_details || '[]')
      }
    });
  } catch (error) {
    console.error('Create booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating booking'
    });
  }
};

/**
 * @desc    Get user's bookings
 * @route   GET /api/bookings/my-bookings
 * @access  Private
 */
exports.getMyBookings = async (req, res) => {
  try {
    const bookings = await Booking.findByUserId(req.user.id);

    // Parse passenger details for each booking
    const bookingsWithDetails = bookings.map(booking => ({
      ...booking,
      passenger_details: JSON.parse(booking.passenger_details || '[]')
    }));

    res.json({
      success: true,
      count: bookingsWithDetails.length,
      bookings: bookingsWithDetails
    });
  } catch (error) {
    console.error('Get bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings'
    });
  }
};

/**
 * @desc    Get single booking
 * @route   GET /api/bookings/:id
 * @access  Private
 */
exports.getBooking = async (req, res) => {
  try {
    const booking = await Booking.findByUserAndBookingId(req.user.id, req.params.id);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    res.json({
      success: true,
      booking: {
        ...booking,
        passenger_details: JSON.parse(booking.passenger_details || '[]')
      }
    });
  } catch (error) {
    console.error('Get booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching booking'
    });
  }
};

/**
 * @desc    Cancel a booking
 * @route   DELETE /api/bookings/cancel/:id
 * @access  Private
 */
exports.cancelBooking = async (req, res) => {
  try {
    const bookingId = req.params.id;

    // Check if booking exists and belongs to user
    const booking = await Booking.findByUserAndBookingId(req.user.id, bookingId);

    if (!booking) {
      return res.status(404).json({
        success: false,
        message: 'Booking not found'
      });
    }

    // Check if already cancelled
    if (booking.status === 'cancelled') {
      return res.status(400).json({
        success: false,
        message: 'Booking already cancelled'
      });
    }

    // Get flight details for email
    const flight = await Flight.findById(booking.flight_id);

    // Cancel booking
    await Booking.cancel(bookingId);

    // Restore flight availability
    await Flight.restoreAvailability(booking.flight_id, booking.passengers);

    // Send cancellation email (async)
    const user = await User.findById(req.user.id);
    if (user && user.email && flight) {
      sendCancellationEmail(user, booking, flight).catch(err => console.error('Email error:', err));
    }

    res.json({
      success: true,
      message: 'Booking cancelled successfully'
    });
  } catch (error) {
    console.error('Cancel booking error:', error);
    res.status(500).json({
      success: false,
      message: 'Error cancelling booking'
    });
  }
};

/**
 * @desc    Get all bookings (admin)
 * @route   GET /api/bookings
 * @access  Private/Admin
 */
exports.getAllBookings = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 50;
    const offset = (page - 1) * limit;

    const bookings = await Booking.findAll(limit, offset);
    const total = await Booking.count();

    // Parse passenger details for each booking
    const bookingsWithDetails = bookings.map(booking => ({
      ...booking,
      passenger_details: JSON.parse(booking.passenger_details || '[]')
    }));

    res.json({
      success: true,
      count: bookingsWithDetails.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      bookings: bookingsWithDetails
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings'
    });
  }
};
