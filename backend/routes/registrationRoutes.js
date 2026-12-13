const express = require('express');
const router = express.Router();
const {
  registerForEvent,
  cancelRegistration,
  getMyRegistrations,
  getEventRegistrations,
  getAllRegistrations,
  updateParticipantStatus,
} = require('../controllers/registrationController');
const { protect, studentOnly } = require('../middleware/authMiddleware');
const { adminOnly } = require('../middleware/adminMiddleware');

// Student routes
router.get('/my', protect, studentOnly, getMyRegistrations);
router.post('/:eventId', protect, studentOnly, registerForEvent);
router.delete('/:eventId', protect, studentOnly, cancelRegistration);

// Admin routes
router.get('/all', protect, adminOnly, getAllRegistrations);
router.get('/event/:eventId', protect, adminOnly, getEventRegistrations);
router.put('/:id/status', protect, adminOnly, updateParticipantStatus);

module.exports = router;
