import React, { useState } from 'react';
import { 
  UserGroupIcon, 
  BuildingOfficeIcon,
  ChatBubbleLeftRightIcon,
  CalendarIcon,
  ClockIcon,
  CheckCircleIcon,
  PlusIcon,
  XMarkIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const Collaboration = () => {
  const [activeTab, setActiveTab] = useState('companies');
  const [showAddPartnerModal, setShowAddPartnerModal] = useState(false);
  const [showScheduleMeetingModal, setShowScheduleMeetingModal] = useState(false);
  const [showMessageModal, setShowMessageModal] = useState(false);
  const [showMeetingDetailsModal, setShowMeetingDetailsModal] = useState(false);
  const [selectedCompany, setSelectedCompany] = useState(null);
  const [selectedMeeting, setSelectedMeeting] = useState(null);

  // Mock data for demonstration
  const [companies, setCompanies] = useState([
    {
      id: 1,
      name: 'TechCorp Solutions',
      industry: 'Technology',
      contactPerson: 'Sarah Johnson',
      email: 'sarah@techcorp.com',
      phone: '+91 98765 43210',
      status: 'active',
      students: 5,
      internships: 3,
      rating: 4.8
    },
    {
      id: 2,
      name: 'DataTech Inc',
      industry: 'Data Analytics',
      contactPerson: 'Mike Wilson',
      email: 'mike@datatech.com',
      phone: '+91 98765 43211',
      status: 'active',
      students: 3,
      internships: 2,
      rating: 4.6
    },
    {
      id: 3,
      name: 'CloudSoft Ltd',
      industry: 'Cloud Computing',
      contactPerson: 'Lisa Chen',
      email: 'lisa@cloudsoft.com',
      phone: '+91 98765 43212',
      status: 'pending',
      students: 0,
      internships: 1,
      rating: 0
    }
  ]);

  const [meetings, setMeetings] = useState([
    {
      id: 1,
      title: 'Monthly Progress Review',
      company: 'TechCorp Solutions',
      date: '2024-01-20',
      time: '10:00 AM',
      duration: '1 hour',
      type: 'video',
      status: 'scheduled',
      attendees: ['Dr. Sarah Wilson', 'Sarah Johnson', 'John Doe']
    },
    {
      id: 2,
      title: 'Internship Program Discussion',
      company: 'DataTech Inc',
      date: '2024-01-18',
      time: '2:00 PM',
      duration: '45 minutes',
      type: 'phone',
      status: 'completed',
      attendees: ['Prof. Mike Johnson', 'Mike Wilson']
    },
    {
      id: 3,
      title: 'Student Performance Review',
      company: 'CloudSoft Ltd',
      date: '2024-01-25',
      time: '11:30 AM',
      duration: '30 minutes',
      type: 'video',
      status: 'scheduled',
      attendees: ['Dr. Lisa Chen', 'Lisa Chen', 'Alex Brown']
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'inactive': return 'text-gray-600 bg-gray-100';
      case 'scheduled': return 'text-blue-600 bg-blue-100';
      case 'completed': return 'text-green-600 bg-green-100';
      case 'cancelled': return 'text-red-600 bg-red-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getTypeIcon = (type) => {
    switch (type) {
      case 'video': return '📹';
      case 'phone': return '📞';
      case 'in-person': return '👥';
      default: return '💬';
    }
  };

  // Handler functions
  const handleAddPartner = () => {
    setShowAddPartnerModal(true);
  };

  const handleScheduleMeeting = (company) => {
    setSelectedCompany(company);
    setShowScheduleMeetingModal(true);
  };

  const handleMessage = (company) => {
    setSelectedCompany(company);
    setShowMessageModal(true);
  };

  const handleViewMeetingDetails = (meeting) => {
    setSelectedMeeting(meeting);
    setShowMeetingDetailsModal(true);
  };

  const handleCompleteMeeting = (meeting) => {
    setMeetings(prev => prev.map(m => 
      m.id === meeting.id 
        ? { ...m, status: 'completed' }
        : m
    ));
    toast.success(`Meeting "${meeting.title}" marked as completed!`);
  };

  const handleRescheduleMeeting = (meeting) => {
    setSelectedMeeting(meeting);
    setShowScheduleMeetingModal(true);
  };

  const handleStartNewConversation = () => {
    setShowMessageModal(true);
  };

  const closeModals = () => {
    setShowAddPartnerModal(false);
    setShowScheduleMeetingModal(false);
    setShowMessageModal(false);
    setShowMeetingDetailsModal(false);
    setSelectedCompany(null);
    setSelectedMeeting(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Industry Collaboration</h1>
        <p className="text-gray-600">Manage partnerships and collaboration with industry partners</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'companies', name: 'Partner Companies', icon: BuildingOfficeIcon },
            { id: 'meetings', name: 'Meetings', icon: CalendarIcon },
            { id: 'communications', name: 'Communications', icon: ChatBubbleLeftRightIcon }
          ].map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`flex items-center space-x-2 py-2 px-1 border-b-2 font-medium text-sm ${
                activeTab === tab.id
                  ? 'border-primary-500 text-primary-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <tab.icon className="h-5 w-5" />
              <span>{tab.name}</span>
            </button>
          ))}
        </nav>
      </div>

      {/* Partner Companies Tab */}
      {activeTab === 'companies' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Partner Companies</h2>
            <button 
              onClick={handleAddPartner}
              className="btn-primary"
            >
              <PlusIcon className="h-4 w-4 mr-2" />
              Add Partner
            </button>
          </div>

          <div className="space-y-4">
            {companies.map((company) => (
              <div key={company.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                      <BuildingOfficeIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{company.name}</h3>
                      <p className="text-sm text-gray-600">{company.industry}</p>
                      <p className="text-sm text-gray-500">Contact: {company.contactPerson}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Students</p>
                      <p className="text-sm font-medium text-gray-900">{company.students}</p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Internships</p>
                      <p className="text-sm font-medium text-gray-900">{company.internships}</p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Rating</p>
                      <p className="text-sm font-medium text-gray-900">{company.rating}/5.0</p>
                    </div>
                    
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(company.status)}`}>
                      {company.status.toUpperCase()}
                    </div>
                    
                    <div className="flex space-x-2">
                      <button 
                        onClick={() => handleMessage(company)}
                        className="btn-secondary px-3 py-2 text-sm"
                      >
                        <ChatBubbleLeftRightIcon className="h-4 w-4 mr-1" />
                        Message
                      </button>
                      <button 
                        onClick={() => handleScheduleMeeting(company)}
                        className="btn-primary px-3 py-2 text-sm"
                      >
                        Schedule Meeting
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-4 text-sm text-gray-600">
                    <div>
                      <span className="font-medium">Email:</span> {company.email}
                    </div>
                    <div>
                      <span className="font-medium">Phone:</span> {company.phone}
                    </div>
                    <div>
                      <span className="font-medium">Partnership:</span> {company.status === 'active' ? 'Active' : 'Pending'}
                    </div>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Meetings Tab */}
      {activeTab === 'meetings' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Scheduled Meetings</h2>
            <button 
              onClick={() => setShowScheduleMeetingModal(true)}
              className="btn-primary"
            >
              <PlusIcon className="h-4 w-4 mr-2" />
              Schedule Meeting
            </button>
          </div>

          <div className="space-y-4">
            {meetings.map((meeting) => (
              <div key={meeting.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="text-2xl">{getTypeIcon(meeting.type)}</div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{meeting.title}</h3>
                      <p className="text-sm text-gray-600">{meeting.company}</p>
                      <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                        <div className="flex items-center">
                          <CalendarIcon className="h-4 w-4 mr-1" />
                          <span>{meeting.date}</span>
                        </div>
                        <div className="flex items-center">
                          <ClockIcon className="h-4 w-4 mr-1" />
                          <span>{meeting.time}</span>
                        </div>
                        <span>{meeting.duration}</span>
                      </div>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm text-gray-600">Attendees</p>
                      <p className="text-sm font-medium text-gray-900">{meeting.attendees.length} people</p>
                    </div>
                    
                    <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(meeting.status)}`}>
                      {meeting.status.toUpperCase()}
                    </div>
                    
                    <div className="flex space-x-2">
                      {meeting.status === 'scheduled' && (
                        <>
                          <button 
                            onClick={() => handleCompleteMeeting(meeting)}
                            className="btn-success px-3 py-2 text-sm"
                          >
                            <CheckCircleIcon className="h-4 w-4 mr-1" />
                            Complete
                          </button>
                          <button 
                            onClick={() => handleRescheduleMeeting(meeting)}
                            className="btn-secondary px-3 py-2 text-sm"
                          >
                            Reschedule
                          </button>
                        </>
                      )}
                      <button 
                        onClick={() => handleViewMeetingDetails(meeting)}
                        className="btn-secondary px-3 py-2 text-sm"
                      >
                        <EyeIcon className="h-4 w-4 mr-1" />
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="text-sm text-gray-600">
                    <span className="font-medium">Attendees:</span> {meeting.attendees.join(', ')}
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Communications Tab */}
      {activeTab === 'communications' && (
        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-gray-900">Recent Communications</h2>
          
          <div className="card">
            <div className="text-center py-12">
              <ChatBubbleLeftRightIcon className="mx-auto h-12 w-12 text-gray-400" />
              <h3 className="mt-2 text-sm font-medium text-gray-900">No recent communications</h3>
              <p className="mt-1 text-sm text-gray-500">
                Start a conversation with your industry partners.
              </p>
              <div className="mt-6">
                <button 
                  onClick={handleStartNewConversation}
                  className="btn-primary"
                >
                  Start New Conversation
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Add Partner Modal */}
      {showAddPartnerModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Add New Partner</h3>
              <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter company name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Industry</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter industry"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Contact Person</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter contact person name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Email</label>
                <input 
                  type="email" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter email address"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button 
                  onClick={closeModals}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    toast.success('New partner added successfully!');
                    closeModals();
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Add Partner
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Schedule Meeting Modal */}
      {showScheduleMeetingModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">
                {selectedMeeting ? 'Reschedule Meeting' : 'Schedule Meeting'}
              </h3>
              <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Title</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedMeeting?.title || ''}
                  placeholder="Enter meeting title"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Company</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option value="">Select company</option>
                  {companies.map(company => (
                    <option key={company.id} value={company.name}>
                      {company.name}
                    </option>
                  ))}
                </select>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Date</label>
                  <input 
                    type="date" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    defaultValue={selectedMeeting?.date || ''}
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Time</label>
                  <input 
                    type="time" 
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                    defaultValue={selectedMeeting?.time || ''}
                  />
                </div>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Meeting Type</label>
                <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                  <option value="video">Video Call</option>
                  <option value="phone">Phone Call</option>
                  <option value="in-person">In-Person</option>
                </select>
              </div>
              <div className="flex space-x-3 pt-4">
                <button 
                  onClick={closeModals}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    toast.success(selectedMeeting ? 'Meeting rescheduled successfully!' : 'Meeting scheduled successfully!');
                    closeModals();
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {selectedMeeting ? 'Reschedule' : 'Schedule'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Message Modal */}
      {showMessageModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">
                {selectedCompany ? `Message ${selectedCompany.name}` : 'Start New Conversation'}
              </h3>
              <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              {!selectedCompany && (
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-1">Select Company</label>
                  <select className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500">
                    <option value="">Select company</option>
                    {companies.map(company => (
                      <option key={company.id} value={company.name}>
                        {company.name}
                      </option>
                    ))}
                  </select>
                </div>
              )}
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Subject</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter message subject"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Message</label>
                <textarea 
                  rows={4}
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  placeholder="Enter your message"
                />
              </div>
              <div className="flex space-x-3 pt-4">
                <button 
                  onClick={closeModals}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={() => {
                    toast.success('Message sent successfully!');
                    closeModals();
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  Send Message
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Meeting Details Modal */}
      {showMeetingDetailsModal && selectedMeeting && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Meeting Details</h3>
              <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="text-3xl">{getTypeIcon(selectedMeeting.type)}</div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{selectedMeeting.title}</h4>
                  <p className="text-gray-600">{selectedMeeting.company}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Date</p>
                  <p className="font-medium">{selectedMeeting.date}</p>
                </div>
                <div>
                  <p className="text-gray-500">Time</p>
                  <p className="font-medium">{selectedMeeting.time}</p>
                </div>
                <div>
                  <p className="text-gray-500">Duration</p>
                  <p className="font-medium">{selectedMeeting.duration}</p>
                </div>
                <div>
                  <p className="text-gray-500">Type</p>
                  <p className="font-medium capitalize">{selectedMeeting.type}</p>
                </div>
                <div>
                  <p className="text-gray-500">Status</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedMeeting.status)}`}>
                    {selectedMeeting.status.toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-gray-500">Attendees</p>
                  <p className="font-medium">{selectedMeeting.attendees.length} people</p>
                </div>
              </div>
              <div>
                <p className="text-gray-500 text-sm mb-2">Attendees:</p>
                <div className="text-sm text-gray-700">
                  {selectedMeeting.attendees.join(', ')}
                </div>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default Collaboration;
