const mongoose = require('mongoose');

const AppointmentSchema = new mongoose.Schema({
  patientId: { type: mongoose.Schema.Types.ObjectId, ref: 'Patient', default: null },
  patient: { type: String, required: true },
  problem: String,
  status: { type: String, default: 'Not Completed' },
  phone: String,
  date: { type: String, required: true }
});

module.exports = mongoose.model('Appointment', AppointmentSchema);
