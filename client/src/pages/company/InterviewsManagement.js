import React, { useState, useEffect } from 'react';
import { 
  CalendarIcon, 
  ClockIcon, 
  UserIcon,
  VideoCameraIcon,
  PhoneIcon,
  CheckCircleIcon,
  XCircleIcon,
  PencilIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

const InterviewsManagement = () => {
  const [selectedDate, setSelectedDate] = useState('');
  const [filterStatus, setFilterStatus] = useState('all');
  const [showScheduleModal, setShowScheduleModal] = useState(false);
  const [showRescheduleModal, setShowRescheduleModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedInterview, setSelectedInterview] = useState(null);

  // Initialize interviews from localStorage or default data
  const [interviews, setInterviews] = useState(() => {
    const savedInterviews = localStorage.getItem('companyInterviews');
    if (savedInterviews) {
      return JSON.parse(savedInterviews);
    }
    // Default interviews if none saved
    return [
      {
        id: 1,
        candidate: 'John Doe',
        position: 'Frontend Developer Intern',
        date: '2024-01-20',
        time: '10:00 AM',
        type: 'video',
        status: 'scheduled',
        duration: '45 minutes',
        interviewer: 'Sarah Johnson'
      },
      {
        id: 2,
        candidate: 'Jane Smith',
        position: 'Backend Developer Intern',
        date: '2024-01-19',
        time: '2:00 PM',
        type: 'phone',
        status: 'completed',
        duration: '30 minutes',
        interviewer: 'Mike Wilson'
      },
      {
        id: 3,
        candidate: 'Alex Brown',
        position: 'Data Science Intern',
        date: '2024-01-21',
        time: '11:30 AM',
        type: 'video',
        status: 'cancelled',
        duration: '60 minutes',
        interviewer: 'Lisa Chen'
      }
    ];
  });

  // Save interviews to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('companyInterviews', JSON.stringify(interviews));
  }, [interviews]);

  const filteredInterviews = interviews.filter(interview => {
    const matchesDate = !selectedDate || interview.date === selectedDate;
    const matchesStatus = filterStatus === 'all' || interview.status === filterStatus;
    return matchesDate && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'scheduled': return 'text-blue-600 bg-blue-100';
      case 'completed': return 'text-green-600 bg-green-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      case 'rescheduled': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return <VideoCameraIcon className="h-5 w-5" />;
      case 'phone': return <PhoneIcon className="h-5 w-5" />;
      default: return <UserIcon className="h-5 w-5" />;
    }
  };

  // Handler functions
  const handleScheduleInterview = () => {
    setShowScheduleModal(true);
  };

  const handleCompleteInterview = (interviewId) => {
    // Update interview status to completed
    console.log(`Completing interview ${interviewId}`);
    
    // Update the interview status in the state
    setInterviews(prev => 
      prev.map(interview => 
        interview.id === interviewId 
          ? { ...interview, status: 'completed' }
          : interview
      )
    );
    
    // Save to localStorage
    const updatedInterviews = interviews.map(interview => 
      interview.id === interviewId 
        ? { ...interview, status: 'completed' }
        : interview
    );
    localStorage.setItem('companyInterviews', JSON.stringify(updatedInterviews));
    
    alert(`Interview ${interviewId} marked as completed!`);
  };

  const handleRescheduleInterview = (interview) => {
    setSelectedInterview(interview);
    setShowRescheduleModal(true);
  };

  const handleViewDetails = (interview) => {
    setSelectedInterview(interview);
    setShowDetailsModal(true);
  };

  const handleCloseModals = () => {
    setShowScheduleModal(false);
    setShowRescheduleModal(false);
    setShowDetailsModal(false);
    setSelectedInterview(null);
  };

  // Calculate dynamic statistics
  const statistics = {
    scheduled: interviews.filter(interview => interview.status === 'scheduled').length,
    completed: interviews.filter(interview => interview.status === 'completed').length,
    rescheduled: interviews.filter(interview => interview.status === 'rescheduled').length,
    cancelled: interviews.filter(interview => interview.status === 'cancelled').length,
    total: interviews.length
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Interview Management</h1>
        <p className="text-gray-600">Schedule and manage candidate interviews</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">{statistics.scheduled}</div>
          <div className="text-sm text-gray-600">Scheduled</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">{statistics.completed}</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-yellow-600 mb-2">{statistics.rescheduled}</div>
          <div className="text-sm text-gray-600">Rescheduled</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">{statistics.cancelled}</div>
          <div className="text-sm text-gray-600">Cancelled</div>
        </div>
      </div>

      {/* Enhanced Filters */}
      <div className="filter-container">
        <div className="flex flex-col lg:flex-row gap-6">
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
              <svg className="w-4 h-4 mr-2 text-blue-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
              </svg>
              Filter by Date
            </label>
            <input
              type="date"
              value={selectedDate}
              onChange={(e) => setSelectedDate(e.target.value)}
              className="input-field hover:border-blue-300 focus:border-blue-500 focus:ring-2 focus:ring-blue-500/20 transition-all duration-200"
            />
          </div>
          <div className="flex-1">
            <label className="block text-sm font-semibold text-gray-700 mb-3 flex items-center">
              <svg className="w-4 h-4 mr-2 text-green-600" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M9 12l2 2 4-4m6 2a9 9 0 11-18 0 9 9 0 0118 0z" />
              </svg>
              Filter by Status
            </label>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="dropdown-selector"
            >
              <option value="all">All Status ({statistics.total})</option>
              <option value="scheduled">Scheduled ({statistics.scheduled})</option>
              <option value="completed">Completed ({statistics.completed})</option>
              <option value="cancelled">Cancelled ({statistics.cancelled})</option>
              <option value="rescheduled">Rescheduled ({statistics.rescheduled})</option>
            </select>
          </div>
          <div className="flex items-end">
            <button 
              onClick={handleScheduleInterview}
              className="btn-enhanced flex items-center space-x-2"
            >
              <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
              </svg>
              <span>Schedule New Interview</span>
            </button>
          </div>
        </div>
      </div>

      {/* Enhanced Interviews List */}
      <div className="space-y-6">
        {filteredInterviews.map((interview) => (
          <div key={interview.id} className="card-enhanced">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                  {getTypeIcon(interview.type)}
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{interview.candidate}</h3>
                  <p className="text-sm text-gray-600">{interview.position}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                    <div className="flex items-center">
                      <CalendarIcon className="h-4 w-4 mr-1" />
                      <span>{interview.date}</span>
                    </div>
                    <div className="flex items-center">
                      <ClockIcon className="h-4 w-4 mr-1" />
                      <span>{interview.time}</span>
                    </div>
                    <span>{interview.duration}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className={`status-badge-enhanced ${getStatusColor(interview.status)}`}>
                  {interview.status.toUpperCase()}
                </div>
                
                <div className="text-right">
                  <p className="text-sm text-gray-600">Interviewer</p>
                  <p className="text-sm font-medium text-gray-900">{interview.interviewer}</p>
                </div>
                
                <div className="flex space-x-2">
                  {interview.status === 'scheduled' && (
                    <>
                      <button 
                        onClick={() => handleCompleteInterview(interview.id)}
                        className="btn-enhanced px-4 py-2 text-sm flex items-center space-x-2"
                      >
                        <CheckCircleIcon className="h-4 w-4" />
                        <span>Complete</span>
                      </button>
                      <button 
                        onClick={() => handleRescheduleInterview(interview)}
                        className="btn-secondary-enhanced px-4 py-2 text-sm flex items-center space-x-2"
                      >
                        <PencilIcon className="h-4 w-4 mr-1" />
                        Reschedule
                      </button>
                    </>
                  )}
                  <button 
                    onClick={() => handleViewDetails(interview)}
                    className="btn-secondary-enhanced px-4 py-2 text-sm flex items-center space-x-2"
                  >
                    <EyeIcon className="h-4 w-4" />
                    <span>View Details</span>
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredInterviews.length === 0 && (
        <div className="card-enhanced text-center py-16">
          <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-4">
            <CalendarIcon className="h-8 w-8 text-blue-600" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No interviews found</h3>
          <p className="text-gray-600 mb-6 max-w-md mx-auto">
            Try adjusting your filters or schedule a new interview to get started.
          </p>
          <button 
            onClick={handleScheduleInterview}
            className="btn-enhanced flex items-center space-x-2 mx-auto"
          >
            <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
              <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M12 6v6m0 0v6m0-6h6m-6 0H6" />
            </svg>
            <span>Schedule New Interview</span>
          </button>
        </div>
      )}

      {/* Schedule Interview Modal */}
      {showScheduleModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Schedule New Interview</h3>
                <button
                  onClick={handleCloseModals}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>
              <div className="space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Candidate Name
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter candidate name"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Position
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter position"
                  />
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Time
                    </label>
                    <input
                      type="time"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Interview Type
                  </label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent">
                    <option value="video">Video Call</option>
                    <option value="phone">Phone Call</option>
                    <option value="in-person">In-Person</option>
                  </select>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Interviewer
                  </label>
                  <input
                    type="text"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    placeholder="Enter interviewer name"
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={handleCloseModals}
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    // Create new interview with form data
                    const newInterview = {
                      id: Date.now().toString(),
                      candidate: document.querySelector('input[placeholder="Enter candidate name"]').value || 'New Candidate',
                      position: document.querySelector('input[placeholder="Enter position"]').value || 'New Position',
                      date: document.querySelector('input[type="date"]').value || new Date().toISOString().split('T')[0],
                      time: document.querySelector('input[type="time"]').value || '10:00',
                      duration: '45 minutes',
                      type: document.querySelector('select').value || 'video',
                      interviewer: document.querySelector('input[placeholder="Enter interviewer name"]').value || 'Interviewer',
                      status: 'scheduled'
                    };
                    
                    // Add to interviews state
                    setInterviews(prev => [...prev, newInterview]);
                    
                    // Save to localStorage
                    const updatedInterviews = [...interviews, newInterview];
                    localStorage.setItem('companyInterviews', JSON.stringify(updatedInterviews));
                    
                    alert('Interview scheduled successfully!');
                    handleCloseModals();
                  }}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Schedule Interview
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Reschedule Interview Modal */}
      {showRescheduleModal && selectedInterview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Reschedule Interview</h3>
                <button
                  onClick={handleCloseModals}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>
              <div className="mb-4 p-4 bg-gray-50 rounded-lg">
                <p className="text-sm text-gray-600">Current Interview:</p>
                <p className="font-medium">{selectedInterview.candidate} - {selectedInterview.position}</p>
                <p className="text-sm text-gray-500">{selectedInterview.date} at {selectedInterview.time}</p>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Date
                    </label>
                    <input
                      type="date"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      New Time
                    </label>
                    <input
                      type="time"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Reason for Rescheduling
                  </label>
                  <textarea
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent resize-none"
                    rows="3"
                    placeholder="Enter reason for rescheduling..."
                  />
                </div>
              </div>
              <div className="mt-6 flex justify-end space-x-3">
                <button
                  onClick={handleCloseModals}
                  className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300 transition-colors"
                >
                  Cancel
                </button>
                <button
                  onClick={() => {
                    alert('Interview rescheduled successfully!');
                    handleCloseModals();
                  }}
                  className="px-4 py-2 bg-yellow-600 text-white rounded-lg hover:bg-yellow-700 transition-colors"
                >
                  Reschedule
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {showDetailsModal && selectedInterview && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Interview Details</h3>
                <button
                  onClick={handleCloseModals}
                  className="text-gray-400 hover:text-gray-600"
                >
                  <XCircleIcon className="h-6 w-6" />
                </button>
              </div>
              <div className="space-y-4">
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Candidate</label>
                    <p className="text-gray-900">{selectedInterview.candidate}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Position</label>
                    <p className="text-gray-900">{selectedInterview.position}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Date</label>
                    <p className="text-gray-900">{selectedInterview.date}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Time</label>
                    <p className="text-gray-900">{selectedInterview.time}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Type</label>
                    <p className="text-gray-900 capitalize">{selectedInterview.type}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Duration</label>
                    <p className="text-gray-900">{selectedInterview.duration}</p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Interviewer</label>
                  <p className="text-gray-900">{selectedInterview.interviewer}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedInterview.status)}`}>
                    {selectedInterview.status.toUpperCase()}
                  </span>
                </div>
              </div>
              <div className="mt-6 flex justify-end">
                <button
                  onClick={handleCloseModals}
                  className="px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors"
                >
                  Close
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default InterviewsManagement;
