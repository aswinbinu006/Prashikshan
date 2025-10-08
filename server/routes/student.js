const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const { Internship } = require('../models/Internship');
const { Application } = require('../models/Application');
const { Message } = require('../models/Message');
const { User } = require('../models/User');

const router = express.Router();

// Get all internships with filters
router.get('/internships', auth, authorize('student'), async (req, res) => {
  try {
    const { domain, minStipend, maxStipend, mode, hours } = req.query;
    
    let filter = { isActive: true };
    
    if (domain) filter.domain = new RegExp(domain, 'i');
    if (minStipend) filter['stipend.amount'] = { $gte: parseInt(minStipend) };
    if (maxStipend) filter['stipend.amount'] = { ...filter['stipend.amount'], $lte: parseInt(maxStipend) };
    if (mode) filter.mode = mode;
    if (hours) filter.hoursPerWeek = { $lte: parseInt(hours) };
    
    const internships = await Internship.find(filter)
      .populate('company', 'companyName industry')
      .sort({ createdAt: -1 });
    
    res.json({ internships });
  } catch (error) {
    console.error('Get internships error:', error);
    res.status(500).json({ message: 'Error fetching internships' });
  }
});

// Get internship details
router.get('/internships/:id', auth, authorize('student'), async (req, res) => {
  try {
    const internship = await Internship.findById(req.params.id)
      .populate('company', 'companyName industry website description');
    
    if (!internship) {
      return res.status(404).json({ message: 'Internship not found' });
    }
    
    res.json({ internship });
  } catch (error) {
    console.error('Get internship error:', error);
    res.status(500).json({ message: 'Error fetching internship' });
  }
});

// Apply for internship
router.post('/apply/:internshipId', auth, authorize('student'), async (req, res) => {
  try {
    const { internshipId } = req.params;
    const { resume, projectLink, repoLink, coverLetter } = req.body;
    const studentId = req.user.userId;
    
    // Check if internship exists and is active
    const internship = await Internship.findById(internshipId);
    if (!internship || !internship.isActive) {
      return res.status(404).json({ message: 'Internship not found or inactive' });
    }
    
    // Check if application deadline has passed
    if (new Date() > internship.applicationDeadline) {
      return res.status(400).json({ message: 'Application deadline has passed' });
    }
    
    // Check if student has already applied
    const existingApplication = await Application.findOne({
      student: studentId,
      internship: internshipId
    });
    
    if (existingApplication) {
      return res.status(400).json({ message: 'You have already applied for this internship' });
    }
    
    // Create application
    const application = new Application({
      student: studentId,
      internship: internshipId,
      applicationForm: {
        resume,
        projectLink,
        repoLink,
        coverLetter
      },
      progress: {
        totalHours: internship.duration * internship.hoursPerWeek
      }
    });
    
    await application.save();
    
    res.status(201).json({
      message: 'Application submitted successfully',
      application: {
        id: application._id,
        status: application.status,
        internship: internship.title
      }
    });
  } catch (error) {
    console.error('Apply error:', error);
    res.status(500).json({ message: 'Error submitting application' });
  }
});

// Get student's applications
router.get('/applications', auth, authorize('student'), async (req, res) => {
  try {
    const applications = await Application.find({ student: req.user.userId })
      .populate('internship', 'title company domain stipend mode location')
      .populate({
        path: 'internship',
        populate: {
          path: 'company',
          select: 'companyName industry'
        }
      })
      .sort({ createdAt: -1 });
    
    res.json({ applications });
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ message: 'Error fetching applications' });
  }
});

// Get application details
router.get('/applications/:id', auth, authorize('student'), async (req, res) => {
  try {
    const application = await Application.findById(req.params.id)
      .populate('internship', 'title company domain stipend mode location selectionMethod quiz')
      .populate({
        path: 'internship',
        populate: {
          path: 'company',
          select: 'companyName industry'
        }
      });
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    
    // Check if student owns this application
    if (application.student.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    res.json({ application });
  } catch (error) {
    console.error('Get application error:', error);
    res.status(500).json({ message: 'Error fetching application' });
  }
});

// Submit quiz answers
router.post('/quiz/:applicationId', auth, authorize('student'), async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { answers } = req.body;
    
    const application = await Application.findById(applicationId)
      .populate('internship');
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    
    // Check if student owns this application
    if (application.student.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    // Check if quiz is available
    if (!application.internship.quiz || application.internship.quiz.questions.length === 0) {
      return res.status(400).json({ message: 'Quiz not available for this internship' });
    }
    
    // Calculate score
    let totalScore = 0;
    let maxScore = 0;
    const quizAnswers = [];
    
    application.internship.quiz.questions.forEach((question, index) => {
      const userAnswer = answers[index] || -1;
      const isCorrect = userAnswer === question.correctAnswer;
      const points = isCorrect ? question.points : 0;
      
      totalScore += points;
      maxScore += question.points;
      
      quizAnswers.push({
        questionId: question._id,
        selectedAnswer: userAnswer,
        isCorrect,
        points
      });
    });
    
    const percentage = maxScore > 0 ? (totalScore / maxScore) * 100 : 0;
    const passed = percentage >= application.internship.quiz.passingScore;
    
    // Update application
    application.quiz = {
      score: percentage,
      answers: quizAnswers,
      completedAt: new Date(),
      passed
    };
    
    application.status = passed ? 'shortlisted' : 'rejected';
    await application.save();
    
    res.json({
      message: 'Quiz submitted successfully',
      score: percentage,
      passed,
      status: application.status
    });
  } catch (error) {
    console.error('Quiz submission error:', error);
    res.status(500).json({ message: 'Error submitting quiz' });
  }
});

// Update student profile
router.put('/profile', auth, authorize('student'), async (req, res) => {
  try {
    const { skills, projects, resume } = req.body;
    
    const student = await User.findById(req.user.userId);
    if (!student) {
      return res.status(404).json({ message: 'Student not found' });
    }
    
    if (skills) student.skills = skills;
    if (projects) student.projects = projects;
    if (resume) student.resume = resume;
    
    await student.save();
    
    res.json({
      message: 'Profile updated successfully',
      student: {
        id: student._id,
        name: student.name,
        skills: student.skills,
        projects: student.projects
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Error updating profile' });
  }
});

// Report fraud
router.post('/report-fraud/:applicationId', auth, authorize('student'), async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { reason, description } = req.body;
    
    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    
    // Check if student owns this application
    if (application.student.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    application.fraudReport = {
      reported: true,
      reason,
      description,
      reportedAt: new Date()
    };
    
    await application.save();
    
    res.json({
      message: 'Fraud report submitted successfully. Admin will review within 24 hours.'
    });
  } catch (error) {
    console.error('Report fraud error:', error);
    res.status(500).json({ message: 'Error reporting fraud' });
  }
});

// Get messages
router.get('/messages', auth, authorize('student'), async (req, res) => {
  try {
    const messages = await Message.find({
      $or: [
        { sender: req.user.userId },
        { receiver: req.user.userId }
      ]
    })
    .populate('sender', 'name role')
    .populate('receiver', 'name role')
    .sort({ createdAt: -1 });
    
    res.json({ messages });
  } catch (error) {
    console.error('Get messages error:', error);
    res.status(500).json({ message: 'Error fetching messages' });
  }
});

// Send message
router.post('/messages', auth, authorize('student'), async (req, res) => {
  try {
    const { receiverId, content, type = 'text', fileUrl } = req.body;
    
    const message = new Message({
      sender: req.user.userId,
      receiver: receiverId,
      content,
      type,
      fileUrl
    });
    
    await message.save();
    
    res.status(201).json({
      message: 'Message sent successfully',
      messageId: message._id
    });
  } catch (error) {
    console.error('Send message error:', error);
    res.status(500).json({ message: 'Error sending message' });
  }
});

module.exports = router;
