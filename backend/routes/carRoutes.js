/**
 * Car Routes
 * Handles car rental-related routes
 */

const express = require('express');
const router = express.Router();
const carController = require('../controllers/carController');
const { cacheMiddleware } = require('../services/cacheService');

// Public routes with caching
router.get('/', cacheMiddleware('cars', 600), carController.getAllCars);
router.get('/search', cacheMiddleware('cars', 600), carController.searchCars);
router.get('/:id', cacheMiddleware('cars', 600), carController.getCarById);

module.exports = router;
