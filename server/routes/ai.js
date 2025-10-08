const express = require('express');
const natural = require('natural');
const { auth, authorize } = require('../middleware/auth');
const { Application } = require('../models/Application');
const { Internship } = require('../models/Internship');

const router = express.Router();

// AI Resume Scoring
router.post('/score-resume', auth, authorize('company'), async (req, res) => {
  try {
    const { applicationId } = req.body;
    
    const application = await Application.findById(applicationId)
      .populate('student')
      .populate('internship');
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }

    // Simulate AI resume scoring (in production, use actual NLP models)
    const student = application.student;
    const internship = application.internship;
    
    // Extract skills from student profile
    const studentSkills = student.skills || [];
    const requiredSkills = internship.skills || [];
    
    // Calculate skill match percentage
    const matchedSkills = studentSkills.filter(skill => 
      requiredSkills.some(reqSkill => 
        reqSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(reqSkill.toLowerCase())
      )
    );
    
    const skillMatchPercentage = requiredSkills.length > 0 
      ? (matchedSkills.length / requiredSkills.length) * 100 
      : 0;
    
    // Calculate experience match (simplified)
    const experienceMatch = student.projects ? Math.min(student.projects.length * 20, 100) : 0;
    
    // Calculate project match
    const projectMatch = student.projects ? Math.min(student.projects.length * 15, 100) : 0;
    
    // Calculate overall score
    const overallScore = Math.round(
      (skillMatchPercentage * 0.7) + 
      (experienceMatch * 0.2) + 
      (projectMatch * 0.1)
    );
    
    // Generate breakdown
    const missingSkills = requiredSkills.filter(skill => 
      !studentSkills.some(studentSkill => 
        studentSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(studentSkill.toLowerCase())
      )
    );
    
    const breakdown = {
      matchedSkills,
      missingSkills,
      experienceMatch,
      projectMatch,
      explanation: `Based on skill matching (${skillMatchPercentage.toFixed(1)}%), experience (${experienceMatch}%), and projects (${projectMatch}%)`
    };
    
    // Update application with AI score
    application.aiScore = {
      score: overallScore,
      breakdown,
      generatedAt: new Date()
    };
    
    await application.save();
    
    res.json({
      score: overallScore,
      breakdown,
      applicationId: application._id
    });
  } catch (error) {
    console.error('AI scoring error:', error);
    res.status(500).json({ message: 'Error processing resume scoring' });
  }
});

// AI Skill Gap Analysis
router.get('/skill-gap/:applicationId', auth, authorize('student'), async (req, res) => {
  try {
    const { applicationId } = req.params;
    
    const application = await Application.findById(applicationId)
      .populate('student')
      .populate('internship');
    
    if (!application) {
      return res.status(404).json({ message: 'Application not found' });
    }
    
    const student = application.student;
    const internship = application.internship;
    
    // Extract skills
    const studentSkills = student.skills || [];
    const requiredSkills = internship.skills || [];
    
    // Find matched and missing skills
    const matchedSkills = studentSkills.filter(skill => 
      requiredSkills.some(reqSkill => 
        reqSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(reqSkill.toLowerCase())
      )
    );
    
    const missingSkills = requiredSkills.filter(skill => 
      !studentSkills.some(studentSkill => 
        studentSkill.toLowerCase().includes(skill.toLowerCase()) ||
        skill.toLowerCase().includes(studentSkill.toLowerCase())
      )
    );
    
    // Calculate match percentage
    const matchPercentage = requiredSkills.length > 0 
      ? (matchedSkills.length / requiredSkills.length) * 100 
      : 0;
    
    // Generate learning suggestions
    const learningSuggestions = missingSkills.map(skill => ({
      skill,
      resources: generateLearningResources(skill)
    }));
    
    res.json({
      internship: {
        title: internship.title,
        domain: internship.domain
      },
      matchPercentage: Math.round(matchPercentage),
      matchedSkills,
      missingSkills,
      learningSuggestions
    });
  } catch (error) {
    console.error('Skill gap analysis error:', error);
    res.status(500).json({ message: 'Error analyzing skill gap' });
  }
});

// AI Job Suggestions
router.get('/job-suggestions', auth, authorize('student'), async (req, res) => {
  try {
    const student = await User.findById(req.user.userId);
    
    if (!student || student.role !== 'student') {
      return res.status(403).json({ message: 'Access denied' });
    }
    
    const studentSkills = student.skills || [];
    
    // Get all active internships
    const internships = await Internship.find({ isActive: true })
      .populate('company', 'companyName industry');
    
    // Calculate similarity scores
    const suggestions = internships.map(internship => {
      const requiredSkills = internship.skills || [];
      
      // Calculate skill overlap
      const matchedSkills = studentSkills.filter(skill => 
        requiredSkills.some(reqSkill => 
          reqSkill.toLowerCase().includes(skill.toLowerCase()) ||
          skill.toLowerCase().includes(reqSkill.toLowerCase())
        )
      );
      
      const similarityScore = requiredSkills.length > 0 
        ? (matchedSkills.length / requiredSkills.length) * 100 
        : 0;
      
      return {
        internship: {
          id: internship._id,
          title: internship.title,
          company: internship.company.companyName,
          domain: internship.domain,
          stipend: internship.stipend,
          mode: internship.mode,
          location: internship.location
        },
        similarityScore: Math.round(similarityScore),
        matchedSkills,
        missingSkills: requiredSkills.filter(skill => 
          !matchedSkills.includes(skill)
        )
      };
    });
    
    // Sort by similarity score and return top 5
    const topSuggestions = suggestions
      .sort((a, b) => b.similarityScore - a.similarityScore)
      .slice(0, 5);
    
    res.json({
      suggestions: topSuggestions,
      studentSkills
    });
  } catch (error) {
    console.error('Job suggestions error:', error);
    res.status(500).json({ message: 'Error generating job suggestions' });
  }
});

// Helper function to generate learning resources
function generateLearningResources(skill) {
  const resourceMap = {
    'python': [
      { name: 'Python for Beginners', type: 'Course', url: 'https://www.coursera.org/learn/python' },
      { name: 'Python Documentation', type: 'Documentation', url: 'https://docs.python.org/3/' }
    ],
    'javascript': [
      { name: 'JavaScript MDN Guide', type: 'Documentation', url: 'https://developer.mozilla.org/en-US/docs/Web/JavaScript' },
      { name: 'FreeCodeCamp JavaScript', type: 'Course', url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/' }
    ],
    'react': [
      { name: 'React Official Tutorial', type: 'Tutorial', url: 'https://react.dev/learn' },
      { name: 'React Documentation', type: 'Documentation', url: 'https://react.dev/' }
    ],
    'sql': [
      { name: 'SQL Tutorial', type: 'Tutorial', url: 'https://www.w3schools.com/sql/' },
      { name: 'SQLBolt', type: 'Interactive', url: 'https://sqlbolt.com/' }
    ],
    'machine learning': [
      { name: 'Machine Learning Course', type: 'Course', url: 'https://www.coursera.org/learn/machine-learning' },
      { name: 'Kaggle Learn', type: 'Platform', url: 'https://www.kaggle.com/learn' }
    ]
  };
  
  const lowerSkill = skill.toLowerCase();
  for (const [key, resources] of Object.entries(resourceMap)) {
    if (lowerSkill.includes(key) || key.includes(lowerSkill)) {
      return resources;
    }
  }
  
  // Default resources
  return [
    { name: 'General Programming', type: 'Course', url: 'https://www.coursera.org/' },
    { name: 'Documentation', type: 'Documentation', url: 'https://developer.mozilla.org/' }
  ];
}

module.exports = router;
