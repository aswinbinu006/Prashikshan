const express = require('express');
const jwt = require('jsonwebtoken');
const { User, Student, Company, Faculty, Admin } = require('../models/User');
const { auth } = require('../middleware/auth');

const router = express.Router();

// Register Student (APAAR ID based)
router.post('/register/student', async (req, res) => {
  try {
    const { apaarId, name, dateOfBirth, college, course, year } = req.body;

    // Check if student already exists
    const existingStudent = await Student.findOne({ apaarId });
    if (existingStudent) {
      return res.status(400).json({ message: 'Student already registered with this APAAR ID' });
    }

    // Create student (no password required)
    const student = new Student({
      apaarId,
      name,
      dateOfBirth,
      college,
      course,
      year,
      role: 'student',
      isVerified: true // Auto-verified for APAAR ID
    });

    await student.save();

    // Generate JWT token
    const token = jwt.sign(
      { userId: student._id, role: 'student' },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    res.status(201).json({
      message: 'Student registered successfully',
      token,
      user: {
        id: student._id,
        name: student.name,
        role: student.role,
        apaarId: student.apaarId
      }
    });
  } catch (error) {
    console.error('Student registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Register Company
router.post('/register/company', async (req, res) => {
  try {
    const { businessEmail, password, companyName, industry, companySize, website, description } = req.body;

    // Check if company already exists
    const existingCompany = await Company.findOne({ businessEmail });
    if (existingCompany) {
      return res.status(400).json({ message: 'Company already registered with this email' });
    }

    // Create company (pending approval)
    const company = new Company({
      businessEmail,
      password,
      companyName,
      industry,
      companySize,
      website,
      description,
      role: 'company',
      isVerified: false,
      isApproved: false
    });

    await company.save();

    res.status(201).json({
      message: 'Company registered successfully. Please wait for admin approval.',
      user: {
        id: company._id,
        companyName: company.companyName,
        role: company.role,
        isApproved: company.isApproved
      }
    });
  } catch (error) {
    console.error('Company registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Register Faculty
router.post('/register/faculty', async (req, res) => {
  try {
    const { institutionEmail, password, name, institution, department, designation } = req.body;

    // Check if faculty already exists
    const existingFaculty = await Faculty.findOne({ institutionEmail });
    if (existingFaculty) {
      return res.status(400).json({ message: 'Faculty already registered with this email' });
    }

    // Create faculty (pending approval)
    const faculty = new Faculty({
      institutionEmail,
      password,
      name,
      institution,
      department,
      designation,
      role: 'faculty',
      isVerified: false,
      isApproved: false
    });

    await faculty.save();

    res.status(201).json({
      message: 'Faculty registered successfully. Please wait for admin approval.',
      user: {
        id: faculty._id,
        name: faculty.name,
        role: faculty.role,
        isApproved: faculty.isApproved
      }
    });
  } catch (error) {
    console.error('Faculty registration error:', error);
    res.status(500).json({ message: 'Server error during registration' });
  }
});

// Login
router.post('/login', async (req, res) => {
  try {
    const { email, password, role } = req.body;

    // Find user by email and role
    const user = await User.findOne({ email, role });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check if user is active
    if (!user.isActive) {
      return res.status(401).json({ message: 'Account is deactivated' });
    }

    // For students, no password check (APAAR ID based)
    if (role === 'student') {
      const token = jwt.sign(
        { userId: user._id, role: user.role },
        process.env.JWT_SECRET || 'your-secret-key',
        { expiresIn: '7d' }
      );

      // Update last login
      user.lastLogin = new Date();
      await user.save();

      return res.json({
        message: 'Login successful',
        token,
        user: {
          id: user._id,
          name: user.name,
          role: user.role,
          apaarId: user.apaarId
        }
      });
    }

    // For other roles, check password
    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    // Check if user is approved (for company and faculty)
    if ((role === 'company' || role === 'faculty') && !user.isApproved) {
      return res.status(401).json({ message: 'Account pending admin approval' });
    }

    const token = jwt.sign(
      { userId: user._id, role: user.role },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    // Update last login
    user.lastLogin = new Date();
    await user.save();

    res.json({
      message: 'Login successful',
      token,
      user: {
        id: user._id,
        name: user.name || user.companyName,
        role: user.role,
        isApproved: user.isApproved
      }
    });
  } catch (error) {
    console.error('Login error:', error);
    res.status(500).json({ message: 'Server error during login' });
  }
});

// Admin login (hidden route)
router.post('/admin/login', async (req, res) => {
  try {
    const { email, password } = req.body;

    const admin = await Admin.findOne({ email, role: 'admin' });
    if (!admin) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    const isPasswordValid = await admin.comparePassword(password);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid admin credentials' });
    }

    const token = jwt.sign(
      { userId: admin._id, role: 'admin' },
      process.env.JWT_SECRET || 'your-secret-key',
      { expiresIn: '7d' }
    );

    admin.lastLogin = new Date();
    await admin.save();

    res.json({
      message: 'Admin login successful',
      token,
      user: {
        id: admin._id,
        name: admin.name,
        role: admin.role
      }
    });
  } catch (error) {
    console.error('Admin login error:', error);
    res.status(500).json({ message: 'Server error during admin login' });
  }
});

// Get current user
router.get('/me', auth, async (req, res) => {
  try {
    const user = await User.findById(req.user.userId).select('-password');
    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.json({ user });
  } catch (error) {
    console.error('Get user error:', error);
    res.status(500).json({ message: 'Server error' });
  }
});

// Logout (client-side token removal)
router.post('/logout', (req, res) => {
  res.json({ message: 'Logged out successfully' });
});

module.exports = router;
