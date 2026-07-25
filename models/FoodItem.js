const mongoose = require('mongoose');

// This mirrors the FoodItem.java model in the Android app:
// name, category, dateAdded, expiryMillis
const foodItemSchema = new mongoose.Schema({
  name: {
    type: String,
    required: true,
    trim: true
  },
  category: {
    type: String,
    default: 'Other'
  },
  dateAdded: {
    type: String,
    required: true
  },
  expiryMillis: {
    type: Number,
    default: 0
  }
});

module.exports = mongoose.model('FoodItem', foodItemSchema);
