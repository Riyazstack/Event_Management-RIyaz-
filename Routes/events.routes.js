const express = require('express');
const { auth } = require('../middleware/auth');
const { requireRole } = require('../middleware/roles');
const { respond } = require('../utils/respond');
const Event = require('../models/Event');
const Registration = require('../models/Registration');

const router = express.Router();
console.log('auth type:', typeof auth);

router.get('/', async (req, res) => {
  try {
    const events = await Event.find().populate('createdBy', 'name email role');
    return respond.ok(res, events);
  } catch (e) {
    return respond.error(res, e.message);
  }
});

router.post('/', auth, requireRole('admin'), async (req, res) => {
  try {
    const { title, description, date } = req.body;
    if (!title || !date) return respond.bad(res, 'title and date are required');

    const event = await Event.create({
      title,
      description,
      date,
      createdBy: req.user._id
    });
    return respond.created(res, event);
  } catch (e) {
    return respond.error(res, e.message);
  }
});

router.post('/:id/register', auth, async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await Event.findById(eventId);
    if (!event) return respond.notFound(res, 'Event not found');

    try {
      const reg = await Registration.create({
        userId: req.user._id,
        eventId: eventId
      });
      return respond.created(res, reg);
    } catch (err) {
      if (err?.code === 11000) {
        return respond.bad(res, 'Already registered for this event');
      }
      throw err;
    }
  } catch (e) {
    return respond.error(res, e.message);
  }
});

router.get('/:id/registrations', auth, requireRole('admin'), async (req, res) => {
  try {
    const eventId = req.params.id;
    const event = await Event.findById(eventId);
    if (!event) return respond.notFound(res, 'Event not found');

    const regs = await Registration.find({ eventId })
      .sort({ createdAt: -1 })
      .populate('userId', 'name email role')
      .populate('eventId', 'title date');

    return respond.ok(res, regs);
  } catch (e) {
    return respond.error(res, e.message);
  }
});

module.exports = router;