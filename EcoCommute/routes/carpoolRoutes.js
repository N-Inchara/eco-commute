const express = require('express');
const router = express.Router();
const Carpool = require('../models/CarpoolModel');

// Create carpool (vendor)
router.post('/createCarpool', async (req, res) => {
  const { vendorId, empId, carName, pickupLocation, seats } = req.body;
  try {
    const newCarpool = new Carpool({
      vendorId,
      empId,
      carName,
      pickupLocation,
      seats,
      joinedEmployees: []
    });
    await newCarpool.save();
    res.json({ message: 'Carpool created successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Get all carpools
router.get('/carpools', async (req, res) => {
  try {
    const carpools = await Carpool.find({});
    res.json(carpools);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Join carpool
router.post('/joinCarpool', async (req, res) => {
  const { carpoolId, empId } = req.body;
  try {
    const carpool = await Carpool.findById(carpoolId);
    if (!carpool) return res.status(404).json({ error: 'Carpool not found' });
    
    if (carpool.joinedEmployees.includes(empId)) {
      return res.status(400).json({ error: 'Already joined this carpool' });
    }
    
    if (carpool.joinedEmployees.length >= carpool.seats) {
      return res.status(400).json({ error: 'Carpool is full' });
    }
    
    carpool.joinedEmployees.push(empId);
    await carpool.save();
    res.json({ message: 'Joined carpool successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// Leave carpool
router.post('/leaveCarpool', async (req, res) => {
  const { carpoolId, empId } = req.body;
  try {
    const carpool = await Carpool.findById(carpoolId);
    if (!carpool) return res.status(404).json({ error: 'Carpool not found' });
    
    carpool.joinedEmployees = carpool.joinedEmployees.filter(id => id !== empId);
    await carpool.save();
    res.json({ message: 'Left carpool successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
