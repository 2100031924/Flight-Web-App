/**
 * Flight Routes
 * Handles flight-related routes
 */

const express = require('express');
const router = express.Router();
const flightController = require('../controllers/flightController');
const { cacheMiddleware } = require('../services/cacheService');

// Public routes with caching
router.get('/search', cacheMiddleware('flights', 180), flightController.searchFlights);
router.get('/available', cacheMiddleware('flights', 180), flightController.getAvailableFlights);
router.get('/:id', cacheMiddleware('flights', 180), flightController.getFlight);
router.get('/', cacheMiddleware('flights', 180), flightController.getAllFlights);

// Protected routes (admin only - can be extended)
// router.post('/', auth, admin, flightController.createFlight);

module.exports = router;
