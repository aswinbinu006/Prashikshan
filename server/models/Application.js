const mongoose = require('mongoose');

const applicationSchema = new mongoose.Schema({
  student: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'User',
    required: true
  },
  internship: {
    type: mongoose.Schema.Types.ObjectId,
    ref: 'Internship',
    required: true
  },
  status: {
    type: String,
    enum: ['applied', 'waitlist', 'quiz', 'shortlisted', 'offer', 'active', 'completed', 'rejected'],
    default: 'applied'
  },
  applicationForm: {
    resume: {
      type: String, // File path or URL
      required: true
    },
    projectLink: {
      type: String,
      trim: true
    },
    repoLink: {
      type: String,
      trim: true
    },
    coverLetter: {
      type: String,
      trim: true
    }
  },
  quiz: {
    score: {
      type: Number,
      default: null
    },
    answers: [{
      questionId: mongoose.Schema.Types.ObjectId,
      selectedAnswer: Number,
      isCorrect: Boolean,
      points: Number
    }],
    completedAt: {
      type: Date,
      default: null
    },
    passed: {
      type: Boolean,
      default: null
    }
  },
  aiScore: {
    score: {
      type: Number,
      default: null
    },
    breakdown: {
      matchedSkills: [String],
      missingSkills: [String],
      experienceMatch: Number,
      projectMatch: Number,
      explanation: String
    },
    generatedAt: {
      type: Date,
      default: null
    }
  },
  interview: {
    scheduledAt: {
      type: Date,
      default: null
    },
    meetingLink: {
      type: String,
      default: null
    },
    feedback: {
      type: String,
      default: null
    },
    rating: {
      type: Number,
      min: 1,
      max: 5,
      default: null
    }
  },
  offer: {
    letter: {
      type: String, // File path or URL
      default: null
    },
    sentAt: {
      type: Date,
      default: null
    },
    acceptedAt: {
      type: Date,
      default: null
    },
    rejectedAt: {
      type: Date,
      default: null
    }
  },
  progress: {
    hoursCompleted: {
      type: Number,
      default: 0
    },
    totalHours: {
      type: Number,
      required: true
    },
    completionPercentage: {
      type: Number,
      default: 0
    },
    milestones: [{
      title: String,
      description: String,
      completed: Boolean,
      completedAt: Date
    }]
  },
  certificate: {
    issued: {
      type: Boolean,
      default: false
    },
    certificateFile: {
      type: String, // File path or URL
      default: null
    },
    issuedAt: {
      type: Date,
      default: null
    },
    approvedByFaculty: {
      type: Boolean,
      default: false
    },
    facultyApprovedAt: {
      type: Date,
      default: null
    },
    credits: {
      type: Number,
      default: null
    }
  },
  fraudReport: {
    reported: {
      type: Boolean,
      default: false
    },
    reason: {
      type: String,
      enum: ['payment_request', 'fake_company', 'harassment', 'other'],
      default: null
    },
    description: {
      type: String,
      default: null
    },
    reportedAt: {
      type: Date,
      default: null
    },
    resolved: {
      type: Boolean,
      default: false
    },
    resolvedAt: {
      type: Date,
      default: null
    }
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

// Ensure one application per student per internship
applicationSchema.index({ student: 1, internship: 1 }, { unique: true });

applicationSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  
  // Calculate completion percentage
  if (this.progress.totalHours > 0) {
    this.progress.completionPercentage = Math.round(
      (this.progress.hoursCompleted / this.progress.totalHours) * 100
    );
  }
  
  next();
});

const Application = mongoose.model('Application', applicationSchema);
module.exports = { Application };
