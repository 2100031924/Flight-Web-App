/**
 * Auth Routes
 * Handles user authentication routes
 */

const express = require('express');
const { body } = require('express-validator');
const router = express.Router();
const authController = require('../controllers/authController');
const auth = require('../middleware/auth');

// Validation rules
const registerValidation = [
  body('name').trim().notEmpty().withMessage('Name is required')
    .isLength({ min: 2, max: 50 }).withMessage('Name must be between 2 and 50 characters'),
  body('email').isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  body('password').isLength({ min: 6, max: 100 }).withMessage('Password must be between 6 and 100 characters')
    .matches(/\d/).withMessage('Password must contain at least one number')
];

const loginValidation = [
  body('email').isEmail().withMessage('Please enter a valid email')
    .normalizeEmail(),
  body('password').notEmpty().withMessage('Password is required')
];

const googleLoginValidation = [
  body('email').isEmail().withMessage('Valid email is required')
    .normalizeEmail(),
  body('name').trim().notEmpty().withMessage('Name is required'),
  body('uid').trim().notEmpty().withMessage('Google UID is required')
];

// Routes
router.post('/register', registerValidation, authController.register);
router.post('/login', loginValidation, authController.login);
router.post('/google', googleLoginValidation, authController.googleLogin);
router.get('/profile', auth, authController.getProfile);
router.put('/profile', auth, authController.updateProfile);

module.exports = router;
