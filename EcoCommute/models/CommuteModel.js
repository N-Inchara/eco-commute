const mongoose = require('mongoose');

const CommuteSchema = new mongoose.Schema({
  empId: { type: String, required: true },
  mode: { type: String, required: true },
  distance: { type: Number, required: true },
  co2Saved: { type: Number, required: true },
  points: { type: Number, required: true },
  date: { type: Date, default: Date.now }
});

module.exports = mongoose.model('Commute', CommuteSchema);
