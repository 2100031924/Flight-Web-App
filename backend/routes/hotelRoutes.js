/**
 * Hotel Routes
 * Handles hotel-related routes
 */

const express = require('express');
const router = express.Router();
const hotelController = require('../controllers/hotelController');
const { cacheMiddleware } = require('../services/cacheService');

// Public routes with caching
router.get('/', cacheMiddleware('hotels', 600), hotelController.getAllHotels);
router.get('/search', cacheMiddleware('hotels', 600), hotelController.searchHotels);
router.get('/:id', cacheMiddleware('hotels', 600), hotelController.getHotelById);

module.exports = router;
