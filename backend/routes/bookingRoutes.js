/**
 * Booking Routes
 * Handles booking-related routes
 */

const express = require('express');
const { body, param } = require('express-validator');
const router = express.Router();
const bookingController = require('../controllers/bookingController');
const auth = require('../middleware/auth');

// Validation rules
const bookingValidation = [
  body('flightId').isInt({ min: 1 }).withMessage('Valid flight ID is required'),
  body('passengers').isInt({ min: 1, max: 9 }).withMessage('Passengers must be between 1 and 9'),
  body('passengerDetails').isArray({ min: 1 }).withMessage('At least one passenger detail is required'),
  body('passengerDetails.*.firstName').trim().notEmpty().withMessage('First name is required'),
  body('passengerDetails.*.lastName').trim().notEmpty().withMessage('Last name is required'),
  body('passengerDetails.*.email').isEmail().withMessage('Valid email is required')
];

const idValidation = [
  param('id').isInt({ min: 1 }).withMessage('Valid booking ID is required')
];

// Protected routes (require authentication)
router.post('/', auth, bookingValidation, bookingController.createBooking);
router.get('/my-bookings', auth, bookingController.getMyBookings);
router.get('/:id', auth, idValidation, bookingController.getBooking);
router.delete('/cancel/:id', auth, idValidation, bookingController.cancelBooking);

// Admin routes
router.get('/', auth, bookingController.getAllBookings);

module.exports = router;
