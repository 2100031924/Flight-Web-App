/**
 * Destination Routes
 * Handles destination-related routes
 */

const express = require('express');
const router = express.Router();
const destinationController = require('../controllers/destinationController');
const { cacheMiddleware } = require('../services/cacheService');

// Public routes with caching
router.get('/', cacheMiddleware('destinations', 3600), destinationController.getAllDestinations);
router.get('/:id', cacheMiddleware('destinations', 3600), destinationController.getDestinationById);

module.exports = router;
