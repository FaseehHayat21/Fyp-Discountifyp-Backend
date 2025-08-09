const mongoose = require('mongoose');

const fashionSchema = new mongoose.Schema({
  fashionCategory: {
    type: String,
    required: true,
    enum: ['Clothing', 'Footwear', 'Accessories', 'Jewelry']
  },
  location: {
    type: String,
    required: true,
    enum: ['Islamabad', 'Multan', 'Kamra']
  },
  brandName: {
    type: String,
    required: true,
    trim: true
  },
  sizeRange: {
    type: String,
    required: true,
    trim: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Fashion', fashionSchema);
