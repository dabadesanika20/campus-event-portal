const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const { registerStudent, loginStudent, loginAdmin } = require('../controllers/authController');

// Student registration
router.post(
  '/register',
  [
    body('name').trim().notEmpty().withMessage('Name is required'),
    body('email').isEmail().withMessage('Valid email is required'),
    body('password')
      .isLength({ min: 6 })
      .withMessage('Password must be at least 6 characters'),
    body('studentId').trim().notEmpty().withMessage('Student ID is required'),
    body('department').trim().notEmpty().withMessage('Department is required'),
    body('year')
      .isInt({ min: 1, max: 4 })
      .withMessage('Year must be between 1 and 4'),
  ],
  registerStudent
);

// Student login
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  loginStudent
);

// Admin login
router.post(
  '/admin/login',
  [
    body('email').isEmail().withMessage('Valid email is required'),
    body('password').notEmpty().withMessage('Password is required'),
  ],
  loginAdmin
);

module.exports = router;
