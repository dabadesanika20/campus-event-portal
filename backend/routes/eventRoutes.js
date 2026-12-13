const express = require('express');
const router = express.Router();
const { body } = require('express-validator');
const {
  getEvents,
  getEventById,
  createEvent,
  updateEvent,
  deleteEvent,
} = require('../controllers/eventController');
const { protect } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

const eventValidation = [
  body('title').trim().notEmpty().withMessage('Title is required'),
  body('description').trim().notEmpty().withMessage('Description is required'),
  body('category')
    .isIn(['Cultural', 'Technical', 'Sports', 'Workshop', 'Seminar', 'Other'])
    .withMessage('Invalid category'),
  body('date').isISO8601().withMessage('Valid date is required'),
  body('time').trim().notEmpty().withMessage('Time is required'),
  body('venue').trim().notEmpty().withMessage('Venue is required'),
  body('totalSeats')
    .isInt({ min: 1 })
    .withMessage('Total seats must be at least 1'),
];

router.get('/', getEvents);
router.get('/:id', getEventById);
router.post('/', protect, adminOnly, eventValidation, createEvent);
router.put('/:id', protect, adminOnly, updateEvent);
router.delete('/:id', protect, adminOnly, deleteEvent);

module.exports = router;
