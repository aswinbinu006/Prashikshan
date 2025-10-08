import React, { useState, useEffect } from 'react';
import { 
  EyeIcon, 
  CheckIcon, 
  XMarkIcon,
  UserIcon,
  AcademicCapIcon,
  CalendarIcon,
  StarIcon
} from '@heroicons/react/24/outline';
import StatusBadge from '../../components/StatusBadge';

const ApplicationsManagement = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedApplication, setSelectedApplication] = useState(null);
  const [showModal, setShowModal] = useState(false);

  // Mock data for applications
  useEffect(() => {
    const mockApplications = [
      {
        id: 1,
        student: {
          name: 'John Smith',
          email: 'john@example.com',
          university: 'IIT Delhi',
          year: '3rd Year',
          cgpa: '8.5',
          avatar: 'JS'
        },
        internship: {
          title: 'Frontend Developer Intern',
          company: 'TechCorp'
        },
        appliedDate: '2024-01-20',
        status: 'applied',
        resumeScore: 85,
        skills: ['React', 'JavaScript', 'HTML', 'CSS'],
        experience: '2 years of web development experience',
        coverLetter: 'I am very interested in this internship opportunity...'
      },
      {
        id: 2,
        student: {
          name: 'Sarah Johnson',
          email: 'sarah@example.com',
          university: 'NIT Trichy',
          year: '2nd Year',
          cgpa: '9.2',
          avatar: 'SJ'
        },
        internship: {
          title: 'Data Science Intern',
          company: 'DataTech'
        },
        appliedDate: '2024-01-18',
        status: 'shortlisted',
        resumeScore: 92,
        skills: ['Python', 'Machine Learning', 'Data Analysis', 'SQL'],
        experience: '1 year of data science projects',
        coverLetter: 'I have a strong passion for data science...'
      }
    ];
    
    setTimeout(() => {
      setApplications(mockApplications);
      setLoading(false);
    }, 1000);
  }, []);

  const handleViewApplication = (application) => {
    setSelectedApplication(application);
    setShowModal(true);
  };

  const handleUpdateStatus = (applicationId, newStatus) => {
    setApplications(applications.map(app => 
      app.id === applicationId ? { ...app, status: newStatus } : app
    ));
  };

  if (loading) {
    return (
      <div className="flex items-center justify-center h-64">
        <div className="loading-spinner"></div>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-3xl font-bold text-gray-900">Manage Applications</h1>
          <p className="text-gray-600 mt-2">Review and manage internship applications</p>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-blue-100 rounded-xl">
              <UserIcon className="h-6 w-6 text-blue-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Total Applications</p>
              <p className="text-2xl font-bold text-gray-900">{applications.length}</p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-green-100 rounded-xl">
              <CheckIcon className="h-6 w-6 text-green-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Shortlisted</p>
              <p className="text-2xl font-bold text-gray-900">
                {applications.filter(app => app.status === 'shortlisted').length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-yellow-100 rounded-xl">
              <StarIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">High Scores</p>
              <p className="text-2xl font-bold text-gray-900">
                {applications.filter(app => app.resumeScore >= 90).length}
              </p>
            </div>
          </div>
        </div>

        <div className="card">
          <div className="flex items-center">
            <div className="p-3 bg-purple-100 rounded-xl">
              <AcademicCapIcon className="h-6 w-6 text-purple-600" />
            </div>
            <div className="ml-4">
              <p className="text-sm font-medium text-gray-600">Top Universities</p>
              <p className="text-2xl font-bold text-gray-900">
                {applications.filter(app => app.student.university.includes('IIT')).length}
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* Applications Table */}
      <div className="card">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold text-gray-900">All Applications</h3>
        </div>
        
        <div className="overflow-x-auto">
          <table className="min-w-full divide-y divide-gray-200">
            <thead className="bg-gray-50">
              <tr>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Student
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Internship
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Score
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Status
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Applied Date
                </th>
                <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                  Actions
                </th>
              </tr>
            </thead>
            <tbody className="bg-white divide-y divide-gray-200">
              {applications.map((application) => (
                <tr key={application.id} className="hover:bg-gray-50">
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mr-3">
                        <span className="text-white font-bold text-sm">
                          {application.student.avatar}
                        </span>
                      </div>
                      <div>
                        <div className="text-sm font-medium text-gray-900">
                          {application.student.name}
                        </div>
                        <div className="text-sm text-gray-500">
                          {application.student.university}
                        </div>
                      </div>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="text-sm text-gray-900">{application.internship.title}</div>
                    <div className="text-sm text-gray-500">{application.internship.company}</div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <div className="flex items-center">
                      <div className="w-16 bg-gray-200 rounded-full h-2 mr-2">
                        <div 
                          className="bg-blue-600 h-2 rounded-full" 
                          style={{ width: `${application.resumeScore}%` }}
                        ></div>
                      </div>
                      <span className="text-sm font-medium text-gray-900">
                        {application.resumeScore}%
                      </span>
                    </div>
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap">
                    <StatusBadge status={application.status} />
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                    {new Date(application.appliedDate).toLocaleDateString()}
                  </td>
                  <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                    <div className="flex space-x-2">
                      <button
                        onClick={() => handleViewApplication(application)}
                        className="text-blue-600 hover:text-blue-900 p-1 rounded"
                      >
                        <EyeIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(application.id, 'shortlisted')}
                        className="text-green-600 hover:text-green-900 p-1 rounded"
                      >
                        <CheckIcon className="h-4 w-4" />
                      </button>
                      <button
                        onClick={() => handleUpdateStatus(application.id, 'rejected')}
                        className="text-red-600 hover:text-red-900 p-1 rounded"
                      >
                        <XMarkIcon className="h-4 w-4" />
                      </button>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>

      {/* Application Detail Modal */}
      {showModal && selectedApplication && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm p-4">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-5xl max-h-[90vh] flex flex-col">
            {/* Modal Header */}
            <div className="bg-gradient-to-r from-blue-600 to-indigo-600 text-white p-6 rounded-t-2xl">
              <div className="flex justify-between items-center">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
                    <UserIcon className="h-6 w-6" />
                  </div>
                  <div>
                    <h3 className="text-xl font-bold">Application Details</h3>
                    <p className="text-blue-100 text-sm">
                      {selectedApplication.internship?.title} at {selectedApplication.internship?.company}
                    </p>
                  </div>
                </div>
                <button
                  onClick={() => setShowModal(false)}
                  className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-colors"
                >
                  <XMarkIcon className="h-6 w-6" />
                </button>
              </div>
            </div>
            
            {/* Modal Body */}
            <div className="flex-1 overflow-y-auto p-6">
              <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
                {/* Student Information */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-8 h-8 bg-blue-100 rounded-lg flex items-center justify-center">
                      <UserIcon className="h-5 w-5 text-blue-600" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">Student Information</h4>
                  </div>
                  
                  {/* Student Profile Card */}
                  <div className="bg-gradient-to-br from-blue-50 to-indigo-50 rounded-xl p-6 border border-blue-100">
                    <div className="flex items-center space-x-4">
                      <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center shadow-lg">
                        <span className="text-white font-bold text-2xl">
                          {selectedApplication.student.avatar}
                        </span>
                      </div>
                      <div className="flex-1">
                        <h5 className="text-xl font-bold text-gray-900 mb-1">
                          {selectedApplication.student.name}
                        </h5>
                        <p className="text-gray-600 mb-1 flex items-center">
                          <span className="w-4 h-4 mr-2">📧</span>
                          {selectedApplication.student.email}
                        </p>
                        <p className="text-sm text-gray-500 flex items-center">
                          <span className="w-4 h-4 mr-2">🏫</span>
                          {selectedApplication.student.university}
                        </p>
                      </div>
                    </div>
                  </div>
                  
                  {/* Academic Details Card */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-8 h-8 bg-green-100 rounded-lg flex items-center justify-center">
                        <AcademicCapIcon className="h-5 w-5 text-green-600" />
                      </div>
                      <h5 className="text-lg font-semibold text-gray-900">Academic Details</h5>
                    </div>
                    <div className="grid grid-cols-2 gap-4">
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-1">Academic Year</p>
                        <p className="font-semibold text-gray-900">{selectedApplication.student.year}</p>
                      </div>
                      <div className="bg-gray-50 rounded-lg p-4">
                        <p className="text-sm text-gray-600 mb-1">CGPA</p>
                        <p className="font-semibold text-gray-900">{selectedApplication.student.cgpa}</p>
                      </div>
                    </div>
                  </div>

                  {/* Application Status */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                    <div className="flex items-center space-x-3 mb-4">
                      <div className="w-8 h-8 bg-purple-100 rounded-lg flex items-center justify-center">
                        <CalendarIcon className="h-5 w-5 text-purple-600" />
                      </div>
                      <h5 className="text-lg font-semibold text-gray-900">Application Status</h5>
                    </div>
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="text-sm text-gray-600">Applied Date</p>
                        <p className="font-semibold text-gray-900">{selectedApplication.appliedDate}</p>
                      </div>
                      <StatusBadge status={selectedApplication.status} />
                    </div>
                  </div>
                </div>

                {/* Application Information */}
                <div className="space-y-6">
                  <div className="flex items-center space-x-3 mb-6">
                    <div className="w-8 h-8 bg-indigo-100 rounded-lg flex items-center justify-center">
                      <StarIcon className="h-5 w-5 text-indigo-600" />
                    </div>
                    <h4 className="text-lg font-semibold text-gray-900">Application Information</h4>
                  </div>
                  
                  {/* Resume Score Card */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                    <div className="flex items-center justify-between mb-4">
                      <h5 className="text-lg font-semibold text-gray-900">Resume Score</h5>
                      <span className="text-2xl font-bold text-blue-600">
                        {selectedApplication.resumeScore}%
                      </span>
                    </div>
                    <div className="w-full bg-gray-200 rounded-full h-4 mb-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-indigo-500 h-4 rounded-full transition-all duration-500" 
                        style={{ width: `${selectedApplication.resumeScore}%` }}
                      ></div>
                    </div>
                    <p className="text-sm text-gray-600">
                      {selectedApplication.resumeScore >= 80 ? 'Excellent match!' : 
                       selectedApplication.resumeScore >= 60 ? 'Good match' : 
                       'Needs improvement'}
                    </p>
                  </div>

                  {/* Skills Card */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                    <h5 className="text-lg font-semibold text-gray-900 mb-4">Technical Skills</h5>
                    <div className="flex flex-wrap gap-3">
                      {selectedApplication.skills.map((skill, index) => (
                        <span key={index} className="px-4 py-2 bg-gradient-to-r from-blue-100 to-indigo-100 text-blue-800 rounded-full text-sm font-medium border border-blue-200">
                          {skill}
                        </span>
                      ))}
                    </div>
                  </div>

                  {/* Experience Card */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                    <h5 className="text-lg font-semibold text-gray-900 mb-3">Experience</h5>
                    <p className="text-gray-700 leading-relaxed">{selectedApplication.experience}</p>
                  </div>

                  {/* Cover Letter Card */}
                  <div className="bg-white rounded-xl p-6 border border-gray-200 shadow-sm">
                    <h5 className="text-lg font-semibold text-gray-900 mb-3">Cover Letter</h5>
                    <div className="bg-gray-50 rounded-lg p-4">
                      <p className="text-gray-700 leading-relaxed text-sm">
                        {selectedApplication.coverLetter}
                      </p>
                    </div>
                  </div>
                </div>
              </div>

              {/* Action Buttons */}
              <div className="mt-8 pt-6 border-t border-gray-200">
                <div className="flex justify-end space-x-4">
                  <button
                    onClick={() => setShowModal(false)}
                    className="px-6 py-3 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 transition-colors font-medium"
                  >
                    Close
                  </button>
                  <button className="px-6 py-3 bg-red-600 text-white rounded-lg hover:bg-red-700 transition-colors font-medium">
                    <XMarkIcon className="h-4 w-4 mr-2 inline" />
                    Reject
                  </button>
                  <button className="px-6 py-3 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors font-medium">
                    <CheckIcon className="h-4 w-4 mr-2 inline" />
                    Accept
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

export default ApplicationsManagement;
