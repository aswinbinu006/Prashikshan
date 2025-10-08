import React, { useState, useEffect } from 'react';
import { Link, useParams } from 'react-router-dom';
import { 
  ArrowLeftIcon,
  AcademicCapIcon,
  MapPinIcon,
  ClockIcon,
  CurrencyRupeeIcon,
  BuildingOfficeIcon,
  CalendarIcon,
  UserGroupIcon,
  CheckCircleIcon,
  StarIcon
} from '@heroicons/react/24/outline';

const InternshipDetail = () => {
  const { id } = useParams();
  const [isApplying, setIsApplying] = useState(false);
  const [applicationStatus, setApplicationStatus] = useState(null);
  const [hasApplied, setHasApplied] = useState(() => {
    // Check localStorage for previous application
    return localStorage.getItem(`applied_internship_${id}`) === 'true';
  });
  const [availableSpots, setAvailableSpots] = useState(() => {
    // Get available spots from localStorage or use default
    const stored = localStorage.getItem(`available_spots_${id}`);
    const hasAppliedBefore = localStorage.getItem(`applied_internship_${id}`) === 'true';
    
    if (stored) {
      return parseInt(stored);
    } else if (hasAppliedBefore) {
      // If user has applied before but no stored spots, assume 1 remaining
      return 1;
    } else {
      // Default to 2 spots for new users
      return 2;
    }
  });

  // Initialize spots properly on component mount
  useEffect(() => {
    const stored = localStorage.getItem(`available_spots_${id}`);
    if (!stored) {
      // If no stored value, set initial value based on application status
      const initialSpots = hasApplied ? 1 : 2;
      setAvailableSpots(initialSpots);
      localStorage.setItem(`available_spots_${id}`, initialSpots.toString());
    }
  }, [id, hasApplied]);

  const handleApply = async () => {
    setIsApplying(true);
    
    // Simulate application process
    setTimeout(() => {
      setIsApplying(false);
      setApplicationStatus('success');
      setHasApplied(true);
      
      // Decrease available spots
      const newSpots = Math.max(0, availableSpots - 1);
      setAvailableSpots(newSpots);
      
      // Save to localStorage
      localStorage.setItem(`applied_internship_${id}`, 'true');
      localStorage.setItem(`available_spots_${id}`, newSpots.toString());
      
      // Add application to applications list
      const newApplication = {
        id: Date.now().toString(), // Generate unique ID
        internshipId: id,
        internshipTitle: getInternshipData(id).title,
        company: getInternshipData(id).company,
        location: getInternshipData(id).location,
        type: getInternshipData(id).type,
        duration: getInternshipData(id).duration,
        stipend: getInternshipData(id).stipend,
        status: 'pending',
        appliedDate: new Date().toLocaleDateString('en-US'),
        deadline: getInternshipData(id).applicationDeadline,
        quizScore: Math.floor(Math.random() * 30) + 70, // Random score between 70-100
        aiScore: null,
        notes: `Applied for ${getInternshipData(id).title} at ${getInternshipData(id).company}`
      };
      
      // Get existing applications from localStorage
      const existingApplications = JSON.parse(localStorage.getItem('userApplications') || '[]');
      
      // Add new application
      existingApplications.push(newApplication);
      
      // Save updated applications list
      localStorage.setItem('userApplications', JSON.stringify(existingApplications));
      
      console.log(`Applied to internship ${id}. Spots changed from ${availableSpots} to ${newSpots}`);
      console.log('New application added:', newApplication);
      
      // Hide success notification after 3 seconds, but keep hasApplied true
      setTimeout(() => {
        setApplicationStatus(null);
      }, 3000);
    }, 2000);
  };

  // Mock data for different internships based on ID
  const getInternshipData = (internshipId) => {
    const internships = {
      '1': {
        id: '1',
        title: 'Software Development Intern',
        company: 'TechCorp Solutions',
        location: 'Mumbai, India',
        type: 'Remote',
        duration: '3 months',
        stipend: '₹15,000/month',
        description: 'Work on cutting-edge web applications using modern technologies. You will be part of a dynamic team developing scalable solutions for our clients.',
        requirements: [
          'Proficiency in JavaScript and React',
          'Basic knowledge of Node.js',
          'Understanding of Git version control',
          'Strong problem-solving skills',
          'Good communication skills'
        ],
        skills: ['JavaScript', 'React', 'Node.js', 'Git', 'HTML/CSS'],
        benefits: [
          'Mentorship from senior developers',
          'Certificate of completion',
          'Potential job offer',
          'Flexible working hours',
          'Learning resources'
        ],
        responsibilities: [
          'Develop and maintain web applications',
          'Collaborate with the development team',
          'Participate in code reviews',
          'Attend team meetings and standups',
          'Document your work and progress'
        ],
        applicationDeadline: '2024-02-15',
        startDate: '2024-03-01',
        endDate: '2024-05-31',
        maxApplicants: 5,
        currentApplicants: 5 - availableSpots,
        status: 'active',
        matchScore: 92
      },
      '2': {
        id: '2',
        title: 'Data Science Intern',
        company: 'Analytics Pro',
        location: 'Bangalore, India',
        type: 'Hybrid',
        duration: '6 months',
        stipend: '₹20,000/month',
        description: 'Analyze large datasets and build machine learning models. Work with cutting-edge AI technologies and contribute to real-world data science projects.',
        requirements: [
          'Proficiency in Python and R',
          'Knowledge of machine learning algorithms',
          'Experience with data visualization tools',
          'Strong statistical analysis skills',
          'Understanding of SQL databases'
        ],
        skills: ['Python', 'R', 'Machine Learning', 'SQL', 'Data Visualization'],
        benefits: [
          'Research publication opportunities',
          'Access to premium datasets',
          'Conference presentation chances',
          'Mentorship from PhD researchers',
          'Industry networking events'
        ],
        responsibilities: [
          'Clean and preprocess large datasets',
          'Build and test ML models',
          'Create data visualizations and reports',
          'Collaborate with data science team',
          'Present findings to stakeholders'
        ],
        applicationDeadline: '2024-02-20',
        startDate: '2024-03-15',
        endDate: '2024-09-15',
        maxApplicants: 3,
        currentApplicants: 3 - availableSpots,
        status: 'active',
        matchScore: 88
      },
      '3': {
        id: '3',
        title: 'Marketing Intern',
        company: 'Digital Marketing Co',
        location: 'Delhi, India',
        type: 'On-site',
        duration: '2 months',
        stipend: '₹10,000/month',
        description: 'Learn digital marketing strategies and work on real campaigns. Gain hands-on experience with social media marketing, content creation, and analytics.',
        requirements: [
          'Basic understanding of digital marketing',
          'Creative writing skills',
          'Social media platform knowledge',
          'Analytical thinking',
          'Team collaboration abilities'
        ],
        skills: ['Digital Marketing', 'Social Media', 'Content Creation', 'Analytics', 'SEO'],
        benefits: [
          'Portfolio of real marketing campaigns',
          'Industry certification opportunities',
          'Client interaction experience',
          'Creative project ownership',
          'Marketing tool training'
        ],
        responsibilities: [
          'Create engaging social media content',
          'Analyze campaign performance metrics',
          'Assist in content strategy development',
          'Support client communication',
          'Research market trends'
        ],
        applicationDeadline: '2024-02-10',
        startDate: '2024-03-01',
        endDate: '2024-04-30',
        maxApplicants: 4,
        currentApplicants: 4 - availableSpots,
        status: 'active',
        matchScore: 85
      }
    };
    
    return internships[internshipId] || internships['1']; // Default to first internship if ID not found
  };

  const internship = getInternshipData(id);

  return (
    <div className="space-y-6">
      {/* Success Notification */}
      {applicationStatus === 'success' && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3">
          <CheckCircleIcon className="h-5 w-5 text-green-600" />
          <div>
            <p className="text-sm font-medium text-green-800">
              Application submitted successfully!
            </p>
            <p className="text-sm text-green-700">
              You will receive a confirmation email shortly.
            </p>
          </div>
        </div>
      )}

      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between mb-4">
          <Link
            to="/student/internships"
            className="flex items-center text-gray-500 hover:text-gray-700 transition-colors"
          >
            <ArrowLeftIcon className="h-5 w-5 mr-2" />
            Back to Internships
          </Link>
        </div>
        
        <div className="flex items-start justify-between">
          <div className="flex-1">
            <h1 className="text-3xl font-bold text-gray-900 mb-2">{internship.title}</h1>
            <div className="flex items-center space-x-6 text-gray-600 mb-4">
              <div className="flex items-center">
                <BuildingOfficeIcon className="h-5 w-5 mr-2" />
                {internship.company}
              </div>
              <div className="flex items-center">
                <MapPinIcon className="h-5 w-5 mr-2" />
                {internship.location}
              </div>
              <div className="flex items-center">
                <ClockIcon className="h-5 w-5 mr-2" />
                {internship.duration}
              </div>
              <div className="flex items-center">
                <CurrencyRupeeIcon className="h-5 w-5 mr-2" />
                {internship.stipend}
              </div>
            </div>
            
            <div className="flex items-center space-x-3">
              <span className="px-3 py-1 bg-green-100 text-green-800 rounded-full text-sm font-medium">
                {internship.matchScore}% Match
              </span>
              <span className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium">
                {internship.status.toUpperCase()}
              </span>
            </div>
          </div>
          
          <div className="flex space-x-3">
            <button 
              onClick={handleApply}
              disabled={isApplying || hasApplied}
              className={`px-6 py-3 rounded-lg transition-colors flex items-center ${
                hasApplied
                  ? 'bg-green-600 text-white cursor-not-allowed'
                  : isApplying
                  ? 'bg-gray-400 text-white cursor-not-allowed'
                  : 'bg-blue-600 text-white hover:bg-blue-700'
              }`}
            >
              {isApplying ? (
                <>
                  <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                  Applying...
                </>
              ) : hasApplied ? (
                <>
                  <CheckCircleIcon className="h-5 w-5 mr-2" />
                  Applied
                </>
              ) : (
                <>
                  <CheckCircleIcon className="h-5 w-5 mr-2" />
                  Apply Now
                </>
              )}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Left Column - Main Details */}
        <div className="lg:col-span-2 space-y-6">
          {/* Description */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Description</h2>
            <p className="text-gray-700 leading-relaxed">{internship.description}</p>
          </div>

          {/* Requirements */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Requirements</h2>
            <ul className="space-y-2">
              {internship.requirements.map((req, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-green-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{req}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Responsibilities */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">What You'll Do</h2>
            <ul className="space-y-2">
              {internship.responsibilities.map((resp, index) => (
                <li key={index} className="flex items-start">
                  <CheckCircleIcon className="h-5 w-5 text-blue-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{resp}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Skills */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h2 className="text-xl font-semibold text-gray-900 mb-4">Skills Required</h2>
            <div className="flex flex-wrap gap-2">
              {internship.skills.map((skill, index) => (
                <span
                  key={index}
                  className="px-3 py-1 bg-blue-100 text-blue-800 rounded-full text-sm font-medium"
                >
                  {skill}
                </span>
              ))}
            </div>
          </div>
        </div>

        {/* Right Column - Sidebar */}
        <div className="space-y-6">
          {/* Application Info */}
          <div className={`rounded-xl shadow-sm border p-6 ${
            availableSpots === 0 
              ? 'bg-red-50 border-red-200' 
              : availableSpots <= 1 
              ? 'bg-yellow-50 border-yellow-200' 
              : 'bg-white border-gray-200'
          }`}>
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Application Details</h3>
            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Application Deadline</span>
                <span className="font-medium">{internship.applicationDeadline}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Start Date</span>
                <span className="font-medium">{internship.startDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">End Date</span>
                <span className="font-medium">{internship.endDate}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-600">Available Spots</span>
                <span className={`font-medium ${availableSpots === 0 ? 'text-red-600' : availableSpots <= 1 ? 'text-yellow-600' : 'text-green-600'}`}>
                  {availableSpots} remaining
                </span>
              </div>
            </div>
            
            {/* Warning Messages */}
            {availableSpots === 0 && (
              <div className="mt-4 p-3 bg-red-100 border border-red-200 rounded-lg">
                <p className="text-sm text-red-800 font-medium">
                  ⚠️ No spots available - This internship is full
                </p>
              </div>
            )}
            {availableSpots === 1 && (
              <div className="mt-4 p-3 bg-yellow-100 border border-yellow-200 rounded-lg">
                <p className="text-sm text-yellow-800 font-medium">
                  ⚠️ Only 1 spot left - Apply quickly!
                </p>
              </div>
            )}
          </div>

          {/* Benefits */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Benefits</h3>
            <ul className="space-y-2">
              {internship.benefits.map((benefit, index) => (
                <li key={index} className="flex items-start">
                  <StarIcon className="h-5 w-5 text-yellow-500 mr-3 mt-0.5 flex-shrink-0" />
                  <span className="text-gray-700">{benefit}</span>
                </li>
              ))}
            </ul>
          </div>

          {/* Match Percentage */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 text-center">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">Your Match</h3>
            <div className="relative w-24 h-24 mx-auto mb-4">
              <div className="w-full h-full rounded-full bg-blue-100 flex items-center justify-center text-blue-600 text-3xl font-bold">
                {internship.matchScore}%
              </div>
              <div className="absolute inset-0 rounded-full border-4 border-blue-500 animate-ping-slow"></div>
            </div>
            <p className="text-gray-600">Based on your skills and profile</p>
          </div>

          {/* Company Info */}
          <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
            <h3 className="text-lg font-semibold text-gray-900 mb-4">About {internship.company}</h3>
            <p className="text-gray-600 text-sm mb-4">
              A leading technology company specializing in innovative web solutions and digital transformation.
            </p>
            <div className="flex items-center space-x-4 text-sm text-gray-600">
              <div className="flex items-center">
                <UserGroupIcon className="h-4 w-4 mr-1" />
                50-100 employees
              </div>
              <div className="flex items-center">
                <MapPinIcon className="h-4 w-4 mr-1" />
                {internship.location}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default InternshipDetail;
