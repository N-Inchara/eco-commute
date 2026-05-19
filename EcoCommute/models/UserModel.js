const mongoose = require('mongoose');

const UserSchema = new mongoose.Schema({
  name: { type: String, required: true },
  email: { type: String, required: true },
  empId: { type: String, required: true, unique: true },
  department: { type: String, required: true },
  password: { type: String }, // Created on registration
  area: { type: String },
  shift: { type: String },
  transportMode: { type: String }
});

module.exports = mongoose.model('User', UserSchema);
