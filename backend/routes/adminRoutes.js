/**
 * Admin Routes
 * Handles admin operations
 */

const express = require('express');
const { body, param } = require('express-validator');
const router = express.Router();
const adminController = require('../controllers/adminController');
const auth = require('../middleware/auth');

// All routes require authentication and admin check
router.use(auth);

// Stats
router.get('/stats', adminController.getStats);

// Users
router.get('/users', adminController.getUsers);

// Bookings
router.get('/bookings', adminController.getAllBookings);
router.put('/bookings/:id',
  param('id').isInt({ min: 1 }).withMessage('Valid booking ID required'),
  body('status').isIn(['confirmed', 'cancelled', 'completed']).withMessage('Invalid status'),
  adminController.updateBookingStatus
);

// Flights
router.get('/flights', adminController.getFlights);
router.post('/flights',
  body('airline').trim().notEmpty().withMessage('Airline is required'),
  body('source').trim().notEmpty().withMessage('Source is required'),
  body('destination').trim().notEmpty().withMessage('Destination is required'),
  body('price').isFloat({ min: 0 }).withMessage('Valid price is required'),
  adminController.createFlight
);
router.delete('/flights/:id', param('id').isInt({ min: 1 }).withMessage('Valid flight ID required'), adminController.deleteFlight);

module.exports = router;
