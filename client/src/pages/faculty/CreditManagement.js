import React, { useState } from 'react';
import { 
  AcademicCapIcon, 
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  UserGroupIcon,
  ChartBarIcon,
  XMarkIcon,
  EyeIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const CreditManagement = () => {
  const [activeTab, setActiveTab] = useState('overview');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [selectedRequest, setSelectedRequest] = useState(null);
  const [actionType, setActionType] = useState('');

  // Mock data for demonstration
  const creditSummary = {
    totalCredits: 150,
    assignedCredits: 120,
    availableCredits: 30,
    pendingApprovals: 5
  };

  const [creditRequests, setCreditRequests] = useState([
    {
      id: 1,
      student: 'John Doe',
      course: 'Computer Science',
      internship: 'TechCorp Solutions',
      credits: 6,
      status: 'pending',
      submittedDate: '2024-01-15',
      duration: '6 months',
      supervisor: 'Dr. Sarah Wilson'
    },
    {
      id: 2,
      student: 'Jane Smith',
      course: 'Information Technology',
      internship: 'DataTech Inc',
      credits: 4,
      status: 'approved',
      submittedDate: '2024-01-10',
      duration: '4 months',
      supervisor: 'Prof. Mike Johnson'
    },
    {
      id: 3,
      student: 'Alex Brown',
      course: 'Software Engineering',
      internship: 'CloudSoft Ltd',
      credits: 8,
      status: 'rejected',
      submittedDate: '2024-01-08',
      duration: '8 months',
      supervisor: 'Dr. Lisa Chen'
    }
  ]);

  const getStatusColor = (status) => {
    switch (status) {
      case 'approved': return 'text-green-600 bg-green-100';
      case 'rejected': return 'text-red-600 bg-red-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'approved': return <CheckCircleIcon className="h-5 w-5" />;
      case 'rejected': return <ExclamationTriangleIcon className="h-5 w-5" />;
      case 'pending': return <ClockIcon className="h-5 w-5" />;
      default: return <ClockIcon className="h-5 w-5" />;
    }
  };

  // Handler functions
  const handleCreateCreditRequest = () => {
    setShowCreateModal(true);
  };

  const handleViewDetails = (request) => {
    setSelectedRequest(request);
    setShowDetailsModal(true);
  };

  const handleApprove = (request) => {
    setSelectedRequest(request);
    setActionType('approve');
    setShowConfirmModal(true);
  };

  const handleReject = (request) => {
    setSelectedRequest(request);
    setActionType('reject');
    setShowConfirmModal(true);
  };

  const handleEdit = (request) => {
    setSelectedRequest(request);
    setShowCreateModal(true);
  };

  const handleDelete = (request) => {
    setSelectedRequest(request);
    setActionType('delete');
    setShowConfirmModal(true);
  };

  const confirmAction = () => {
    if (selectedRequest && actionType) {
      if (actionType === 'approve') {
        setCreditRequests(prev => prev.map(req => 
          req.id === selectedRequest.id 
            ? { ...req, status: 'approved' }
            : req
        ));
        toast.success(`Credit request for ${selectedRequest.student} has been approved!`);
      } else if (actionType === 'reject') {
        setCreditRequests(prev => prev.map(req => 
          req.id === selectedRequest.id 
            ? { ...req, status: 'rejected' }
            : req
        ));
        toast.error(`Credit request for ${selectedRequest.student} has been rejected.`);
      } else if (actionType === 'delete') {
        setCreditRequests(prev => prev.filter(req => req.id !== selectedRequest.id));
        toast.success(`Credit request for ${selectedRequest.student} has been deleted.`);
      }
    }
    closeModals();
  };

  const closeModals = () => {
    setShowCreateModal(false);
    setShowDetailsModal(false);
    setShowConfirmModal(false);
    setSelectedRequest(null);
    setActionType('');
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Credit Management</h1>
        <p className="text-gray-600">Manage academic credits for student internships</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'overview', name: 'Overview', icon: ChartBarIcon },
            { id: 'requests', name: 'Credit Requests', icon: AcademicCapIcon },
            { id: 'students', name: 'Student Credits', icon: UserGroupIcon }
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

      {/* Overview Tab */}
      {activeTab === 'overview' && (
        <div className="space-y-6">
          {/* Credit Summary */}
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <div className="card text-center">
              <div className="text-3xl font-bold text-blue-600 mb-2">{creditSummary.totalCredits}</div>
              <div className="text-sm text-gray-600">Total Credits</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-green-600 mb-2">{creditSummary.assignedCredits}</div>
              <div className="text-sm text-gray-600">Assigned Credits</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-purple-600 mb-2">{creditSummary.availableCredits}</div>
              <div className="text-sm text-gray-600">Available Credits</div>
            </div>
            <div className="card text-center">
              <div className="text-3xl font-bold text-yellow-600 mb-2">{creditSummary.pendingApprovals}</div>
              <div className="text-sm text-gray-600">Pending Approvals</div>
            </div>
          </div>

          {/* Credit Distribution Chart */}
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Credit Distribution</h2>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Assigned Credits</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-green-500 h-2 rounded-full"
                      style={{ width: `${(creditSummary.assignedCredits / creditSummary.totalCredits) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{creditSummary.assignedCredits}</span>
                </div>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Available Credits</span>
                <div className="flex items-center space-x-2">
                  <div className="w-32 bg-gray-200 rounded-full h-2">
                    <div 
                      className="bg-blue-500 h-2 rounded-full"
                      style={{ width: `${(creditSummary.availableCredits / creditSummary.totalCredits) * 100}%` }}
                    ></div>
                  </div>
                  <span className="text-sm font-medium text-gray-900">{creditSummary.availableCredits}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Credit Requests Tab */}
      {activeTab === 'requests' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Credit Requests</h2>
            <button 
              onClick={handleCreateCreditRequest}
              className="btn-primary"
            >
              <PlusIcon className="h-4 w-4 mr-2" />
              Create Credit Request
            </button>
          </div>

          <div className="space-y-4">
            {creditRequests.map((request) => (
              <div key={request.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex items-center space-x-4">
                    <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                      <AcademicCapIcon className="h-6 w-6 text-white" />
                    </div>
                    <div>
                      <h3 className="font-semibold text-gray-900">{request.student}</h3>
                      <p className="text-sm text-gray-600">{request.course}</p>
                      <p className="text-sm text-gray-500">{request.internship}</p>
                    </div>
                  </div>
                  
                  <div className="flex items-center space-x-6">
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Credits</p>
                      <p className="text-lg font-bold text-gray-900">{request.credits}</p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Duration</p>
                      <p className="text-sm font-medium text-gray-900">{request.duration}</p>
                    </div>
                    
                    <div className="text-center">
                      <p className="text-sm text-gray-600">Supervisor</p>
                      <p className="text-sm font-medium text-gray-900">{request.supervisor}</p>
                    </div>
                    
                    <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(request.status)}`}>
                      {getStatusIcon(request.status)}
                      <span>{request.status.toUpperCase()}</span>
                    </div>
                    
                    <div className="flex space-x-2">
                      {request.status === 'pending' && (
                        <>
                          <button 
                            onClick={() => handleApprove(request)}
                            className="btn-success px-3 py-2 text-sm"
                          >
                            <CheckCircleIcon className="h-4 w-4 mr-1" />
                            Approve
                          </button>
                          <button 
                            onClick={() => handleReject(request)}
                            className="btn-danger px-3 py-2 text-sm"
                          >
                            <ExclamationTriangleIcon className="h-4 w-4 mr-1" />
                            Reject
                          </button>
                        </>
                      )}
                      <button 
                        onClick={() => handleViewDetails(request)}
                        className="btn-secondary px-3 py-2 text-sm"
                      >
                        <EyeIcon className="h-4 w-4 mr-1" />
                        View Details
                      </button>
                    </div>
                  </div>
                </div>
                
                <div className="mt-4 pt-4 border-t border-gray-200">
                  <div className="flex items-center justify-between text-sm text-gray-600">
                    <span>Submitted: {request.submittedDate}</span>
                    <span>Request ID: #{request.id}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Student Credits Tab */}
      {activeTab === 'students' && (
        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-gray-900">Student Credit Records</h2>
          
          <div className="card">
            <div className="overflow-x-auto">
              <table className="min-w-full divide-y divide-gray-200">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Student
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Course
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Internship
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Credits
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Status
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-medium text-gray-500 uppercase tracking-wider">
                      Actions
                    </th>
                  </tr>
                </thead>
                <tbody className="bg-white divide-y divide-gray-200">
                  {creditRequests.map((request) => (
                    <tr key={request.id} className="hover:bg-gray-50">
                      <td className="px-6 py-4 whitespace-nowrap">
                        <div className="flex items-center">
                          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mr-3">
                            <AcademicCapIcon className="h-5 w-5 text-white" />
                          </div>
                          <div>
                            <div className="text-sm font-medium text-gray-900">{request.student}</div>
                            <div className="text-sm text-gray-500">{request.supervisor}</div>
                          </div>
                        </div>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {request.course}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-900">
                        {request.internship}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium text-gray-900">
                        {request.credits}
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap">
                        <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(request.status)}`}>
                          {request.status.toUpperCase()}
                        </span>
                      </td>
                      <td className="px-6 py-4 whitespace-nowrap text-sm font-medium">
                        <button 
                          onClick={() => handleEdit(request)}
                          className="text-blue-600 hover:text-blue-900 mr-3"
                        >
                          Edit
                        </button>
                        <button 
                          onClick={() => handleDelete(request)}
                          className="text-red-600 hover:text-red-900"
                        >
                          Delete
                        </button>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        </div>
      )}

      {/* Create/Edit Credit Request Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">
                {selectedRequest ? 'Edit Credit Request' : 'Create Credit Request'}
              </h3>
              <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Student Name</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedRequest?.student || ''}
                  placeholder="Enter student name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Course</label>
                <input 
                  type="text" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedRequest?.course || ''}
                  placeholder="Enter course name"
                />
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-1">Credits</label>
                <input 
                  type="number" 
                  className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
                  defaultValue={selectedRequest?.credits || ''}
                  placeholder="Enter number of credits"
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
                    toast.success(selectedRequest ? 'Credit request updated successfully!' : 'Credit request created successfully!');
                    closeModals();
                  }}
                  className="flex-1 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700"
                >
                  {selectedRequest ? 'Update' : 'Create'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {showDetailsModal && selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Credit Request Details</h3>
              <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                  <AcademicCapIcon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{selectedRequest.student}</h4>
                  <p className="text-gray-600">{selectedRequest.course}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Internship</p>
                  <p className="font-medium">{selectedRequest.internship}</p>
                </div>
                <div>
                  <p className="text-gray-500">Credits</p>
                  <p className="font-medium">{selectedRequest.credits}</p>
                </div>
                <div>
                  <p className="text-gray-500">Duration</p>
                  <p className="font-medium">{selectedRequest.duration}</p>
                </div>
                <div>
                  <p className="text-gray-500">Supervisor</p>
                  <p className="font-medium">{selectedRequest.supervisor}</p>
                </div>
                <div>
                  <p className="text-gray-500">Status</p>
                  <span className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(selectedRequest.status)}`}>
                    {selectedRequest.status.toUpperCase()}
                  </span>
                </div>
                <div>
                  <p className="text-gray-500">Submitted</p>
                  <p className="font-medium">{selectedRequest.submittedDate}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && selectedRequest && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Confirm Action</h3>
              <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-3">
                {actionType === 'approve' && <CheckCircleIcon className="h-8 w-8 text-green-600" />}
                {actionType === 'reject' && <ExclamationTriangleIcon className="h-8 w-8 text-red-600" />}
                {actionType === 'delete' && <ExclamationTriangleIcon className="h-8 w-8 text-red-600" />}
                <div>
                  <p className="font-medium text-gray-900">
                    {actionType === 'approve' && `Approve credit request for ${selectedRequest.student}?`}
                    {actionType === 'reject' && `Reject credit request for ${selectedRequest.student}?`}
                    {actionType === 'delete' && `Delete credit request for ${selectedRequest.student}?`}
                  </p>
                  <p className="text-sm text-gray-600">
                    {actionType === 'approve' && 'This will approve the credit request and update the student\'s record.'}
                    {actionType === 'reject' && 'This will reject the credit request and notify the student.'}
                    {actionType === 'delete' && 'This action cannot be undone.'}
                  </p>
                </div>
              </div>
              <div className="flex space-x-3 pt-4">
                <button 
                  onClick={closeModals}
                  className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50"
                >
                  Cancel
                </button>
                <button 
                  onClick={confirmAction}
                  className={`flex-1 px-4 py-2 text-white rounded-lg ${
                    actionType === 'approve' ? 'bg-green-600 hover:bg-green-700' :
                    actionType === 'reject' ? 'bg-red-600 hover:bg-red-700' :
                    'bg-red-600 hover:bg-red-700'
                  }`}
                >
                  {actionType === 'approve' ? 'Approve' : actionType === 'reject' ? 'Reject' : 'Delete'}
                </button>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default CreditManagement;
