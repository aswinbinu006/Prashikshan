import React, { useState, useEffect } from 'react';
// Removed React Query import - using mock data instead
import { Link } from 'react-router-dom';
// Removed axios import - using mock data instead
import { 
  ChartBarIcon,
  AcademicCapIcon,
  BookOpenIcon,
  ArrowTopRightOnSquareIcon,
  LightBulbIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';
import LoadingSpinner from '../../components/LoadingSpinner';

const SkillGapAnalysis = () => {
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [refreshTrigger, setRefreshTrigger] = useState(0);
  const [showSuccessMessage, setShowSuccessMessage] = useState(false);
  const [completedSkill, setCompletedSkill] = useState('');
  const [showCertificateModal, setShowCertificateModal] = useState(false);
  const [skillToComplete, setSkillToComplete] = useState('');
  const [certificateFile, setCertificateFile] = useState(null);

  // Force re-render when refreshTrigger changes
  useEffect(() => {
    console.log('Component re-rendered due to refreshTrigger:', refreshTrigger);
  }, [refreshTrigger]);

  // Debug function to clear learned skills (for testing)
  const clearLearnedSkills = () => {
    localStorage.removeItem('learningProgress');
    setRefreshTrigger(prev => prev + 1);
    console.log('Cleared all learned skills');
  };

  // Debug function to show current localStorage data
  const showLocalStorageData = () => {
    const learningProgress = JSON.parse(localStorage.getItem('learningProgress') || '{}');
    console.log('Current localStorage data:', learningProgress);
    console.log('Learned skills from localStorage:', Object.keys(learningProgress).filter(skill => learningProgress[skill].completed));
  };

  // Use mock data instead of API calls
  const applications = [
    { 
      _id: '1', 
      id: '1',
      internshipTitle: 'Software Development Intern', 
      company: 'TechCorp Solutions',
      status: 'active',
      domain: 'Technology',
      internship: {
        title: 'Software Development Intern',
        company: { companyName: 'TechCorp Solutions' },
        domain: 'Technology'
      }
    },
    { 
      _id: '2', 
      id: '2',
      internshipTitle: 'Data Science Intern', 
      company: 'Analytics Pro',
      status: 'completed',
      domain: 'Data Science',
      internship: {
        title: 'Data Science Intern',
        company: { companyName: 'Analytics Pro' },
        domain: 'Data Science'
      }
    }
  ];
  const applicationsLoading = false;

  // Function to get learned skills from localStorage
  const getLearnedSkills = () => {
    const learningProgress = JSON.parse(localStorage.getItem('learningProgress') || '{}');
    const learnedSkills = Object.keys(learningProgress).filter(skill => learningProgress[skill].completed);
    console.log('getLearnedSkills - learningProgress:', learningProgress);
    console.log('getLearnedSkills - learnedSkills:', learnedSkills);
    return learnedSkills;
  };

  // Function to show certificate upload modal
  const showCertificateUpload = (skillName) => {
    setSkillToComplete(skillName);
    setShowCertificateModal(true);
  };

  // Function to handle certificate upload and mark skill as completed
  const handleCertificateUpload = () => {
    if (!certificateFile) {
      alert('Please select a certificate file first!');
      return;
    }

    const learningProgress = JSON.parse(localStorage.getItem('learningProgress') || '{}');
    learningProgress[skillToComplete] = {
      completed: true,
      completionDate: new Date().toISOString(),
      applicationId: selectedApplication,
      certificateFile: certificateFile.name,
      certificateUploadDate: new Date().toISOString()
    };
    localStorage.setItem('learningProgress', JSON.stringify(learningProgress));
    
    // Show success message
    setCompletedSkill(skillToComplete);
    setShowSuccessMessage(true);
    
    // Force re-render by updating refresh trigger
    setRefreshTrigger(prev => prev + 1);
    console.log(`Skill "${skillToComplete}" marked as completed with certificate!`);
    
    // Close modal and reset
    setShowCertificateModal(false);
    setSkillToComplete('');
    setCertificateFile(null);
    
    // Hide success message after 3 seconds
    setTimeout(() => {
      setShowSuccessMessage(false);
      setCompletedSkill('');
    }, 3000);
  };

  // Function to check if skill is learned
  const isSkillLearned = (skillName) => {
    const learnedSkills = getLearnedSkills();
    return learnedSkills.includes(skillName);
  };
  
  const skillGapData = selectedApplication ? (() => {
    const app = applications.find(a => a._id === selectedApplication);
    const learnedSkills = getLearnedSkills();
    
    // Debug logging
    console.log('Selected Application:', app?.domain);
    console.log('Learned Skills:', learnedSkills);
    
    if (app?.domain === 'Technology') {
      const allRequiredSkills = ['JavaScript', 'React', 'Node.js', 'Database Design', 'Git', 'Testing'];
      const currentSkills = ['JavaScript', 'React', 'HTML', 'CSS'];
      const matchedSkills = ['JavaScript', 'React'];
      const missingSkills = allRequiredSkills.filter(skill => 
        !matchedSkills.includes(skill) && !learnedSkills.includes(skill)
      );
      
      // Debug logging
      console.log('All Required Skills:', allRequiredSkills);
      console.log('Matched Skills:', matchedSkills);
      console.log('Learned Skills:', learnedSkills);
      console.log('Missing Skills:', missingSkills);
      console.log('Total Skills Count:', allRequiredSkills.length);
      console.log('Match Percentage:', Math.round(((matchedSkills.length + learnedSkills.filter(skill => allRequiredSkills.includes(skill)).length) / allRequiredSkills.length) * 100));
      
      return {
        currentSkills: currentSkills,
        requiredSkills: allRequiredSkills,
        matchedSkills: matchedSkills,
        missingSkills: missingSkills,
        skillGaps: missingSkills,
        recommendations: [
          'Learn Node.js backend development',
          'Practice database design and SQL',
          'Improve your Git workflow skills',
          'Learn software testing methodologies'
        ],
        learningSuggestions: [
          {
            skill: 'Node.js',
            resources: [
              { name: 'Node.js Official Documentation', url: 'https://nodejs.org/docs/', type: 'Documentation' },
              { name: 'Node.js Complete Course (Free)', url: 'https://www.udemy.com/course/nodejs-the-complete-guide/', type: 'Course' }
            ]
          },
          {
            skill: 'Database Design',
            resources: [
              { name: 'SQL Tutorial (W3Schools)', url: 'https://www.w3schools.com/sql/', type: 'Tutorial' },
              { name: 'Database Design Course (Free)', url: 'https://www.coursera.org/learn/database-design', type: 'Course' }
            ]
          },
          {
            skill: 'Git',
            resources: [
              { name: 'Git Official Documentation', url: 'https://git-scm.com/doc', type: 'Documentation' },
              { name: 'Git Complete Course (Free)', url: 'https://www.udemy.com/course/git-complete/', type: 'Course' },
              { name: 'Git Tutorial (W3Schools)', url: 'https://www.w3schools.com/git/', type: 'Tutorial' }
            ]
          },
          {
            skill: 'Testing',
            resources: [
              { name: 'JavaScript Testing Guide', url: 'https://jestjs.io/docs/getting-started', type: 'Documentation' },
              { name: 'Testing Course (Free)', url: 'https://www.coursera.org/learn/javascript-testing', type: 'Course' },
              { name: 'Unit Testing Tutorial', url: 'https://www.freecodecamp.org/news/unit-testing-in-javascript/', type: 'Tutorial' }
            ]
          }
        ],
        matchPercentage: Math.round(((matchedSkills.length + learnedSkills.filter(skill => allRequiredSkills.includes(skill)).length) / allRequiredSkills.length) * 100)
      };
    } else if (app?.domain === 'Data Science') {
      const allRequiredSkills = ['Python', 'Machine Learning', 'Statistics', 'SQL', 'Data Analysis', 'Data Visualization'];
      const currentSkills = ['JavaScript', 'React', 'HTML', 'CSS'];
      const matchedSkills = [];
      const missingSkills = allRequiredSkills.filter(skill => 
        !matchedSkills.includes(skill) && !learnedSkills.includes(skill)
      );
      
      // Debug logging
      console.log('Data Science - All Required Skills:', allRequiredSkills);
      console.log('Data Science - Matched Skills:', matchedSkills);
      console.log('Data Science - Learned Skills:', learnedSkills);
      console.log('Data Science - Missing Skills:', missingSkills);
      console.log('Data Science - Total Skills Count:', allRequiredSkills.length);
      
      return {
        currentSkills: currentSkills,
        requiredSkills: allRequiredSkills,
        matchedSkills: matchedSkills,
        missingSkills: missingSkills,
        skillGaps: missingSkills,
        recommendations: [
          'Learn Python programming fundamentals',
          'Take a machine learning course',
          'Study statistics and data analysis',
          'Practice data visualization techniques'
        ],
        learningSuggestions: [
          {
            skill: 'Python',
            resources: [
              { name: 'Python Official Docs', url: 'https://docs.python.org/', type: 'Documentation' },
              { name: 'Python for Data Science (Free)', url: 'https://www.coursera.org/learn/python-for-applied-data-science-ai', type: 'Course' }
            ]
          },
          {
            skill: 'Machine Learning',
            resources: [
              { name: 'Machine Learning Course (Free)', url: 'https://www.coursera.org/learn/machine-learning', type: 'Course' },
              { name: 'Scikit-learn Documentation', url: 'https://scikit-learn.org/', type: 'Documentation' }
            ]
          },
          {
            skill: 'Statistics',
            resources: [
              { name: 'Statistics for Data Science (Free)', url: 'https://www.coursera.org/learn/statistics-for-data-science', type: 'Course' },
              { name: 'Khan Academy Statistics', url: 'https://www.khanacademy.org/math/statistics-probability', type: 'Tutorial' }
            ]
          },
          {
            skill: 'Data Visualization',
            resources: [
              { name: 'Matplotlib Tutorial', url: 'https://matplotlib.org/tutorials/', type: 'Tutorial' },
              { name: 'Data Visualization Course (Free)', url: 'https://www.udemy.com/course/data-visualization-with-python/', type: 'Course' }
            ]
          }
        ],
        matchPercentage: Math.round(((matchedSkills.length + learnedSkills.filter(skill => allRequiredSkills.includes(skill)).length) / allRequiredSkills.length) * 100)
      };
    }
    return {
      currentSkills: ['JavaScript', 'React', 'HTML', 'CSS'],
      requiredSkills: ['Python', 'Machine Learning', 'Database Design'],
      matchedSkills: [],
      missingSkills: ['Python', 'Machine Learning', 'Database Design'],
      skillGaps: ['Python', 'Machine Learning', 'Database Design'],
      recommendations: [
        'Learn Python programming fundamentals',
        'Take a machine learning course',
        'Practice database design and SQL'
      ],
      matchPercentage: 0
    };
  })() : null;
  const analysisLoading = false;

  // Function to handle learning resource clicks
  const handleLearnClick = (url) => {
    window.open(url, '_blank', 'noopener,noreferrer');
  };

  const getMatchColor = (percentage) => {
    if (percentage >= 80) return 'text-green-600 bg-green-100';
    if (percentage >= 60) return 'text-yellow-600 bg-yellow-100';
    if (percentage >= 40) return 'text-orange-600 bg-orange-100';
    return 'text-red-600 bg-red-100';
  };

  const getMatchLabel = (percentage) => {
    if (percentage >= 80) return 'Excellent Match';
    if (percentage >= 60) return 'Good Match';
    if (percentage >= 40) return 'Fair Match';
    return 'Poor Match';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Skill Gap Analysis</h1>
        <p className="text-gray-600">Identify missing skills and get personalized learning recommendations</p>
        <div className="mt-2 space-x-2">
          <button 
            onClick={clearLearnedSkills}
            className="text-xs bg-red-100 text-red-600 px-2 py-1 rounded hover:bg-red-200"
          >
            Clear Learned Skills (Debug)
          </button>
          <button 
            onClick={showLocalStorageData}
            className="text-xs bg-blue-100 text-blue-600 px-2 py-1 rounded hover:bg-blue-200"
          >
            Show localStorage Data (Debug)
          </button>
        </div>
      </div>

      {/* Success Message */}
      {showSuccessMessage && (
        <div className="bg-green-50 border border-green-200 rounded-lg p-4 flex items-center space-x-3">
          <CheckCircleIcon className="h-5 w-5 text-green-600" />
          <div>
            <p className="text-sm font-medium text-green-800">
              Great! You've completed learning "{completedSkill}"
            </p>
            <p className="text-sm text-green-700">
              Your skill gap analysis has been updated.
            </p>
          </div>
          <button
            onClick={() => setShowSuccessMessage(false)}
            className="text-green-600 hover:text-green-800"
          >
            <XCircleIcon className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Application Selection */}
      <div className="card">
        <h3 className="text-lg font-semibold text-gray-900 mb-4">Select Application to Analyze</h3>
        {applicationsLoading ? (
          <div className="flex justify-center py-8">
            <LoadingSpinner />
          </div>
        ) : applications?.length > 0 ? (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {applications.map((application) => (
              <button
                key={application._id}
                onClick={() => setSelectedApplication(application._id)}
                className={`p-4 border-2 rounded-lg text-left transition-colors ${
                  selectedApplication === application._id
                    ? 'border-primary-500 bg-primary-50'
                    : 'border-gray-200 hover:border-gray-300'
                }`}
              >
                <h4 className="font-medium text-gray-900 mb-2">
                  {application.internship?.title}
                </h4>
                <p className="text-sm text-gray-600 mb-2">
                  {application.internship?.company?.companyName}
                </p>
                <p className="text-sm text-gray-500">
                  {application.internship?.domain}
                </p>
              </button>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <AcademicCapIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No applications found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Apply to internships first to analyze your skill gaps.
            </p>
            <div className="mt-6">
              <Link
                to="/student/internships"
                className="btn-primary"
              >
                Browse Internships
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* Skill Gap Analysis Results */}
      {selectedApplication && (
        <div className="space-y-6">
          {analysisLoading ? (
            <div className="flex justify-center py-12">
              <LoadingSpinner />
            </div>
          ) : skillGapData ? (
            <>
              {/* Match Overview */}
              <div className="card">
                <div className="flex items-center justify-between mb-6">
                  <h3 className="text-lg font-semibold text-gray-900">Skill Match Overview</h3>
                  <div className={`px-3 py-1 rounded-full text-sm font-medium ${getMatchColor(skillGapData.matchPercentage)}`}>
                    {skillGapData.matchPercentage}% Match
                  </div>
                </div>
                
                <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                  <div className="text-center">
                    <div className="text-3xl font-bold text-primary-600 mb-2">
                      {skillGapData.matchPercentage}%
                    </div>
                    <div className="text-sm text-gray-600">Overall Match</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-green-600 mb-2">
                      {skillGapData.matchedSkills?.length || 0}
                    </div>
                    <div className="text-sm text-gray-600">Matched Skills</div>
                  </div>
                  <div className="text-center">
                    <div className="text-3xl font-bold text-red-600 mb-2">
                      {skillGapData.missingSkills?.length || 0}
                    </div>
                    <div className="text-sm text-gray-600">Missing Skills</div>
                  </div>
                </div>
              </div>

              {/* Matched Skills */}
              {skillGapData.matchedSkills?.length > 0 && (
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2" />
                    Matched Skills ({skillGapData.matchedSkills.length})
                  </h3>
                  <div className="flex flex-wrap gap-2">
                    {skillGapData.matchedSkills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-green-100 text-green-800 text-sm rounded-full font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>
                </div>
              )}

              {/* Missing Skills */}
              {skillGapData.missingSkills?.length > 0 && (
                <div className="card">
                  <h3 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
                    <XCircleIcon className="h-5 w-5 text-red-600 mr-2" />
                    Missing Skills ({skillGapData.missingSkills.length})
                  </h3>
                  <div className="flex flex-wrap gap-2 mb-6">
                    {skillGapData.missingSkills.map((skill, index) => (
                      <span
                        key={index}
                        className="px-3 py-1 bg-red-100 text-red-800 text-sm rounded-full font-medium"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                    {/* Learned Skills */}
                    {getLearnedSkills().length > 0 && (
                      <div className="mb-6">
                        <h4 className="text-md font-semibold text-green-900 mb-4 flex items-center">
                          <CheckCircleIcon className="h-5 w-5 text-green-600 mr-2" />
                          Skills You've Learned ({getLearnedSkills().length})
                        </h4>
                        <div className="flex flex-wrap gap-2">
                          {getLearnedSkills().map((skill, index) => (
                            <span
                              key={index}
                              className="inline-flex items-center px-3 py-1 rounded-full text-sm font-medium bg-green-100 text-green-800"
                            >
                              <CheckCircleIcon className="h-4 w-4 mr-1" />
                              {skill}
                            </span>
                          ))}
                        </div>
                      </div>
                    )}
                  
                  {/* Learning Recommendations */}
                  {skillGapData.learningSuggestions?.length > 0 && (
                    <div>
                      <h4 className="text-md font-semibold text-gray-900 mb-4 flex items-center">
                        <LightBulbIcon className="h-5 w-5 text-yellow-600 mr-2" />
                        Learning Recommendations
                      </h4>
                      <div className="space-y-4">
                        {skillGapData.learningSuggestions.map((suggestion, index) => (
                          <div key={index} className="border border-gray-200 rounded-lg p-4">
                            <div className="flex items-start justify-between mb-3">
                              <h5 className="font-medium text-gray-900">{suggestion.skill}</h5>
                              <span className="text-sm text-gray-500">
                                {suggestion.resources?.length || 0} resources
                              </span>
                            </div>
                            <div className="space-y-2">
                              {suggestion.resources?.map((resource, resourceIndex) => (
                                <div key={resourceIndex} className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
                                  <div>
                                    <div className="font-medium text-gray-900">{resource.name}</div>
                                    <div className="text-sm text-gray-600">{resource.type}</div>
                                  </div>
                                  <div className="flex space-x-2">
                                    {!isSkillLearned(suggestion.skill) && (
                                      <button
                                        onClick={() => handleLearnClick(resource.url)}
                                        className="flex items-center text-primary-600 hover:text-primary-700 font-medium cursor-pointer"
                                  >
                                    <span className="mr-1">Learn</span>
                                        <ArrowTopRightOnSquareIcon className="h-4 w-4" />
                                      </button>
                                    )}
                                    {!isSkillLearned(suggestion.skill) ? (
                                      <button
                                        onClick={() => {
                                          showCertificateUpload(suggestion.skill);
                                        }}
                                        className="flex items-center text-green-600 hover:text-green-700 font-medium cursor-pointer text-sm px-3 py-1 rounded-lg hover:bg-green-50 transition-colors"
                                      >
                                        <CheckCircleIcon className="h-4 w-4 mr-1" />
                                        Mark Done
                                      </button>
                                    ) : (
                                      <div className="flex items-center text-green-600 font-medium text-sm px-3 py-1 rounded-lg bg-green-50">
                                        <CheckCircleIcon className="h-4 w-4 mr-1" />
                                        Completed
                                      </div>
                                    )}
                                  </div>
                                </div>
                              ))}
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>
                  )}
                </div>
              )}

              {/* Action Buttons */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link
                  to="/student/suggestions"
                  className="btn-primary"
                >
                  <LightBulbIcon className="h-4 w-4 mr-2" />
                  Get More Job Suggestions
                </Link>
                <Link
                  to="/student/internships"
                  className="btn-secondary"
                >
                  <AcademicCapIcon className="h-4 w-4 mr-2" />
                  Browse More Internships
                </Link>
              </div>
            </>
          ) : (
            <div className="text-center py-12">
              <ChartBarIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">Analysis not available</h3>
              <p className="mt-1 text-sm text-gray-500">
                Skill gap analysis is not available for this application.
              </p>
            </div>
          )}
        </div>
      )}

      {/* Tips Section */}
      <div className="card bg-blue-50 border-blue-200">
        <h3 className="text-lg font-semibold text-blue-900 mb-4 flex items-center">
          <LightBulbIcon className="h-5 w-5 mr-2" />
          Tips for Skill Development
        </h3>
        <div className="space-y-3 text-blue-800">
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-3 mt-0.5">
              <span className="text-blue-600 font-bold text-sm">1</span>
            </div>
            <p>Focus on the most frequently mentioned missing skills across your applications</p>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-3 mt-0.5">
              <span className="text-blue-600 font-bold text-sm">2</span>
            </div>
            <p>Start with foundational skills before moving to advanced topics</p>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-3 mt-0.5">
              <span className="text-blue-600 font-bold text-sm">3</span>
            </div>
            <p>Practice regularly and build projects to demonstrate your skills</p>
          </div>
          <div className="flex items-start">
            <div className="flex-shrink-0 w-6 h-6 bg-blue-200 rounded-full flex items-center justify-center mr-3 mt-0.5">
              <span className="text-blue-600 font-bold text-sm">4</span>
            </div>
            <p>Update your profile and resume as you acquire new skills</p>
          </div>
        </div>
      </div>

      {/* Certificate Upload Modal */}
      {showCertificateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <CheckCircleIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Upload Certificate</h3>
                    <p className="text-green-100 text-sm">Complete your skill verification</p>
                  </div>
                </div>
                <button
                  onClick={() => {
                    setShowCertificateModal(false);
                    setSkillToComplete('');
                    setCertificateFile(null);
                  }}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <div className="text-center mb-6">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                  <CheckCircleIcon className="h-8 w-8 text-green-600" />
                </div>
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  Congratulations! 🎉
                </h4>
                <p className="text-gray-600">
                  You've completed learning <strong>{skillToComplete}</strong>! 
                  Please upload your certificate or badge to verify your completion.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-semibold text-gray-700 mb-2">
                    Certificate/Badge File <span className="text-red-500">*</span>
                  </label>
                  <div className="border-2 border-dashed border-gray-300 rounded-lg p-6 text-center hover:border-green-400 transition-colors">
                    <input
                      type="file"
                      accept=".pdf,.jpg,.jpeg,.png,.doc,.docx"
                      onChange={(e) => setCertificateFile(e.target.files[0])}
                      className="hidden"
                      id="certificate-upload"
                      required
                    />
                    <label htmlFor="certificate-upload" className="cursor-pointer">
                      <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
                        <CheckCircleIcon className="h-6 w-6 text-green-600" />
                      </div>
                      <p className="text-sm font-medium text-gray-700 mb-1">
                        {certificateFile ? certificateFile.name : 'Click to upload certificate'}
                      </p>
                      <p className="text-xs text-gray-500">PDF, JPG, PNG, DOC (Max 10MB)</p>
                    </label>
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <h5 className="text-sm font-semibold text-blue-900 mb-2">Accepted Certificates:</h5>
                  <ul className="text-xs text-blue-800 space-y-1">
                    <li>• Course completion certificates</li>
                    <li>• Digital badges from learning platforms</li>
                    <li>• Screenshots of course completion</li>
                    <li>• Official transcripts or diplomas</li>
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => {
                    setShowCertificateModal(false);
                    setSkillToComplete('');
                    setCertificateFile(null);
                  }}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Cancel
                </button>
                <button
                  onClick={handleCertificateUpload}
                  className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white px-4 py-3 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all font-medium shadow-lg"
                >
                  <div className="flex items-center justify-center">
                    <CheckCircleIcon className="h-5 w-5 mr-2" />
                    Complete Skill
                  </div>
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default SkillGapAnalysis;
