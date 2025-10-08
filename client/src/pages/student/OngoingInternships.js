import React, { useState, useEffect } from 'react';
import {
  AcademicCapIcon,
  ClockIcon,
  CheckCircleIcon,
  BookOpenIcon,
  TrophyIcon,
  CalendarIcon,
  UserGroupIcon,
  StarIcon,
  ArrowRightIcon,
  PlayIcon,
  DocumentTextIcon,
  ChartBarIcon,
  LightBulbIcon
} from '@heroicons/react/24/outline';

const OngoingInternships = () => {
  const [selectedInternship, setSelectedInternship] = useState(null);
  const [activeTab, setActiveTab] = useState('overview');
  const [showAssignmentModal, setShowAssignmentModal] = useState(false);
  const [selectedAssignment, setSelectedAssignment] = useState(null);
  const [showSubmissionModal, setShowSubmissionModal] = useState(false);

  // Mock data for ongoing internships
  const ongoingInternships = [
    {
      id: '1',
      title: 'Software Development Intern',
      company: 'TechCorp Solutions',
      location: 'Mumbai, India',
      startDate: '2024-03-01',
      endDate: '2024-05-31',
      duration: '3 months',
      stipend: '₹15,000/month',
      status: 'active',
      progress: 45,
      mentor: 'Sarah Johnson',
      skills: [
        { name: 'JavaScript', progress: 100, status: 'completed' },
        { name: 'React', progress: 70, status: 'in-progress' },
        { name: 'Node.js', progress: 40, status: 'in-progress' },
        { name: 'Database Design', progress: 20, status: 'pending' },
        { name: 'Git', progress: 60, status: 'in-progress' }
      ],
      assignments: [
        {
          id: 1,
          title: 'Build a Todo App with React',
          description: 'Create a full-stack todo application using React and Node.js',
          dueDate: '2024-03-15',
          status: 'completed',
          points: 50
        },
        {
          id: 2,
          title: 'Database Design Project',
          description: 'Design and implement a database schema for an e-commerce platform',
          dueDate: '2024-03-25',
          status: 'in-progress',
          points: 75
        },
        {
          id: 3,
          title: 'API Development',
          description: 'Build RESTful APIs for the todo application',
          dueDate: '2024-04-05',
          status: 'pending',
          points: 100
        }
      ],
      achievements: [
        {
          id: 1,
          title: 'First Project Completed',
          description: 'Successfully completed your first React project',
          date: '2024-03-10',
          points: 25
        },
        {
          id: 2,
          title: 'Code Review Master',
          description: 'Participated in 5 code reviews',
          date: '2024-03-12',
          points: 15
        }
      ]
    },
    {
      id: '2',
      title: 'Data Science Intern',
      company: 'Analytics Pro',
      location: 'Bangalore, India',
      startDate: '2024-03-15',
      endDate: '2024-09-15',
      duration: '6 months',
      stipend: '₹20,000/month',
      status: 'active',
      progress: 25,
      mentor: 'Dr. Michael Chen',
      skills: [
        { name: 'Python', progress: 100, status: 'completed' },
        { name: 'Machine Learning', progress: 30, status: 'in-progress' },
        { name: 'Data Visualization', progress: 15, status: 'pending' },
        { name: 'SQL', progress: 50, status: 'in-progress' },
        { name: 'Statistics', progress: 40, status: 'in-progress' }
      ],
      assignments: [
        {
          id: 1,
          title: 'Data Cleaning Project',
          description: 'Clean and preprocess a large dataset for analysis',
          dueDate: '2024-03-30',
          status: 'in-progress',
          points: 60
        },
        {
          id: 2,
          title: 'ML Model Development',
          description: 'Build a predictive model using scikit-learn',
          dueDate: '2024-04-15',
          status: 'pending',
          points: 120
        }
      ],
      achievements: [
        {
          id: 1,
          title: 'Python Proficiency',
          description: 'Achieved 90% proficiency in Python programming',
          date: '2024-03-20',
          points: 30
        }
      ]
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'in-progress': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircleIcon className="h-5 w-5" />;
      case 'in-progress': return <ClockIcon className="h-5 w-5" />;
      case 'pending': return <ClockIcon className="h-5 w-5" />;
      default: return <ClockIcon className="h-5 w-5" />;
    }
  };

  // Dynamic status calculation based on progress
  const getSkillStatus = (progress) => {
    if (progress >= 100) return 'completed';
    if (progress > 0) return 'in-progress';
    return 'pending';
  };

  const calculateTotalPoints = (internship) => {
    const assignmentPoints = internship.assignments.reduce((total, assignment) => total + assignment.points, 0);
    const achievementPoints = internship.achievements.reduce((total, achievement) => total + achievement.points, 0);
    return assignmentPoints + achievementPoints;
  };

  const calculateEarnedPoints = (internship) => {
    const completedAssignments = internship.assignments.filter(a => a.status === 'completed');
    const assignmentPoints = completedAssignments.reduce((total, assignment) => total + assignment.points, 0);
    const achievementPoints = internship.achievements.reduce((total, achievement) => total + achievement.points, 0);
    return assignmentPoints + achievementPoints;
  };

  const handleStartAssignment = (assignment) => {
    setSelectedAssignment(assignment);
    setShowAssignmentModal(true);
  };

  const handleViewSubmission = (assignment) => {
    setSelectedAssignment(assignment);
    setShowSubmissionModal(true);
  };

  const handleSubmitAssignment = (assignmentId) => {
    // Simulate assignment submission
    console.log(`Submitting assignment ${assignmentId}`);
    setShowAssignmentModal(false);
    setSelectedAssignment(null);
    // Here you would typically update the assignment status to completed
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Ongoing Internships</h1>
        <p className="text-gray-600">Track your progress and continue learning</p>
      </div>

      {/* Internships List */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {ongoingInternships.map((internship) => (
          <div key={internship.id} className="card hover:shadow-lg transition-shadow">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                  <AcademicCapIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{internship.title}</h3>
                  <p className="text-sm text-gray-600">{internship.company}</p>
                </div>
              </div>
              <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(internship.status)}`}>
                {getStatusIcon(internship.status)}
                <span>{internship.status.toUpperCase()}</span>
              </div>
            </div>

            <div className="space-y-4">
              {/* Progress Bar */}
              <div>
                <div className="flex justify-between items-center mb-2">
                  <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                  <span className="text-sm text-gray-600">{internship.progress}%</span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-300"
                    style={{ width: `${internship.progress}%` }}
                  ></div>
                </div>
              </div>

              {/* Key Info */}
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div className="flex items-center space-x-2">
                  <CalendarIcon className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Duration: {internship.duration}</span>
                </div>
                <div className="flex items-center space-x-2">
                  <UserGroupIcon className="h-4 w-4 text-gray-500" />
                  <span className="text-gray-600">Mentor: {internship.mentor}</span>
                </div>
              </div>

              {/* Points System */}
              <div className="bg-gray-50 rounded-lg p-3">
                <div className="flex justify-between items-center">
                  <span className="text-sm font-medium text-gray-700">Points Earned</span>
                  <span className="text-sm font-bold text-blue-600">
                    {calculateEarnedPoints(internship)} / {calculateTotalPoints(internship)}
                  </span>
                </div>
                <div className="w-full bg-gray-200 rounded-full h-1.5 mt-1">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-blue-500 h-1.5 rounded-full transition-all duration-300"
                    style={{ width: `${(calculateEarnedPoints(internship) / calculateTotalPoints(internship)) * 100}%` }}
                  ></div>
                </div>
              </div>

              {/* Action Button */}
              <button
                onClick={() => setSelectedInternship(internship)}
                className="w-full btn-primary flex items-center justify-center space-x-2"
              >
                <span>Continue Learning</span>
                <ArrowRightIcon className="h-4 w-4" />
              </button>
            </div>
          </div>
        ))}
      </div>

      {/* Detailed View Modal */}
      {selectedInternship && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <AcademicCapIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedInternship.title}</h3>
                    <p className="text-blue-100">{selectedInternship.company}</p>
                  </div>
                </div>
                <button
                  onClick={() => setSelectedInternship(null)}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
                >
                  <span className="text-2xl">&times;</span>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              {/* Tabs */}
              <div className="flex space-x-1 mb-6 bg-gray-100 rounded-lg p-1">
                {['overview', 'skills', 'assignments', 'achievements'].map((tab) => (
                  <button
                    key={tab}
                    onClick={() => setActiveTab(tab)}
                    className={`flex-1 px-4 py-2 rounded-md text-sm font-medium transition-colors ${
                      activeTab === tab
                        ? 'bg-white text-blue-600 shadow-sm'
                        : 'text-gray-600 hover:text-gray-900'
                    }`}
                  >
                    {tab.charAt(0).toUpperCase() + tab.slice(1)}
                  </button>
                ))}
              </div>

              {/* Tab Content */}
              {activeTab === 'overview' && (
                <div className="space-y-6">
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div className="card">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Progress Overview</h4>
                      <div className="space-y-4">
                        <div>
                          <div className="flex justify-between items-center mb-2">
                            <span className="text-sm font-medium text-gray-700">Overall Progress</span>
                            <span className="text-sm text-gray-600">{selectedInternship.progress}%</span>
                          </div>
                          <div className="w-full bg-gray-200 rounded-full h-3">
                            <div 
                              className="bg-gradient-to-r from-blue-500 to-indigo-500 h-3 rounded-full transition-all duration-300"
                              style={{ width: `${selectedInternship.progress}%` }}
                            ></div>
                          </div>
                        </div>
                        <div className="grid grid-cols-2 gap-4 text-sm">
                          <div>
                            <span className="text-gray-600">Start Date:</span>
                            <span className="font-medium ml-2">{selectedInternship.startDate}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">End Date:</span>
                            <span className="font-medium ml-2">{selectedInternship.endDate}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Mentor:</span>
                            <span className="font-medium ml-2">{selectedInternship.mentor}</span>
                          </div>
                          <div>
                            <span className="text-gray-600">Stipend:</span>
                            <span className="font-medium ml-2">{selectedInternship.stipend}</span>
                          </div>
                        </div>
                      </div>
                    </div>

                    <div className="card">
                      <h4 className="text-lg font-semibold text-gray-900 mb-4">Points System</h4>
                      <div className="space-y-4">
                        <div className="text-center">
                          <div className="text-3xl font-bold text-blue-600 mb-2">
                            {calculateEarnedPoints(selectedInternship)} / {calculateTotalPoints(selectedInternship)}
                          </div>
                          <p className="text-sm text-gray-600">Points Earned</p>
                        </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-green-500 to-blue-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${(calculateEarnedPoints(selectedInternship) / calculateTotalPoints(selectedInternship)) * 100}%` }}
                          ></div>
                        </div>
                        <div className="text-sm text-gray-600 text-center">
                          {Math.round((calculateEarnedPoints(selectedInternship) / calculateTotalPoints(selectedInternship)) * 100)}% Complete
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              )}

              {activeTab === 'skills' && (
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900">Skills Development</h4>
                  <div className="space-y-4">
                    {selectedInternship.skills.map((skill, index) => {
                      const dynamicStatus = getSkillStatus(skill.progress);
                      return (
                        <div key={index} className="card">
                          <div className="flex items-center justify-between mb-2">
                            <span className="font-medium text-gray-900">{skill.name}</span>
                            <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(dynamicStatus)}`}>
                              {getStatusIcon(dynamicStatus)}
                              <span>{dynamicStatus.toUpperCase()}</span>
                            </div>
                          </div>
                        <div className="w-full bg-gray-200 rounded-full h-2">
                          <div 
                            className="bg-gradient-to-r from-blue-500 to-indigo-500 h-2 rounded-full transition-all duration-300"
                            style={{ width: `${skill.progress}%` }}
                          ></div>
                        </div>
                        <div className="flex justify-between items-center mt-1">
                          <span className="text-sm text-gray-600">{skill.progress}% Complete</span>
                          {dynamicStatus === 'completed' ? (
                            <span className="text-green-600 text-sm font-medium flex items-center">
                              <CheckCircleIcon className="h-4 w-4 mr-1" />
                              Mastered
                            </span>
                          ) : (
                            <button className="text-blue-600 hover:text-blue-800 text-sm font-medium">
                              Continue Learning
                            </button>
                          )}
                        </div>
                      </div>
                      );
                    })}
                  </div>
                </div>
              )}

              {activeTab === 'assignments' && (
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900">Assignments</h4>
                  <div className="space-y-4">
                    {selectedInternship.assignments.map((assignment) => (
                      <div key={assignment.id} className="card">
                        <div className="flex items-center justify-between mb-2">
                          <h5 className="font-semibold text-gray-900">{assignment.title}</h5>
                          <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(assignment.status)}`}>
                            {getStatusIcon(assignment.status)}
                            <span>{assignment.status.toUpperCase()}</span>
                          </div>
                        </div>
                        <p className="text-gray-600 mb-3">{assignment.description}</p>
                        <div className="flex items-center justify-between">
                          <div className="flex items-center space-x-4 text-sm text-gray-600">
                            <div className="flex items-center space-x-1">
                              <CalendarIcon className="h-4 w-4" />
                              <span>Due: {assignment.dueDate}</span>
                            </div>
                            <div className="flex items-center space-x-1">
                              <TrophyIcon className="h-4 w-4" />
                              <span>{assignment.points} points</span>
                            </div>
                          </div>
                          <button 
                            onClick={() => assignment.status === 'completed' ? handleViewSubmission(assignment) : handleStartAssignment(assignment)}
                            className="btn-primary text-sm"
                          >
                            {assignment.status === 'completed' ? 'View Submission' : 'Submit Assignment'}
                          </button>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              {activeTab === 'achievements' && (
                <div className="space-y-4">
                  <h4 className="text-lg font-semibold text-gray-900">Achievements</h4>
                  <div className="space-y-4">
                    {selectedInternship.achievements.map((achievement) => (
                      <div key={achievement.id} className="card bg-gradient-to-r from-blue-50 to-indigo-50 border-blue-200">
                        <div className="flex items-center space-x-3">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                            <TrophyIcon className="h-6 w-6 text-white" />
                          </div>
                          <div className="flex-1">
                            <h5 className="font-semibold text-gray-900">{achievement.title}</h5>
                            <p className="text-blue-600 text-sm">{achievement.description}</p>
                            <div className="flex items-center space-x-4 mt-2 text-sm text-blue-700">
                              <div className="flex items-center space-x-1">
                                <CalendarIcon className="h-4 w-4" />
                                <span>{achievement.date}</span>
                              </div>
                              <div className="flex items-center space-x-1">
                                <TrophyIcon className="h-4 w-4" />
                                <span>{achievement.points} points</span>
                              </div>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Assignment Modal */}
      {showAssignmentModal && selectedAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-green-600 to-blue-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <DocumentTextIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">{selectedAssignment.title}</h3>
                    <p className="text-green-100">{selectedAssignment.points} points</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowAssignmentModal(false)}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
                >
                  <span className="text-2xl">&times;</span>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <div className="space-y-6">
                {/* Assignment Details */}
                <div className="card">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Assignment Details</h4>
                  <div className="space-y-3">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Description</label>
                      <p className="text-gray-600">{selectedAssignment.description}</p>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Due Date</label>
                        <p className="text-gray-600">{selectedAssignment.dueDate}</p>
                      </div>
                      <div>
                        <label className="block text-sm font-medium text-gray-700 mb-1">Points</label>
                        <p className="text-gray-600">{selectedAssignment.points} points</p>
                      </div>
                    </div>
                  </div>
                </div>

                {/* Assignment Instructions */}
                <div className="card">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Instructions</h4>
                  <div className="space-y-3">
                    <div className="bg-blue-50 border border-blue-200 rounded-lg p-4">
                      <h5 className="font-medium text-blue-900 mb-2">Requirements:</h5>
                      <ul className="text-blue-800 space-y-1 text-sm">
                        <li>• Create a fully functional todo application</li>
                        <li>• Use React for the frontend</li>
                        <li>• Implement CRUD operations (Create, Read, Update, Delete)</li>
                        <li>• Add local storage for data persistence</li>
                        <li>• Include proper error handling</li>
                      </ul>
                    </div>
                    <div className="bg-green-50 border border-green-200 rounded-lg p-4">
                      <h5 className="font-medium text-green-900 mb-2">Deliverables:</h5>
                      <ul className="text-green-800 space-y-1 text-sm">
                        <li>• Source code repository (GitHub)</li>
                        <li>• Live demo URL</li>
                        <li>• README with setup instructions</li>
                        <li>• Screenshots of the application</li>
                      </ul>
                    </div>
                  </div>
                </div>

                {/* Submission Form */}
                <div className="card">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Submit Your Work</h4>
                  <form className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Repository URL</label>
                      <input
                        type="url"
                        placeholder="https://github.com/yourusername/todo-app"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Live Demo URL</label>
                      <input
                        type="url"
                        placeholder="https://your-todo-app.netlify.app"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Additional Notes</label>
                      <textarea
                        rows="3"
                        placeholder="Any additional information about your implementation..."
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                      />
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-2">Upload Files (Optional)</label>
                      <input
                        type="file"
                        multiple
                        accept=".zip,.pdf,.doc,.docx"
                        className="w-full px-4 py-3 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      />
                    </div>
                  </form>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button
                    onClick={() => setShowAssignmentModal(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Save as Draft
                  </button>
                  <button
                    onClick={() => handleSubmitAssignment(selectedAssignment.id)}
                    className="flex-1 bg-gradient-to-r from-green-600 to-blue-600 text-white px-6 py-3 rounded-lg hover:from-green-700 hover:to-blue-700 transition-all font-medium shadow-lg"
                  >
                    Submit Assignment
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Submission View Modal */}
      {showSubmissionModal && selectedAssignment && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-2xl max-h-[90vh] overflow-y-auto">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-12 h-12 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <CheckCircleIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Submission Details</h3>
                    <p className="text-blue-100">{selectedAssignment.title}</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowSubmissionModal(false)}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
                >
                  <span className="text-2xl">&times;</span>
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <div className="space-y-6">
                {/* Submission Status */}
                <div className="card bg-green-50 border-green-200">
                  <div className="flex items-center space-x-3">
                    <CheckCircleIcon className="h-8 w-8 text-green-600" />
                    <div>
                      <h4 className="text-lg font-semibold text-green-900">Assignment Completed</h4>
                      <p className="text-green-700">Submitted on March 15, 2024</p>
                    </div>
                  </div>
                </div>

                {/* Submission Details */}
                <div className="card">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Your Submission</h4>
                  <div className="space-y-4">
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Repository URL</label>
                      <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                        https://github.com/johndoe/todo-app
                      </a>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Live Demo</label>
                      <a href="#" className="text-blue-600 hover:text-blue-800 underline">
                        https://todo-app-demo.netlify.app
                      </a>
                    </div>
                    <div>
                      <label className="block text-sm font-medium text-gray-700 mb-1">Notes</label>
                      <p className="text-gray-600">
                        Implemented all required features including CRUD operations, local storage, and error handling. 
                        Added bonus features like filtering and dark mode.
                      </p>
                    </div>
                  </div>
                </div>

                {/* Feedback */}
                <div className="card bg-blue-50 border-blue-200">
                  <h4 className="text-lg font-semibold text-gray-900 mb-4">Mentor Feedback</h4>
                  <div className="space-y-3">
                    <div className="flex items-center space-x-2">
                      <StarIcon className="h-5 w-5 text-yellow-500" />
                      <span className="font-medium text-gray-900">Score: 48/50 points</span>
                    </div>
                    <div>
                      <p className="text-gray-700">
                        Excellent work! The implementation is clean and follows best practices. 
                        The code is well-structured and the UI is intuitive. Great job on the bonus features!
                      </p>
                    </div>
                    <div className="text-sm text-gray-600">
                      <strong>Areas for improvement:</strong> Consider adding unit tests for better code coverage.
                    </div>
                  </div>
                </div>

                {/* Action Buttons */}
                <div className="flex space-x-4">
                  <button
                    onClick={() => setShowSubmissionModal(false)}
                    className="flex-1 px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Close
                  </button>
                  <button className="flex-1 bg-gradient-to-r from-blue-600 to-indigo-600 text-white px-6 py-3 rounded-lg hover:from-blue-700 hover:to-indigo-700 transition-all font-medium shadow-lg">
                    Download Certificate
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default OngoingInternships;
