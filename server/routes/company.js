const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const { Internship } = require('../models/Internship');
const { Application } = require('../models/Application');
const { Message } = require('../models/Message');
const { User } = require('../models/User');

const router = express.Router();

// Create internship
router.post('/internships', auth, authorize('company'), async (req, res) => {
  try {
    const {
      title,
      description,
      domain,
      skills,
      requirements,
      stipend,
      duration,
      hoursPerWeek,
      mode,
      location,
      vacancy,
      selectionMethod,
      quiz,
      applicationDeadline,
      startDate,
      endDate
    } = req.body;

    const internship = new Internship({
      company: req.user.userId,
      title,
      description,
      domain,
      skills,
      requirements,
      stipend,
      duration,
      hoursPerWeek,
      mode,
      location,
      vacancy,
      selectionMethod,
      quiz,
      applicationDeadline,
      startDate,
      endDate
    });

    await internship.save();

    res.status(201).json({
      message: 'Internship created successfully',
      internship: {
        id: internship._id,
        title: internship.title,
        domain: internship.domain
      }
    });
  } catch (error) {
    console.error('Create internship error:', error);
    res.status(500).json({ message: 'Error creating internship' });
  }
});

// Get company's internships
router.get('/internships', auth, authorize('company'), async (req, res) => {
  try {
    const internships = await Internship.find({ company: req.user.userId })
      .sort({ createdAt: -1 });

    res.json({ internships });
  } catch (error) {
    console.error('Get internships error:', error);
    res.status(500).json({ message: 'Error fetching internships' });
  }
});

// Get internship applications
router.get('/internships/:id/applications', auth, authorize('company'), async (req, res) => {
  try {
    const { id } = req.params;
    
    // Verify internship belongs to company
    const internship = await Internship.findById(id);
    if (!internship || internship.company.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const applications = await Application.find({ internship: id })
      .populate('student', 'name apaarId college course skills')
      .sort({ createdAt: -1 });

    res.json({ applications });
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ message: 'Error fetching applications' });
  }
});

// Get quiz-passed candidates (for AI scoring)
router.get('/internships/:id/quiz-passed', auth, authorize('company'), async (req, res) => {
  try {
    const { id } = req.params;
    
    // Verify internship belongs to company
    const internship = await Internship.findById(id);
    if (!internship || internship.company.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    const applications = await Application.find({
      internship: id,
      'quiz.passed': true
    })
    .populate('student', 'name apaarId college course skills projects resume')
    .sort({ 'quiz.score': -1 });

    res.json({ applications });
  } catch (error) {
    console.error('Get quiz-passed candidates error:', error);
    res.status(500).json({ message: 'Error fetching candidates' });
  }
});

// Update application status
router.put('/applications/:id/status', auth, authorize('company'), async (req, res) => {
  try {
    const { id } = req.params;
    const { status } = req.body;

    const application = await Application.findById(id)
      .populate('internship');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Verify internship belongs to company
    if (application.internship.company.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    application.status = status;
    await application.save();

    res.json({
      message: 'Application status updated successfully',
      status: application.status
    });
  } catch (error) {
    console.error('Update status error:', error);
    res.status(500).json({ message: 'Error updating status' });
  }
});

// Send offer letter
router.post('/applications/:id/offer', auth, authorize('company'), async (req, res) => {
  try {
    const { id } = req.params;
    const { offerLetter } = req.body;

    const application = await Application.findById(id)
      .populate('internship')
      .populate('student', 'name email');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Verify internship belongs to company
    if (application.internship.company.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    application.offer = {
      letter: offerLetter,
      sentAt: new Date()
    };
    application.status = 'offer';

    await application.save();

    res.json({
      message: 'Offer letter sent successfully',
      applicationId: application._id
    });
  } catch (error) {
    console.error('Send offer error:', error);
    res.status(500).json({ message: 'Error sending offer' });
  }
});

// Schedule interview
router.post('/applications/:id/interview', auth, authorize('company'), async (req, res) => {
  try {
    const { id } = req.params;
    const { scheduledAt, meetingLink } = req.body;

    const application = await Application.findById(id)
      .populate('internship');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Verify internship belongs to company
    if (application.internship.company.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    application.interview = {
      scheduledAt: new Date(scheduledAt),
      meetingLink
    };

    await application.save();

    res.json({
      message: 'Interview scheduled successfully',
      interview: application.interview
    });
  } catch (error) {
    console.error('Schedule interview error:', error);
    res.status(500).json({ message: 'Error scheduling interview' });
  }
});

// Upload certificate and credits
router.post('/applications/:id/certificate', auth, authorize('company'), async (req, res) => {
  try {
    const { id } = req.params;
    const { certificateFile, credits } = req.body;

    const application = await Application.findById(id)
      .populate('internship');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Verify internship belongs to company
    if (application.internship.company.toString() !== req.user.userId) {
      return res.status(403).json({ message: 'Access denied' });
    }

    application.certificate = {
      issued: true,
      certificateFile,
      issuedAt: new Date(),
      credits
    };

    await application.save();

    res.json({
      message: 'Certificate uploaded successfully',
      certificate: application.certificate
    });
  } catch (error) {
    console.error('Upload certificate error:', error);
    res.status(500).json({ message: 'Error uploading certificate' });
  }
});

// Get company profile
router.get('/profile', auth, authorize('company'), async (req, res) => {
  try {
    const company = await User.findById(req.user.userId);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    res.json({
      company: {
        id: company._id,
        companyName: company.companyName,
        businessEmail: company.businessEmail,
        industry: company.industry,
        companySize: company.companySize,
        website: company.website,
        description: company.description,
        isApproved: company.isApproved
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Error fetching profile' });
  }
});

// Update company profile
router.put('/profile', auth, authorize('company'), async (req, res) => {
  try {
    const { companyName, industry, companySize, website, description } = req.body;
    
    const company = await User.findById(req.user.userId);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    if (companyName) company.companyName = companyName;
    if (industry) company.industry = industry;
    if (companySize) company.companySize = companySize;
    if (website) company.website = website;
    if (description) company.description = description;

    await company.save();

    res.json({
      message: 'Profile updated successfully',
      company: {
        id: company._id,
        companyName: company.companyName,
        industry: company.industry,
        companySize: company.companySize,
        website: company.website,
        description: company.description
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Error updating profile' });
  }
});

// Get messages
router.get('/messages', auth, authorize('company'), async (req, res) => {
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
router.post('/messages', auth, authorize('company'), async (req, res) => {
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
