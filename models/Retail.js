const mongoose = require('mongoose');

const retailSchema = new mongoose.Schema({
  retailCategory: {
    type: String,
    required: true,
    enum: ['Grocery', 'Electronics', 'Home Appliances', 'Books & Stationery', 'Other']
  },
  location: {
    type: String,
    required: true,
    enum: ['Islamabad', 'Multan', 'Kamra']
  },
  shopName: {
    type: String,
    required: true,
    trim: true
  },
  productRange: {
    type: String,
    required: true,
    trim: true
  },
  deliveryService: {
    type: Boolean,
    default: false
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('Retail', retailSchema);
