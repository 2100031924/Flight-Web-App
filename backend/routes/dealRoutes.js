/**
 * Deal Routes
 * Handles deal-related routes
 */

const express = require('express');
const router = express.Router();
const dealController = require('../controllers/dealController');
const { cacheMiddleware } = require('../services/cacheService');

// Public routes with caching
router.get('/', cacheMiddleware('deals', 900), dealController.getAllDeals);
router.get('/:id', cacheMiddleware('deals', 900), dealController.getDealById);

module.exports = router;
