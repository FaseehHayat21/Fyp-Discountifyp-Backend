const mongoose = require('mongoose');

const healthcareSchema = new mongoose.Schema({
  serviceType: {
    type: String,
    required: true,
    trim: true
  },
  location: {
    type: String,
    required: true,
    enum: ['Islamabad', 'Multan', 'Kamra']
  },
  consultationHours: {
    type: String,
    required: true,
    trim: true
  },
  licenseNumber: {
    type: String,
    required: true,
    unique: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Healthcare', healthcareSchema);
