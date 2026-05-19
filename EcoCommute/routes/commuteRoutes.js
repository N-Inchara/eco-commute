const express = require('express');
const router = express.Router();
const Commute = require('../models/CommuteModel');

// Calculate Green Points, CO2 saved, Fuel Saved
const calculateMetrics = (mode, distance) => {
  let points = 0;
  let co2Saved = 0; // kg CO2
  let fuelSaved = 0; // Liters
  
  if (mode === 'Cycle') {
    points = distance * 10;
    co2Saved = distance * 0.21;
    fuelSaved = distance * 0.08;
  } else if (mode === 'Carpool') {
    points = distance * 7;
    co2Saved = distance * 0.15;
    fuelSaved = distance * 0.05;
  } else if (mode === 'Bus') {
    points = distance * 5;
    co2Saved = distance * 0.1;
    fuelSaved = distance * 0.03;
  } else if (mode === 'Work From Home') {
    points = 50; // flat points
    co2Saved = 5;
    fuelSaved = 2;
  }
  
  return { points, co2Saved, fuelSaved };
};

// Add daily commute
router.post('/commute', async (req, res) => {
  const { empId, mode, distance } = req.body;
  
  const { points, co2Saved } = calculateMetrics(mode, parseFloat(distance) || 0);
  
  try {
    const newCommute = new Commute({
      empId,
      mode,
      distance: parseFloat(distance) || 0,
      co2Saved,
      points
    });
    
    await newCommute.save();
    res.json({ message: 'Commute recorded', points, co2Saved });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get commute history
router.get('/history/:empId', async (req, res) => {
  try {
    const history = await Commute.find({ empId: req.params.empId }).sort({ date: -1 });
    res.json(history);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get points summary
router.get('/points/:empId', async (req, res) => {
  try {
    const history = await Commute.find({ empId: req.params.empId });
    const totalPoints = history.reduce((acc, curr) => acc + curr.points, 0);
    const today = new Date().setHours(0,0,0,0);
    const dailyPoints = history
      .filter(c => new Date(c.date).setHours(0,0,0,0) === today)
      .reduce((acc, curr) => acc + curr.points, 0);
      
    res.json({ totalPoints, dailyPoints });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
