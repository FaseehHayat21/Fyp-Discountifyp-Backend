const mongoose = require('mongoose');

const eateriesSchema = new mongoose.Schema({
  cuisineType: {
    type: String,
    required: [true, 'Cuisine type is required'],
    trim: true,
  },
  location: {
    type: String,
    required: [true, 'Location is required'],
    enum: ['Islamabad', 'Multan', 'Kamra'],
  },
  menuSpecialties: {
    type: String,
    trim: true,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  }
});

module.exports = mongoose.model('Eateries', eateriesSchema);
