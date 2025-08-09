const mongoose = require('mongoose');

const accommodationSchema = new mongoose.Schema({
  accommodationType: {
    type: String,
    required: true,
    enum: ['Hotel', 'Hostel', 'Guest House', 'Apartment']
  },
  location: {
    type: String,
    required: true,
    enum: ['Islamabad', 'Multan', 'Kamra']
  },
  numberOfRooms: {
    type: Number,
    required: true,
    min: 1
  },
  pricePerNight: {
    type: Number,
    required: true,
    min: 0
  },
  wifi: {
    type: Boolean,
    default: false
  },
  breakfast: {
    type: Boolean,
    default: false
  },
  parking: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Accommodation', accommodationSchema);
