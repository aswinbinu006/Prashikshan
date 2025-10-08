import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  AcademicCapIcon,
  ClockIcon,
  MapPinIcon,
  CurrencyRupeeIcon,
  EyeIcon,
  DocumentArrowUpIcon,
  CheckCircleIcon,
  XCircleIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

// Components
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';

// Mock data
import { mockApplications } from '../../data/mockData';

const ApplicationsList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');
  const [showRejectionModal, setShowRejectionModal] = useState(false);
  const [selectedRejection, setSelectedRejection] = useState(null);

  // Function to show rejection details
  const showRejectionDetails = (application) => {
    setSelectedRejection(application);
    setShowRejectionModal(true);
  };


  // Use mock data for applications (same as dashboard)
  const applications = mockApplications.filter(app => app.studentId === '1').map(app => ({
    id: app.id,
    internshipTitle: app.internshipTitle,
    company: app.company,
    location: app.location,
    type: app.type || 'Remote',
    duration: app.duration,
    stipend: app.stipend + '/month',
    status: app.status,
    appliedDate: app.appliedDate,
    deadline: app.deadline || '2024-02-15',
    quizScore: Math.floor(Math.random() * 30) + 70, // Random score between 70-100
    aiScore: app.status === 'accepted' ? Math.floor(Math.random() * 20) + 80 : null,
    notes: app.coverLetter || `Applied for ${app.internshipTitle} at ${app.company}`
  }));

  const statusOptions = [
    { value: 'all', label: 'All Applications', count: applications.length },
    { value: 'pending', label: 'Pending', count: applications.filter(app => app.status === 'pending').length },
    { value: 'accepted', label: 'Accepted', count: applications.filter(app => app.status === 'accepted').length },
    { value: 'rejected', label: 'Rejected', count: applications.filter(app => app.status === 'rejected').length }
  ];

  const filteredApplications = applications.filter(app => {
    const matchesSearch = app.internshipTitle.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         app.company.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = statusFilter === 'all' || app.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  const sortedApplications = [...filteredApplications].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.appliedDate) - new Date(a.appliedDate);
      case 'oldest':
        return new Date(a.appliedDate) - new Date(b.appliedDate);
      case 'score':
        return (b.quizScore || 0) - (a.quizScore || 0);
      default:
        return 0;
    }
  });

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted':
        return <CheckCircleIcon className="h-5 w-5 text-green-600" />;
      case 'rejected':
        return <XCircleIcon className="h-5 w-5 text-red-600" />;
      case 'pending':
        return <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600" />;
      default:
        return <ClockIcon className="h-5 w-5 text-gray-600" />;
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <DocumentArrowUpIcon className="h-8 w-8 text-blue-600 mr-3" />
              My Applications
            </h1>
            <p className="text-gray-600 mt-2">
              Track and manage your internship applications
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <button
              onClick={() => window.location.reload()}
              className="text-blue-600 hover:text-blue-700 transition-colors flex items-center"
            >
              <svg className="h-4 w-4 mr-1" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 4v5h.582m15.356 2A8.001 8.001 0 004.582 9m0 0H9m11 11v-5h-.581m0 0a8.003 8.003 0 01-15.357-2m15.357 2H15" />
              </svg>
              Refresh
            </button>
            <Link
              to="/student"
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </div>

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          {/* Search */}
          <div className="relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
            <input
              type="text"
              placeholder="Search applications..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Status Filter */}
          <select
            value={statusFilter}
            onChange={(e) => setStatusFilter(e.target.value)}
            className="dropdown-selector"
          >
            {statusOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label} ({option.count})
              </option>
            ))}
          </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="dropdown-selector"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="score">Highest Score</option>
          </select>

          {/* Results Count */}
          <div className="flex items-center text-gray-600">
            <span>{sortedApplications.length} applications found</span>
          </div>
        </div>
      </div>

      {/* Applications List */}
      <div className="space-y-4">
        {sortedApplications.map((application) => (
          <div
            key={application.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {application.internshipTitle}
                  </h3>
                  <StatusBadge status={application.status} />
                  {getStatusIcon(application.status)}
                </div>
                
                <p className="text-gray-600 mb-3">{application.company}</p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <MapPinIcon className="h-4 w-4 mr-1" />
                    {application.location}
                  </div>
                  <div className="flex items-center">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    {application.duration}
                  </div>
                  <div className="flex items-center">
                    <CurrencyRupeeIcon className="h-4 w-4 mr-1" />
                    {application.stipend}
                  </div>
                  <div className="flex items-center">
                    <AcademicCapIcon className="h-4 w-4 mr-1" />
                    Quiz: {application.quizScore}%
                  </div>
                </div>
                
                {application.aiScore && (
                  <div className="mb-4">
                    <span className="text-sm text-gray-600">AI Score: </span>
                    <span className="font-semibold text-purple-600">{application.aiScore}%</span>
                  </div>
                )}
                
                <div className="flex items-center justify-between">
                  <div className="text-sm text-gray-500">
                    Applied: {new Date(application.appliedDate).toLocaleDateString()}
                    {application.deadline && (
                      <span className="ml-4">
                        Deadline: {new Date(application.deadline).toLocaleDateString()}
                      </span>
                    )}
                  </div>
                  
                  <div className="flex items-center space-x-3">
                    <Link
                      to={`/student/internships/${application.id}`}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                    >
                      <EyeIcon className="h-4 w-4 mr-2" />
                      View Details
                    </Link>
                    
                    {application.status === 'pending' && (
                      <button className="bg-yellow-600 text-white px-4 py-2 rounded-lg hover:bg-yellow-700 transition-colors">
                        Withdraw
                      </button>
                    )}
                    
                    {application.status === 'rejected' && (
                      <button 
                        onClick={() => showRejectionDetails(application)}
                        className="bg-red-600 text-white px-4 py-2 rounded-lg hover:bg-red-700 transition-colors flex items-center"
                      >
                        <ExclamationTriangleIcon className="h-4 w-4 mr-2" />
                        View Rejection Reason
                      </button>
                    )}
                  </div>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Empty State */}
      {sortedApplications.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <DocumentArrowUpIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Applications Found</h3>
          <p className="text-gray-600 mb-6">
            {searchTerm || statusFilter !== 'all' 
              ? 'Try adjusting your search criteria or filters.'
              : 'You haven\'t applied to any internships yet.'
            }
          </p>
          <Link
            to="/student/internships"
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Browse Internships
          </Link>
        </div>
      )}

      {/* Rejection Reason Modal */}
      {showRejectionModal && selectedRejection && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-red-600 to-pink-600 text-white p-6 rounded-t-2xl">
              <div className="flex items-center justify-between">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <XCircleIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Application Rejected</h3>
                    <p className="text-red-100 text-sm">Here's why your application was not selected</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowRejectionModal(false)}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>
            </div>

            {/* Modal Body */}
            <div className="p-6">
              <div className="mb-6">
                <h4 className="text-lg font-semibold text-gray-900 mb-2">
                  {selectedRejection.internshipTitle}
                </h4>
                <p className="text-gray-600">{selectedRejection.company}</p>
              </div>

              <div className="space-y-4">
                <div className="bg-red-50 border border-red-200 rounded-lg p-4">
                  <h5 className="text-sm font-semibold text-red-900 mb-2">Rejection Reason</h5>
                  <p className="text-sm text-red-800">
                    {selectedRejection.rejectionReason || 'Your application did not meet the minimum requirements for this position.'}
                  </p>
                </div>

                <div className="bg-gray-50 rounded-lg p-4">
                  <h5 className="text-sm font-semibold text-gray-900 mb-2">Application Details</h5>
                  <div className="space-y-2 text-sm text-gray-700">
                    <div className="flex justify-between">
                      <span>Applied Date:</span>
                      <span>{selectedRejection.appliedDate}</span>
                    </div>
                    <div className="flex justify-between">
                      <span>Quiz Score:</span>
                      <span>{selectedRejection.quizScore}%</span>
                    </div>
                    {selectedRejection.aiScore && (
                      <div className="flex justify-between">
                        <span>AI Score:</span>
                        <span>{selectedRejection.aiScore}%</span>
                      </div>
                    )}
                  </div>
                </div>

                <div className="bg-blue-50 rounded-lg p-4">
                  <h5 className="text-sm font-semibold text-blue-900 mb-2">Suggestions for Improvement</h5>
                  <ul className="text-sm text-blue-800 space-y-1">
                    <li>• Improve your relevant skills through online courses</li>
                    <li>• Gain more practical experience in the field</li>
                    <li>• Consider applying to entry-level positions first</li>
                    <li>• Tailor your application to match the job requirements</li>
                  </ul>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="flex space-x-3 pt-4">
                <button
                  onClick={() => setShowRejectionModal(false)}
                  className="flex-1 px-4 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                >
                  Close
                </button>
                <Link
                  to="/student/internships"
                  className="flex-1 bg-blue-600 text-white px-4 py-3 rounded-lg hover:bg-blue-700 transition-colors font-medium text-center"
                >
                  Browse More Internships
                </Link>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default ApplicationsList;