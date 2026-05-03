const mongoose = require('mongoose');

const ReportSchema = new mongoose.Schema({
  title: String,
  summary: String,
  imageUrl: String,
  date: String
});

const PatientSchema = new mongoose.Schema({
  fullName: { type: String, required: true },
  age: Number,
  gender: String,
  phone: String,
  condition: String,
  status: { type: String, default: 'normal' },
  bloodGroup: String,
  address: String,
  prescription: String,
  lastVisit: String,
  registeredDate: String,
  reports: [ReportSchema]
});

module.exports = mongoose.model('Patient', PatientSchema);
