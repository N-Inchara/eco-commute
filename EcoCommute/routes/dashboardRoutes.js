const express = require('express');
const router = express.Router();
const User = require('../models/UserModel');
const Commute = require('../models/CommuteModel');
const Carpool = require('../models/CarpoolModel');

// 1. Get detailed employees list for the table
router.get('/employees', async (req, res) => {
  try {
    const users = await User.find({}, '-password');
    
    const detailedUsers = await Promise.all(users.map(async (user) => {
      const commutes = await Commute.find({ empId: user.empId });
      
      const totalPoints = commutes.reduce((sum, c) => sum + c.points, 0);
      const totalCO2 = commutes.reduce((sum, c) => sum + c.co2Saved, 0);
      const totalDistance = commutes.reduce((sum, c) => sum + c.distance, 0);
      
      return {
        name: user.name,
        empId: user.empId,
        department: user.department,
        transportMode: user.transportMode || 'N/A',
        totalPoints,
        co2Saved: totalCO2.toFixed(2),
        distanceTravelled: totalDistance.toFixed(2)
      };
    }));
    
    res.json(detailedUsers);
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 2. Leaderboard with badges
router.get('/leaderboard', async (req, res) => {
  try {
    const users = await User.find({}, '-password');
    const leaderboard = await Promise.all(users.map(async (user) => {
      const commutes = await Commute.find({ empId: user.empId });
      const totalPoints = commutes.reduce((sum, c) => sum + c.points, 0);
      
      let badge = 'Participant';
      if (totalPoints >= 1000) badge = 'Green Champion 🏆';
      else if (totalPoints >= 500) badge = 'Sustainability Hero 🦸';
      else if (totalPoints >= 200) badge = 'Eco Warrior 🌿';

      return { empId: user.empId, name: user.name, points: totalPoints, badge };
    }));
    
    leaderboard.sort((a, b) => b.points - a.points);
    res.json(leaderboard.filter(u => u.points > 0)); 
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 3. Overall top-level stats
router.get('/stats', async (req, res) => {
  try {
    const commutes = await Commute.find({});
    const totalEmployees = await User.countDocuments();
    const activeCarpools = await Carpool.countDocuments();
    
    let totalCO2 = 0;
    let totalDistance = 0;
    let totalPoints = 0;
    
    commutes.forEach(c => {
      totalCO2 += c.co2Saved;
      totalDistance += c.distance;
      totalPoints += c.points;
    });
    
    const treesEquivalent = (totalCO2 / 21).toFixed(2);
    const fuelSaved = (totalDistance * 0.08).toFixed(2);
    
    res.json({
      totalEmployees,
      totalCO2: totalCO2.toFixed(2),
      totalPoints,
      totalCarpools: activeCarpools,
      fuelSaved,
      totalTrips: commutes.length,
      treesEquivalent
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 4. Analytics Data for Charts
router.get('/analytics', async (req, res) => {
  try {
    const commutes = await Commute.find({});
    
    // Transport Mode Usage
    const modeCounts = { 'Cycle': 0, 'Carpool': 0, 'Bus': 0, 'Work From Home': 0 };
    commutes.forEach(c => {
      if (modeCounts[c.mode] !== undefined) modeCounts[c.mode]++;
    });
    
    // Commute Trends (just aggregating distance per mode for now)
    const modeDistances = { 'Cycle': 0, 'Carpool': 0, 'Bus': 0, 'Work From Home': 0 };
    commutes.forEach(c => {
      if (modeDistances[c.mode] !== undefined) modeDistances[c.mode] += c.distance;
    });

    res.json({
      modes: Object.keys(modeCounts),
      counts: Object.values(modeCounts),
      distances: Object.values(modeDistances)
    });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

// 5. Manager Carpool Management
router.delete('/carpool/:id', async (req, res) => {
  try {
    await Carpool.findByIdAndDelete(req.params.id);
    res.json({ message: 'Carpool removed successfully' });
  } catch (err) {
    res.status(500).json({ error: 'Server error' });
  }
});

module.exports = router;
