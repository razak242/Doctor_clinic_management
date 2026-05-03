const express = require('express');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const Doctor = require('../models/Doctor');

const router = express.Router();

// @route   POST /api/auth/login
// @desc    Authenticate user & get token
router.post('/login', async (req, res) => {
  const { username, password } = req.body;
  try {
    let doctor = await Doctor.findOne({ username });
    if (!doctor) {
      // If no doctor exists (first run), create default
      if (username === 'doctor@gmail.com' && password === '123456') {
        const salt = await bcrypt.genSalt(10);
        const hashedPassword = await bcrypt.hash(password, salt);
        doctor = new Doctor({
          name: 'Dr. Ayesha Khan',
          username,
          password: hashedPassword,
          specialty: 'General Physician'
        });
        await doctor.save();
      } else {
        return res.status(400).json({ message: 'Invalid Credentials' });
      }
    } else {
      const isMatch = await bcrypt.compare(password, doctor.password);
      if (!isMatch) {
        return res.status(400).json({ message: 'Invalid Credentials' });
      }
    }

    const payload = { doctor: { id: doctor.id } };
    jwt.sign(payload, process.env.JWT_SECRET, { expiresIn: '5h' }, (err, token) => {
      if (err) throw err;
      res.json({ token, doctor: { id: doctor.id, name: doctor.name, username: doctor.username, specialty: doctor.specialty } });
    });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

// @route   PUT /api/auth/update
// @desc    Update doctor profile
router.put('/update', async (req, res) => {
  const { id, name, username, password } = req.body;
  try {
    let doctor = await Doctor.findById(id);
    if (!doctor) return res.status(404).json({ message: 'Doctor not found' });

    if (name) doctor.name = name;
    if (username) doctor.username = username;
    if (password) {
      const salt = await bcrypt.genSalt(10);
      doctor.password = await bcrypt.hash(password, salt);
    }

    await doctor.save();
    res.json({ id: doctor.id, name: doctor.name, username: doctor.username, specialty: doctor.specialty });
  } catch (err) {
    console.error(err.message);
    res.status(500).send('Server error');
  }
});

module.exports = router;
