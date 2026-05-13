const mongoose = require('mongoose');

const quizQuestionSchema = new mongoose.Schema({
  question: {
    type: String,
    required: true
  },
  options: [{
    type: String,
    required: true
  }],
  correctAnswer: {
    type: Number,
    required: true
  },
  explanation: {
    type: String
  }
});

const moduleSchema = new mongoose.Schema({
  title: {
    type: String,
    required: true
  },
  slug: {
    type: String,
    required: true,
    unique: true
  },
  description: {
    type: String,
    required: true
  },
  content: {
    type: String,
    required: true
  },
  icon: {
    type: String
  },
  duration: {
    type: Number,
    default: 15
  },
  difficulty: {
    type: String,
    // J'ai ajouté 'expert' dans la liste ci-dessous 👇
    enum: ['débutant', 'intermédiaire', 'avancé', 'expert'],
    default: 'débutant'
  },
  quiz: [quizQuestionSchema],
  points: {
    type: Number,
    default: 100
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

module.exports = mongoose.model('Module', moduleSchema);