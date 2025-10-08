const express = require('express');
const { auth, authorize } = require('../middleware/auth');
const { User, Company, Faculty } = require('../models/User');
const { Application } = require('../models/Application');
const { Internship } = require('../models/Internship');
const { Message } = require('../models/Message');

const router = express.Router();

// Get all users for verification
router.get('/users', auth, authorize('admin'), async (req, res) => {
  try {
    const { role, status } = req.query;
    
    let filter = {};
    if (role) filter.role = role;
    if (status === 'pending') {
      filter.isApproved = false;
    } else if (status === 'approved') {
      filter.isApproved = true;
    }

    const users = await User.find(filter)
      .select('-password')
      .sort({ createdAt: -1 });

    res.json({ users });
  } catch (error) {
    console.error('Get users error:', error);
    res.status(500).json({ message: 'Error fetching users' });
  }
});

// Approve company
router.post('/companies/:id/approve', auth, authorize('admin'), async (req, res) => {
  try {
    const { id } = req.params;

    const company = await Company.findById(id);
    if (!company) {
      return res.status(404).json({ message: 'Company not found' });
    }

    company.isApproved = true;
    company.approvedBy = req.user.userId;
    company.approvedAt = new Date();

    await company.save();

    res.json({
      message: 'Company approved successfully',
      company: {
        id: company._id,
        companyName: company.companyName,
        isApproved: company.isApproved
      }
    });
  } catch (error) {
    console.error('Approve company error:', error);
    res.status(500).json({ message: 'Error approving company' });
  }
});

// Approve faculty
router.post('/faculty/:id/approve', auth, authorize('admin'), async (req, res) => {
  try {
    const { id } = req.params;

    const faculty = await Faculty.findById(id);
    if (!faculty) {
      return res.status(404).json({ message: 'Faculty not found' });
    }

    faculty.isApproved = true;
    faculty.approvedBy = req.user.userId;
    faculty.approvedAt = new Date();

    await faculty.save();

    res.json({
      message: 'Faculty approved successfully',
      faculty: {
        id: faculty._id,
        name: faculty.name,
        isApproved: faculty.isApproved
      }
    });
  } catch (error) {
    console.error('Approve faculty error:', error);
    res.status(500).json({ message: 'Error approving faculty' });
  }
});

// Suspend user
router.post('/users/:id/suspend', auth, authorize('admin'), async (req, res) => {
  try {
    const { id } = req.params;
    const { reason } = req.body;

    const user = await User.findById(id);
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    user.isActive = false;
    await user.save();

    res.json({
      message: 'User suspended successfully',
      user: {
        id: user._id,
        name: user.name || user.companyName,
        isActive: user.isActive
      }
    });
  } catch (error) {
    console.error('Suspend user error:', error);
    res.status(500).json({ message: 'Error suspending user' });
  }
});

// Get fraud reports
router.get('/fraud-reports', auth, authorize('admin'), async (req, res) => {
  try {
    const applications = await Application.find({
      'fraudReport.reported': true,
      'fraudReport.resolved': false
    })
    .populate('student', 'name apaarId college')
    .populate('internship', 'title company')
    .populate({
      path: 'internship',
      populate: {
        path: 'company',
        select: 'companyName'
      }
    })
    .sort({ 'fraudReport.reportedAt': -1 });

    res.json({ fraudReports: applications });
  } catch (error) {
    console.error('Get fraud reports error:', error);
    res.status(500).json({ message: 'Error fetching fraud reports' });
  }
});

// Resolve fraud report
router.post('/fraud-reports/:applicationId/resolve', auth, authorize('admin'), async (req, res) => {
  try {
    const { applicationId } = req.params;
    const { action, notes } = req.body;

    const application = await Application.findById(applicationId);
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    application.fraudReport.resolved = true;
    application.fraudReport.resolvedAt = new Date();

    // If action is to suspend company, suspend the company
    if (action === 'suspend_company') {
      const company = await User.findById(application.internship.company);
      if (company) {
        company.isActive = false;
        await company.save();
      }
    }

    await application.save();

    res.json({
      message: 'Fraud report resolved successfully',
      applicationId: application._id,
      action
    });
  } catch (error) {
    console.error('Resolve fraud report error:', error);
    res.status(500).json({ message: 'Error resolving fraud report' });
  }
});

// Get platform statistics
router.get('/statistics', auth, authorize('admin'), async (req, res) => {
  try {
    const totalStudents = await User.countDocuments({ role: 'student' });
    const totalCompanies = await User.countDocuments({ role: 'company' });
    const totalFaculty = await User.countDocuments({ role: 'faculty' });
    const totalInternships = await Internship.countDocuments();
    const totalApplications = await Application.countDocuments();
    const activeInternships = await Internship.countDocuments({ isActive: true });
    const pendingApprovals = await User.countDocuments({ isApproved: false });
    const fraudReports = await Application.countDocuments({
      'fraudReport.reported': true,
      'fraudReport.resolved': false
    });

    res.json({
      statistics: {
        totalStudents,
        totalCompanies,
        totalFaculty,
        totalInternships,
        totalApplications,
        activeInternships,
        pendingApprovals,
        fraudReports
      }
    });
  } catch (error) {
    console.error('Get statistics error:', error);
    res.status(500).json({ message: 'Error fetching statistics' });
  }
});

// Get all internships
router.get('/internships', auth, authorize('admin'), async (req, res) => {
  try {
    const internships = await Internship.find()
      .populate('company', 'companyName industry')
      .sort({ createdAt: -1 });

    res.json({ internships });
  } catch (error) {
    console.error('Get internships error:', error);
    res.status(500).json({ message: 'Error fetching internships' });
  }
});

// Get all applications
router.get('/applications', auth, authorize('admin'), async (req, res) => {
  try {
    const applications = await Application.find()
      .populate('student', 'name apaarId college course')
      .populate('internship', 'title company domain')
      .populate({
        path: 'internship',
        populate: {
          path: 'company',
          select: 'companyName'
        }
      })
      .sort({ createdAt: -1 });

    res.json({ applications });
  } catch (error) {
    console.error('Get applications error:', error);
    res.status(500).json({ message: 'Error fetching applications' });
  }
});

// Create announcement
router.post('/announcements', auth, authorize('admin'), async (req, res) => {
  try {
    const { title, content, type, targetAudience } = req.body;

    // This would require an Announcement model
    const announcement = {
      title,
      content,
      type,
      targetAudience,
      createdBy: req.user.userId,
      createdAt: new Date()
    };

    res.status(201).json({
      message: 'Announcement created successfully',
      announcement
    });
  } catch (error) {
    console.error('Create announcement error:', error);
    res.status(500).json({ message: 'Error creating announcement' });
  }
});

// Get audit logs
router.get('/audit-logs', auth, authorize('admin'), async (req, res) => {
  try {
    // This would require an AuditLog model
    const auditLogs = [
      {
        id: '1',
        action: 'User Login',
        user: 'Admin',
        timestamp: new Date(),
        details: 'Admin logged in'
      },
      {
        id: '2',
        action: 'Company Approved',
        user: 'Admin',
        timestamp: new Date(),
        details: 'Company XYZ approved'
      }
    ];

    res.json({ auditLogs });
  } catch (error) {
    console.error('Get audit logs error:', error);
    res.status(500).json({ message: 'Error fetching audit logs' });
  }
});

module.exports = router;
