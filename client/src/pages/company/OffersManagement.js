import React, { useState, useEffect } from 'react';
import { 
  DocumentTextIcon, 
  CheckCircleIcon, 
  XCircleIcon,
  ClockIcon,
  UserIcon,
  CurrencyDollarIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

const OffersManagement = () => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [searchTerm, setSearchTerm] = useState('');
  const [showCreateModal, setShowCreateModal] = useState(false);
  const [showDetailsModal, setShowDetailsModal] = useState(false);
  const [selectedOffer, setSelectedOffer] = useState(null);
  // Initialize offers from localStorage or default data
  const [offers, setOffers] = useState(() => {
    const savedOffers = localStorage.getItem('companyOffers');
    if (savedOffers) {
      return JSON.parse(savedOffers);
    }
    // Default offers if none saved
    return [
      {
        id: 1,
        candidate: 'John Doe',
        position: 'Frontend Developer Intern',
        salary: '₹15,000/month',
        startDate: '2024-02-01',
        duration: '6 months',
        status: 'pending',
        sentDate: '2024-01-15',
        responseDeadline: '2024-01-25'
      },
      {
        id: 2,
        candidate: 'Jane Smith',
        position: 'Backend Developer Intern',
        salary: '₹18,000/month',
        startDate: '2024-02-15',
        duration: '6 months',
        status: 'accepted',
        sentDate: '2024-01-10',
        responseDeadline: '2024-01-20'
      },
      {
        id: 3,
        candidate: 'Alex Brown',
        position: 'Data Science Intern',
        salary: '₹20,000/month',
        startDate: '2024-03-01',
        duration: '8 months',
        status: 'declined',
        sentDate: '2024-01-12',
        responseDeadline: '2024-01-22'
      }
    ];
  });

  // Save offers to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('companyOffers', JSON.stringify(offers));
  }, [offers]);

  const filteredOffers = offers.filter(offer => {
    const matchesSearch = offer.candidate.toLowerCase().includes(searchTerm.toLowerCase()) ||
                          offer.position.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesStatus = filterStatus === 'all' || offer.status === filterStatus;
    return matchesSearch && matchesStatus;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'accepted': return 'text-green-600 bg-green-100';
      case 'declined': return 'text-red-600 bg-red-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      case 'expired': return 'text-gray-600 bg-gray-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'accepted': return <CheckCircleIcon className="h-5 w-5" />;
      case 'declined': return <XCircleIcon className="h-5 w-5" />;
      case 'pending': return <ClockIcon className="h-5 w-5" />;
      default: return <ClockIcon className="h-5 w-5" />;
    }
  };

  // Calculate dynamic statistics
  const statistics = {
    pending: offers.filter(offer => offer.status === 'pending').length,
    accepted: offers.filter(offer => offer.status === 'accepted').length,
    declined: offers.filter(offer => offer.status === 'declined').length,
    expired: offers.filter(offer => offer.status === 'expired').length,
    total: offers.length
  };

  // Handler functions
  const handleCreateOffer = () => {
    setShowCreateModal(true);
  };

  const handleAcceptOffer = (offerId) => {
    setOffers(prevOffers => 
      prevOffers.map(offer => 
        offer.id === offerId 
          ? { ...offer, status: 'accepted' }
          : offer
      )
    );
    console.log(`Offer ${offerId} accepted! Status updated and saved to localStorage.`);
  };

  const handleDeclineOffer = (offerId) => {
    setOffers(prevOffers => 
      prevOffers.map(offer => 
        offer.id === offerId 
          ? { ...offer, status: 'declined' }
          : offer
      )
    );
    console.log(`Offer ${offerId} declined! Status updated and saved to localStorage.`);
  };

  const handleViewDetails = (offer) => {
    setSelectedOffer(offer);
    setShowDetailsModal(true);
  };

  const handleCloseModals = () => {
    setShowCreateModal(false);
    setShowDetailsModal(false);
    setSelectedOffer(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Offer Management</h1>
        <p className="text-gray-600">Manage internship offers and candidate responses</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-yellow-600 mb-2">{statistics.pending}</div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">{statistics.accepted}</div>
          <div className="text-sm text-gray-600">Accepted</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-red-600 mb-2">{statistics.declined}</div>
          <div className="text-sm text-gray-600">Declined</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">{statistics.total}</div>
          <div className="text-sm text-gray-600">Total Offers</div>
        </div>
      </div>

      {/* Search and Filter */}
      <div className="card">
        <div className="flex flex-col md:flex-row gap-4">
          <div className="flex-1">
            <input
              type="text"
              placeholder="Search offers..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="input-field w-full"
            />
          </div>
          <div>
            <select
              value={filterStatus}
              onChange={(e) => setFilterStatus(e.target.value)}
              className="dropdown-selector"
            >
              <option value="all">All Status ({statistics.total})</option>
              <option value="pending">Pending ({statistics.pending})</option>
              <option value="accepted">Accepted ({statistics.accepted})</option>
              <option value="declined">Declined ({statistics.declined})</option>
              <option value="expired">Expired ({statistics.expired})</option>
            </select>
          </div>
          <div>
            <button 
              onClick={handleCreateOffer}
              className="btn-primary"
            >
              Create New Offer
            </button>
          </div>
        </div>
      </div>

      {/* Offers List */}
      <div className="space-y-4">
        {filteredOffers.map((offer) => (
          <div key={offer.id} className="card">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-green-500 to-emerald-500 rounded-full flex items-center justify-center">
                  <DocumentTextIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{offer.candidate}</h3>
                  <p className="text-sm text-gray-600">{offer.position}</p>
                  <div className="flex items-center space-x-4 text-sm text-gray-500 mt-1">
                    <div className="flex items-center">
                      <CurrencyDollarIcon className="h-4 w-4 mr-1" />
                      <span>{offer.salary}</span>
                    </div>
                    <div className="flex items-center">
                      <CalendarIcon className="h-4 w-4 mr-1" />
                      <span>Start: {offer.startDate}</span>
                    </div>
                    <span>Duration: {offer.duration}</span>
                  </div>
                </div>
              </div>
              
              <div className="flex items-center space-x-4">
                <div className="text-right">
                  <p className="text-sm text-gray-600">Sent: {offer.sentDate}</p>
                  <p className="text-sm text-gray-500">Deadline: {offer.responseDeadline}</p>
                </div>
                
                <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(offer.status)}`}>
                  {getStatusIcon(offer.status)}
                  <span>{offer.status.toUpperCase()}</span>
                </div>
                
                <div className="flex space-x-2">
                  {offer.status === 'pending' && (
                    <>
                      <button 
                        onClick={() => handleAcceptOffer(offer.id)}
                        className="btn-success px-3 py-2 text-sm"
                      >
                        <CheckCircleIcon className="h-4 w-4 mr-1" />
                        Accept
                      </button>
                      <button 
                        onClick={() => handleDeclineOffer(offer.id)}
                        className="btn-danger px-3 py-2 text-sm"
                      >
                        <XCircleIcon className="h-4 w-4 mr-1" />
                        Decline
                      </button>
                    </>
                  )}
                  <button 
                    onClick={() => handleViewDetails(offer)}
                    className="btn-secondary px-3 py-2 text-sm"
                  >
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredOffers.length === 0 && (
        <div className="text-center py-12">
          <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No offers found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search or create a new offer.
          </p>
        </div>
      )}

      {/* Create Offer Modal */}
      {showCreateModal && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-md">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Create New Offer</h3>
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
                      Salary
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., ₹15,000/month"
                    />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700 mb-2">
                      Duration
                    </label>
                    <input
                      type="text"
                      className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                      placeholder="e.g., 6 months"
                    />
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Start Date
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
                  />
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Response Deadline
                  </label>
                  <input
                    type="date"
                    className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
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
                    alert('Offer created successfully!');
                    handleCloseModals();
                  }}
                  className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                >
                  Create Offer
                </button>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* View Details Modal */}
      {showDetailsModal && selectedOffer && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="bg-white rounded-lg shadow-xl w-full max-w-lg">
            <div className="p-6">
              <div className="flex justify-between items-center mb-4">
                <h3 className="text-lg font-bold text-gray-900">Offer Details</h3>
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
                    <p className="text-gray-900">{selectedOffer.candidate}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Position</label>
                    <p className="text-gray-900">{selectedOffer.position}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Salary</label>
                    <p className="text-gray-900">{selectedOffer.salary}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Duration</label>
                    <p className="text-gray-900">{selectedOffer.duration}</p>
                  </div>
                </div>
                <div className="grid grid-cols-2 gap-4">
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Start Date</label>
                    <p className="text-gray-900">{selectedOffer.startDate}</p>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-gray-700">Response Deadline</label>
                    <p className="text-gray-900">{selectedOffer.responseDeadline}</p>
                  </div>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Offer Sent</label>
                  <p className="text-gray-900">{selectedOffer.sentDate}</p>
                </div>
                <div>
                  <label className="block text-sm font-medium text-gray-700">Status</label>
                  <span className={`inline-block px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(selectedOffer.status)}`}>
                    {selectedOffer.status.toUpperCase()}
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

export default OffersManagement;
