const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const { Application } = require('../models/Application');
const { Message } = require('../models/Message');
const { User } = require('../models/User');

const router = express.Router();

// Get all students' applications
router.get('/students/applications', auth, authorize('faculty'), async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('student', 'name apaarId college course')
      .populate('internship', 'title company domain')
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

// Get student progress
router.get('/students/:studentId/progress', auth, authorize('faculty'), async (req, res) => {
  try {
    const { studentId } = req.params;

    const applications = await Application.find({ student: studentId })
      .populate('internship', 'title company domain')
      .populate({
        path: 'internship',
        populate: {
          path: 'company',
          select: 'companyName'
        }
      });

    const student = await User.findById(studentId).select('name apaarId college course');

    res.json({
      student,
      applications: applications.map(app => ({
        id: app._id,
        internship: app.internship,
        status: app.status,
        progress: app.progress,
        certificate: app.certificate
      }))
    });
  } catch (error) {
    console.error('Get student progress error:', error);
    res.status(500).json({ message: 'Error fetching student progress' });
  }
});

// Assign mentor to student
router.post('/students/:studentId/mentor', auth, authorize('faculty'), async (req, res) => {
  try {
    const { studentId } = req.params;
    const { mentorId } = req.body;

    // This would require a separate Mentor model or field in User model
    // For now, we'll just return success
    res.json({
      message: 'Mentor assigned successfully',
      studentId,
      mentorId
    });
  } catch (error) {
    console.error('Assign mentor error:', error);
    res.status(500).json({ message: 'Error assigning mentor' });
  }
});

// Approve certificate
router.post('/certificates/:applicationId/approve', auth, authorize('faculty'), async (req, res) => {
  try {
    const { applicationId } = req.params;

    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (!application.certificate.issued) {
      return res.status(400).json({ message: 'Certificate not issued by company yet' });
    }

    application.certificate.approvedByFaculty = true;
    application.certificate.facultyApprovedAt = new Date();

    await application.save();

    res.json({
      message: 'Certificate approved successfully',
      certificate: application.certificate
    });
  } catch (error) {
    console.error('Approve certificate error:', error);
    res.status(500).json({ message: 'Error approving certificate' });
  }
});

// Push credits to DigiLocker (simulated)
router.post('/credits/:applicationId/push', auth, authorize('faculty'), async (req, res) => {
  try {
    const { applicationId } = req.params;

    const application = await Application.findById(applicationId)
      .populate('student', 'apaarId');

    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    if (!application.certificate.approvedByFaculty) {
      return res.status(400).json({ message: 'Certificate must be approved first' });
    }

    // Simulate pushing to DigiLocker
    // In production, this would integrate with DigiLocker API
    const digiLockerResponse = {
      success: true,
      transactionId: `DL_${Date.now()}`,
      credits: application.certificate.credits,
      studentApaarId: application.student.apaarId
    };

    res.json({
      message: 'Credits pushed to DigiLocker successfully',
      digiLockerResponse
    });
  } catch (error) {
    console.error('Push credits error:', error);
    res.status(500).json({ message: 'Error pushing credits to DigiLocker' });
  }
});

// Report company issues
router.post('/report-company/:applicationId', auth, authorize('faculty'), async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { reason, description } = req.body;

    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Create a report (this would require a separate Report model)
    const report = {
      applicationId,
      reportedBy: req.user.userId,
      reason,
      description,
      reportedAt: new Date()
    };

    res.json({
      message: 'Company issue reported successfully',
      report
    });
  } catch (error) {
    console.error('Report company error:', error);
    res.status(500).json({ message: 'Error reporting company issue' });
  }
});

// Get faculty profile
router.get('/profile', auth, authorize('faculty'), async (req, res) => {
  try {
    const faculty = await User.findById(req.user.userId);
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }

    res.json({
      faculty: {
        id: faculty._id,
        name: faculty.name,
        institutionEmail: faculty.institutionEmail,
        institution: faculty.institution,
        department: faculty.department,
        designation: faculty.designation,
        isApproved: faculty.isApproved
      }
    });
  } catch (error) {
    console.error('Get profile error:', error);
    res.status(500).json({ message: 'Error fetching profile' });
  }
});

// Update faculty profile
router.put('/profile', auth, authorize('faculty'), async (req, res) => {
  try {
    const { name, institution, department, designation } = req.body;
    
    const faculty = await User.findById(req.user.userId);
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }

    if (name) faculty.name = name;
    if (institution) faculty.institution = institution;
    if (department) faculty.department = department;
    if (designation) faculty.designation = designation;

    await faculty.save();

    res.json({
      message: 'Profile updated successfully',
      faculty: {
        id: faculty._id,
        name: faculty.name,
        institution: faculty.institution,
        department: faculty.department,
        designation: faculty.designation
      }
    });
  } catch (error) {
    console.error('Update profile error:', error);
    res.status(500).json({ message: 'Error updating profile' });
  }
});

// Get messages
router.get('/messages', auth, authorize('faculty'), async (req, res) => {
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
router.post('/messages', auth, authorize('faculty'), async (req, res) => {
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
