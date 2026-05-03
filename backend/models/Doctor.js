const mongoose = require('mongoose');

const DoctorSchema = new mongoose.Schema({
  name: { type: String, required: true },
  username: { type: String, required: true, unique: true },
  password: { type: String, required: true },
  specialty: { type: String, default: 'General Physician' }
});

module.exports = mongoose.model('Doctor', DoctorSchema);
