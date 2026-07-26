const mongoose = require('mongoose');

const foodItemSchema = new mongoose.Schema({
  userId: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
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
