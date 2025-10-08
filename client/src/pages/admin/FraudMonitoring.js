import React, { useState } from 'react';
import { 
  ShieldExclamationIcon, 
  CheckCircleIcon,
  XCircleIcon,
  MagnifyingGlassIcon,
  EyeIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const FraudMonitoring = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [filterSeverity, setFilterSeverity] = useState('all');
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedAlert, setSelectedAlert] = useState(null);
  const [showConfirmModal, setShowConfirmModal] = useState(false);
  const [actionType, setActionType] = useState('');

  // Mock data for demonstration
  const fraudAlerts = [
    {
      id: 1,
      type: 'Duplicate Applications',
      severity: 'high',
      description: 'Multiple applications with similar content detected',
      user: 'John Doe',
      timestamp: '2024-01-15 10:30',
      status: 'pending',
      riskScore: 85
    },
    {
      id: 2,
      type: 'Suspicious Activity',
      severity: 'medium',
      description: 'Unusual login patterns detected',
      user: 'Jane Smith',
      timestamp: '2024-01-15 09:15',
      status: 'investigating',
      riskScore: 65
    },
    {
      id: 3,
      type: 'Fake Documents',
      severity: 'high',
      description: 'Potential fake academic certificates detected',
      user: 'Mike Johnson',
      timestamp: '2024-01-14 16:45',
      status: 'resolved',
      riskScore: 90
    }
  ];

  const [currentAlerts, setCurrentAlerts] = useState(fraudAlerts);

  const filteredAlerts = currentAlerts.filter(alert => {
    const matchesSearch = alert.type.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          alert.user.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesFilter = filterSeverity === 'all' || alert.severity === filterSeverity;
    return matchesSearch && matchesFilter;
  });

  // Handler functions
  const handleViewDetails = (alert) => {
    setSelectedAlert(alert);
    setShowDetailsModal(true);
  };

  const handleResolve = (alert) => {
    setSelectedAlert(alert);
    setActionType('resolve');
    setShowConfirmModal(true);
  };

  const handleInvestigate = (alert) => {
    setSelectedAlert(alert);
    setActionType('investigate');
    setShowConfirmModal(true);
  };

  const confirmAction = () => {
    if (selectedAlert && actionType) {
      setCurrentAlerts(prevAlerts => 
        prevAlerts.map(alert => 
          alert.id === selectedAlert.id 
            ? { ...alert, status: actionType === 'resolve' ? 'resolved' : 'investigating' }
            : alert
        )
      );
      
      toast.success(
        actionType === 'resolve' 
          ? `Fraud alert for ${selectedAlert.user} has been resolved!`
          : `Fraud alert for ${selectedAlert.user} is now under investigation.`
      );
    }
    closeModals();
  };

  const closeModals = () => {
    setShowDetailsModal(false);
    setShowConfirmModal(false);
    setSelectedAlert(null);
    setActionType('');
  };

  const getSeverityColor = (severity) => {
    switch (severity) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'low': return 'text-green-600 bg-green-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'resolved': return 'text-green-600 bg-green-100';
      case 'investigating': return 'text-blue-600 bg-blue-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Fraud Monitoring</h1>
        <p className="text-gray-600">Monitor and investigate potential fraudulent activities</p>
      </div>

      {/* Statistics Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">12</div>
          <div className="text-sm text-gray-600">High Risk Alerts</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-yellow-600 mb-2">8</div>
          <div className="text-sm text-gray-600">Medium Risk Alerts</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">45</div>
          <div className="text-sm text-gray-600">Resolved Cases</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">3</div>
          <div className="text-sm text-gray-600">Under Investigation</div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <div className="relative">
              <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search alerts..."
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                className="input-field pl-10 w-full"
              />
            </div>
          </div>
          <div>
            <select
              value={filterSeverity}
              onChange={(e) => setFilterSeverity(e.target.value)}
              className="dropdown-selector"
            >
              <option value="all">All Severity</option>
              <option value="high">High Risk</option>
              <option value="medium">Medium Risk</option>
              <option value="low">Low Risk</option>
            </select>
          </div>
        </div>
      </div>

      {/* Alerts List */}
      <div className="space-y-4">
        {filteredAlerts.map((alert) => (
          <div key={alert.id} className="card">
            <div className="flex items-start justify-between">
              <div className="flex items-start space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-red-500 to-pink-500 rounded-full flex items-center justify-center">
                  <ShieldExclamationIcon className="h-6 w-6 text-white" />
                </div>
                <div className="flex-1">
                  <div className="flex items-center space-x-2 mb-2">
                    <h3 className="font-semibold text-gray-900">{alert.type}</h3>
                    <div className={`px-2 py-1 rounded-full text-xs font-medium ${getSeverityColor(alert.severity)}`}>
                      {alert.severity.toUpperCase()}
                    </div>
                    <div className="text-sm text-gray-500">
                      Risk Score: {alert.riskScore}
                    </div>
                  </div>
                  <p className="text-gray-600 mb-2">{alert.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500">
                    <span>User: {alert.user}</span>
                    <span>Time: {alert.timestamp}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(alert.status)}`}>
                  {alert.status.charAt(0).toUpperCase() + alert.status.slice(1)}
                </div>
                
                <div className="flex space-x-2">
                  {alert.status === 'pending' && (
                    <>
                      <button 
                        onClick={() => handleResolve(alert)}
                        className="btn-success px-4 py-2 text-sm"
                      >
                        <CheckCircleIcon className="h-4 w-4 mr-1" />
                        Resolve
                      </button>
                      <button 
                        onClick={() => handleInvestigate(alert)}
                        className="btn-danger px-4 py-2 text-sm"
                      >
                        <XCircleIcon className="h-4 w-4 mr-1" />
                        Dismiss
                      </button>
                    </>
                  )}
                  <button 
                    onClick={() => handleViewDetails(alert)}
                    className="btn-secondary px-4 py-2 text-sm"
                  >
                    <EyeIcon className="h-4 w-4 mr-1" />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredAlerts.length === 0 && (
        <div className="text-center py-12">
          <ShieldExclamationIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No alerts found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search or filter criteria.
          </p>
        </div>
      )}

      {/* View Details Modal */}
      {showDetailsModal && selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">Fraud Alert Details</h3>
              <button
                onClick={closeModals}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div>
                <label className="block text-sm font-medium text-gray-700">Alert Type</label>
                <p className="text-sm text-gray-900">{selectedAlert.type}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">User</label>
                <p className="text-sm text-gray-900">{selectedAlert.user}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Severity</label>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getSeverityColor(selectedAlert.severity)}`}>
                  {selectedAlert.severity.toUpperCase()}
                </span>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Risk Score</label>
                <p className="text-sm text-gray-900">{selectedAlert.riskScore}/100</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Description</label>
                <p className="text-sm text-gray-900">{selectedAlert.description}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Timestamp</label>
                <p className="text-sm text-gray-900">{selectedAlert.timestamp}</p>
              </div>
              <div>
                <label className="block text-sm font-medium text-gray-700">Status</label>
                <span className={`inline-flex items-center px-2.5 py-0.5 rounded-full text-xs font-medium ${getStatusColor(selectedAlert.status)}`}>
                  {selectedAlert.status.charAt(0).toUpperCase() + selectedAlert.status.slice(1)}
                </span>
              </div>
            </div>
            <div className="mt-6 flex justify-end">
              <button
                onClick={closeModals}
                className="btn-secondary"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Confirmation Modal */}
      {showConfirmModal && selectedAlert && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50">
          <div className="bg-white rounded-lg p-6 max-w-md w-full mx-4">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-lg font-semibold text-gray-900">
                Confirm {actionType === 'resolve' ? 'Resolution' : 'Investigation'}
              </h3>
              <button
                onClick={closeModals}
                className="text-gray-400 hover:text-gray-600"
              >
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <p className="text-gray-600 mb-6">
              Are you sure you want to {actionType} the fraud alert for <strong>{selectedAlert.user}</strong>?
            </p>
            <div className="flex justify-end space-x-3">
              <button
                onClick={closeModals}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button
                onClick={confirmAction}
                className={actionType === 'resolve' ? 'btn-success' : 'btn-warning'}
              >
                {actionType === 'resolve' ? 'Resolve Alert' : 'Start Investigation'}
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default FraudMonitoring;
