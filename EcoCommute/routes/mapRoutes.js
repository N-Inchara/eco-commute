const express = require('express');
const router = express.Router();

// Fixed office location in Tumkur (latitude, longitude)
const OFFICE_LOCATION = {
  lat: 13.340881,
  lng: 77.100645
};

router.get('/officeLocation', (req, res) => {
  res.json(OFFICE_LOCATION);
});

// Simple calculate distance using Haversine formula
const calculateDistance = (lat1, lon1, lat2, lon2) => {
  const R = 6371; // km
  const dLat = (lat2 - lat1) * Math.PI / 180;
  const dLon = (lon2 - lon1) * Math.PI / 180;
  const a = Math.sin(dLat/2) * Math.sin(dLat/2) +
            Math.cos(lat1 * Math.PI / 180) * Math.cos(lat2 * Math.PI / 180) *
            Math.sin(dLon/2) * Math.sin(dLon/2);
  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1-a));
  return R * c;
};

router.post('/userLocation', (req, res) => {
  const { lat, lng } = req.body;
  const distance = calculateDistance(lat, lng, OFFICE_LOCATION.lat, OFFICE_LOCATION.lng);
  res.json({ distance: distance.toFixed(2) });
});

module.exports = router;
