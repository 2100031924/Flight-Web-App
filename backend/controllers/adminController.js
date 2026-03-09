/**
 * Admin Controller
 * Handles admin operations
 */

const User = require('../models/User');
const Booking = require('../models/Booking');
const Flight = require('../models/Flight');

// Middleware to check if user is admin
exports.isAdmin = async (req, res, next) => {
  try {
    // Check if user is admin based on email
    const adminEmail = process.env.ADMIN_EMAIL || 'admin@skyvoyage.com';

    if (req.user.email !== adminEmail) {
      return res.status(403).json({
        success: false,
        message: 'Access denied. Admin only.'
      });
    }
    next();
  } catch (error) {
    console.error('Admin check error:', error);
    res.status(500).json({
      success: false,
      message: 'Error checking admin status'
    });
  }
};

/**
 * @desc    Get dashboard statistics
 * @route   GET /api/admin/stats
 * @access  Private/Admin
 */
exports.getStats = async (req, res) => {
  try {
    // Get counts
    const users = await User.getCount();
    const bookings = await Booking.count();
    const flights = await Flight.getCount();
    const revenue = await Booking.getTotalRevenue();

    // Get recent bookings
    const recentBookings = await Booking.findAll(5, 0);

    res.json({
      success: true,
      stats: {
        totalUsers: users,
        totalBookings: bookings,
        totalFlights: flights,
        totalRevenue: revenue || 0,
        recentBookings
      }
    });
  } catch (error) {
    console.error('Get stats error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching stats'
    });
  }
};

/**
 * @desc    Get all users
 * @route   GET /api/admin/users
 * @access  Private/Admin
 */
exports.getUsers = async (req, res) => {
  try {
    const users = await User.findAll();

    res.json({
      success: true,
      count: users.length,
      users
    });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching users'
    });
  }
};

/**
 * @desc    Get all bookings (admin)
 * @route   GET /api/admin/bookings
 * @access  Private/Admin
 */
exports.getAllBookings = async (req, res) => {
  try {
    const page = parseInt(req.query.page) || 1;
    const limit = parseInt(req.query.limit) || 20;
    const offset = (page - 1) * limit;

    const bookings = await Booking.findAll(limit, offset);
    const total = await Booking.count();

    res.json({
      success: true,
      count: bookings.length,
      total,
      totalPages: Math.ceil(total / limit),
      currentPage: page,
      bookings
    });
  } catch (error) {
    console.error('Get all bookings error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching bookings'
    });
  }
};

/**
 * @desc    Update booking status
 * @route   PUT /api/admin/bookings/:id
 * @access  Private/Admin
 */
exports.updateBookingStatus = async (req, res) => {
  try {
    const { status } = req.body;
    const bookingId = req.params.id;

    if (!['confirmed', 'cancelled', 'completed'].includes(status)) {
      return res.status(400).json({
        success: false,
        message: 'Invalid status'
      });
    }

    await Booking.updateStatus(bookingId, status);

    res.json({
      success: true,
      message: 'Booking status updated'
    });
  } catch (error) {
    console.error('Update booking status error:', error);
    res.status(500).json({
      success: false,
      message: 'Error updating booking'
    });
  }
};

/**
 * @desc    Get all flights
 * @route   GET /api/admin/flights
 * @access  Private/Admin
 */
exports.getFlights = async (req, res) => {
  try {
    const flights = await Flight.findAll();

    res.json({
      success: true,
      count: flights.length,
      flights
    });
  } catch (error) {
    console.error('Get flights error:', error);
    res.status(500).json({
      success: false,
      message: 'Error fetching flights'
    });
  }
};

/**
 * @desc    Add new flight
 * @route   POST /api/admin/flights
 * @access  Private/Admin
 */
exports.createFlight = async (req, res) => {
  try {
    const { airline, airlineCode, source, destination, departureTime, arrivalTime, duration, stops, price, cabin, availableSeats } = req.body;

    const flight = await Flight.create({
      airline,
      airlineCode,
      source,
      destination,
      departureTime,
      arrivalTime,
      duration,
      stops,
      price,
      cabin,
      availableSeats
    });

    res.status(201).json({
      success: true,
      message: 'Flight created successfully',
      flight
    });
  } catch (error) {
    console.error('Create flight error:', error);
    res.status(500).json({
      success: false,
      message: 'Error creating flight'
    });
  }
};

/**
 * @desc    Delete flight
 * @route   DELETE /api/admin/flights/:id
 * @access  Private/Admin
 */
exports.deleteFlight = async (req, res) => {
  try {
    await Flight.delete(req.params.id);

    res.json({
      success: true,
      message: 'Flight deleted successfully'
    });
  } catch (error) {
    console.error('Delete flight error:', error);
    res.status(500).json({
      success: false,
      message: 'Error deleting flight'
    });
  }
};
