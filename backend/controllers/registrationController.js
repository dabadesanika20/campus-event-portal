const Registration = require('../models/Registration');
const Event = require('../models/Event');

// @desc    Register student for an event
// @route   POST /api/registrations/:eventId
// @access  Student
const registerForEvent = async (req, res) => {
  try {
    const event = await Event.findById(req.params.eventId);

    if (!event) {
      return res.status(404).json({ message: 'Event not found' });
    }

    // Check if event is in the past
    if (new Date(event.date) < new Date()) {
      return res.status(400).json({ message: 'Cannot register for a past event' });
    }

    // Check seat availability
    if (event.registeredCount >= event.totalSeats) {
      return res.status(400).json({ message: 'Event is fully booked' });
    }

    // Check for existing registration
    const existingReg = await Registration.findOne({
      student: req.user._id,
      event: req.params.eventId,
    });

    if (existingReg) {
      if (existingReg.status === 'confirmed') {
        return res.status(400).json({ message: 'Already registered for this event' });
      }
      // Re-activate cancelled registration
      existingReg.status = 'confirmed';
      await existingReg.save();
      event.registeredCount += 1;
      await event.save();
      return res.json({ message: 'Registration confirmed', registration: existingReg });
    }

    const registration = await Registration.create({
      student: req.user._id,
      event: req.params.eventId,
    });

    // Increment registered count
    event.registeredCount += 1;
    await event.save();

    res.status(201).json({ message: 'Successfully registered', registration });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Cancel registration
// @route   DELETE /api/registrations/:eventId
// @access  Student
const cancelRegistration = async (req, res) => {
  try {
    const registration = await Registration.findOne({
      student: req.user._id,
      event: req.params.eventId,
      status: 'confirmed',
    });

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    registration.status = 'cancelled';
    await registration.save();

    // Decrement registered count
    const event = await Event.findById(req.params.eventId);
    if (event && event.registeredCount > 0) {
      event.registeredCount -= 1;
      await event.save();
    }

    res.json({ message: 'Registration cancelled successfully' });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get current student's registrations
// @route   GET /api/registrations/my
// @access  Student
const getMyRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      student: req.user._id,
      status: 'confirmed',
    })
      .populate({
        path: 'event',
        select: 'title category date time venue imageUrl organizer totalSeats registeredCount',
      })
      .sort({ createdAt: -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all registrations for a specific event (admin)
// @route   GET /api/registrations/event/:eventId
// @access  Admin
const getEventRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find({
      event: req.params.eventId,
    })
      .populate('student', 'name email studentId department year')
      .populate('event', 'title date venue')
      .sort({ createdAt: -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Get all registrations (admin)
// @route   GET /api/registrations/all
// @access  Admin
const getAllRegistrations = async (req, res) => {
  try {
    const registrations = await Registration.find()
      .populate('student', 'name email studentId department year')
      .populate('event', 'title date venue category')
      .sort({ createdAt: -1 });

    res.json(registrations);
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

// @desc    Update participant status (admin)
// @route   PUT /api/registrations/:id/status
// @access  Admin
const updateParticipantStatus = async (req, res) => {
  try {
    const registration = await Registration.findById(req.params.id);

    if (!registration) {
      return res.status(404).json({ message: 'Registration not found' });
    }

    const { status } = req.body;
    if (!['confirmed', 'cancelled'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status' });
    }

    const previousStatus = registration.status;
    registration.status = status;
    await registration.save();

    // Adjust event count if status changed
    const event = await Event.findById(registration.event);
    if (event) {
      if (previousStatus === 'confirmed' && status === 'cancelled') {
        event.registeredCount = Math.max(0, event.registeredCount - 1);
      } else if (previousStatus === 'cancelled' && status === 'confirmed') {
        event.registeredCount += 1;
      }
      await event.save();
    }

    res.json({ message: 'Status updated', registration });
  } catch (error) {
    res.status(500).json({ message: 'Server error', error: error.message });
  }
};

module.exports = {
  registerForEvent,
  cancelRegistration,
  getMyRegistrations,
  getEventRegistrations,
  getAllRegistrations,
  updateParticipantStatus,
};
