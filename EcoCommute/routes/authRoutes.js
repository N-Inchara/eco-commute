const express = require('express');
const router = express.Router();
const User = require('../models/UserModel');

// Register - Update password for existing user
router.post('/register', async (req, res) => {
  const { empId, email, password } = req.body;
  try {
    const user = await User.findOne({ empId });
    if (!user) {
      return res.status(400).json({ error: 'Employee not authorized' });
    }
    if (user.password) {
      return res.status(400).json({ error: 'Employee already registered' });
    }
    user.email = email;
    user.password = password; // Should hash in prod, but simple for now
    await user.save();
    res.json({ message: 'Registration successful' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Login
router.post('/login', async (req, res) => {
  const { empId, password } = req.body;
  try {
    const user = await User.findOne({ empId });
    if (!user || user.password !== password) {
      return res.status(400).json({ error: 'Invalid credentials' });
    }
    res.json({ message: 'Login successful', empId: user.empId, name: user.name });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Profile details
router.get('/profile/:empId', async (req, res) => {
  try {
    const user = await User.findOne({ empId: req.params.empId });
    if (!user) return res.status(404).json({ error: 'User not found' });
    res.json(user);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
