const mongoose = require('mongoose');

const sosCardSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  category: {
    type: String,
    required: true,
    enum: ['incident', 'prévention', 'contact', 'procédure']
  },
  description: {
    type: String,
    required: true
  },
  steps: [{
    title: String,
    description: String,
    order: Number
  }],
  contacts: [{
    name: String,
    phone: String,
    email: String,
    role: String
  }],
  priority: {
    type: String,
    enum: ['basse', 'moyenne', 'haute', 'critique'],
    default: 'moyenne'
  },
  icon: {
    type: String
  },
  order: {
    type: Number,
    default: 0
  },
  createdAt: {
    type: Date,
    default: Date.now
  }
});

module.exports = mongoose.model('SOSCard', sosCardSchema);
