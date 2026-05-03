const express = require('express');
const Appointment = require('../models/Appointment');

const router = express.Router();

// Get today's appointments
router.get('/today', async (req, res) => {
  const today = new Date().toDateString();
  try {
    const appointments = await Appointment.find({ date: today }).sort({ _id: -1 });
    res.json(appointments);
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

// Create appointment
router.post('/', async (req, res) => {
  const appointment = new Appointment({
    ...req.body,
    date: new Date().toDateString()
  });
  try {
    const newAppt = await appointment.save();
    res.status(201).json(newAppt);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Update status
router.put('/:id/status', async (req, res) => {
  try {
    const appointment = await Appointment.findByIdAndUpdate(
      req.params.id, 
      { status: req.body.status }, 
      { new: true }
    );
    res.json(appointment);
  } catch (err) {
    res.status(400).json({ message: err.message });
  }
});

// Delete appointment
router.delete('/:id', async (req, res) => {
  try {
    await Appointment.findByIdAndDelete(req.params.id);
    res.json({ message: 'Appointment deleted' });
  } catch (err) {
    res.status(500).json({ message: err.message });
  }
});

module.exports = router;
