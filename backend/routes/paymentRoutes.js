/**
 * Payment Routes
 * Handles payment-related routes
 */

const express = require('express');
const router = express.Router();
const paymentController = require('../controllers/paymentController');
const auth = require('../middleware/auth');

// Public routes
router.get('/config', paymentController.getConfig);

// Protected routes
router.post('/create-intent', auth, paymentController.createPaymentIntent);
router.post('/confirm', auth, paymentController.confirmPayment);
router.get('/:id', auth, paymentController.getPaymentStatus);
router.post('/refund', auth, paymentController.createRefund);

module.exports = router;
