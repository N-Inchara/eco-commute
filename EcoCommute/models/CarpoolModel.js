const mongoose = require('mongoose');

const CarpoolSchema = new mongoose.Schema({
  vendorId: { type: String, required: true },
  empId: { type: String, required: true },
  carName: { type: String, required: true },
  pickupLocation: { type: String, required: true },
  seats: { type: Number, required: true },
  joinedEmployees: [{ type: String }]
});

module.exports = mongoose.model('Carpool', CarpoolSchema);
