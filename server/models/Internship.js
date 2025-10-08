const mongoose = require('mongoose');

const internshipSchema = new mongoose.Schema({
  company: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  title: {
    type: String,
    required: true,
    trim: true
  },
  description: {
    type: String,
    required: true
  },
  domain: {
    type: String,
    required: true,
    trim: true
  },
  skills: [{
    type: String,
    trim: true
  }],
  requirements: {
    type: String,
    required: true
  },
  stipend: {
    amount: {
      type: Number,
      required: true
    },
    currency: {
      type: String,
      default: 'INR'
    }
  },
  duration: {
    type: Number, // in weeks
    required: true
  },
  hoursPerWeek: {
    type: Number,
    required: true
  },
  mode: {
    type: String,
    enum: ['remote', 'onsite', 'hybrid'],
    required: true
  },
  location: {
    type: String,
    required: true,
    trim: true
  },
  vacancy: {
    total: {
      type: Number,
      required: true
    },
    filled: {
      type: Number,
      default: 0
    }
  },
  selectionMethod: {
    type: String,
    enum: ['quiz', 'quiz_interview'],
    required: true
  },
  quiz: {
    questions: [{
      question: String,
      options: [String],
      correctAnswer: Number,
      points: Number
    }],
    duration: Number, // in minutes
    passingScore: Number // percentage
  },
  isActive: {
    type: Boolean,
    default: true
  },
  applicationDeadline: {
    type: Date,
    required: true
  },
  startDate: {
    type: Date,
    required: true
  },
  endDate: {
    type: Date,
    required: true
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
});

internshipSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

const Internship = mongoose.model('Internship', internshipSchema);
module.exports = { Internship };
