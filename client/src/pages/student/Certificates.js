import React, { useState } from 'react';
import { 
  DocumentTextIcon, 
  ArrowDownTrayIcon,
  EyeIcon,
  ShareIcon,
  PlusIcon,
  CheckCircleIcon,
  ClockIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

const Certificates = () => {
  const [filterStatus, setFilterStatus] = useState('all');
  const [filterType, setFilterType] = useState('all');

  // Mock data for demonstration - Only internship certificates
  const certificates = [
    {
      id: 1,
      title: 'Machine Learning Fundamentals',
      issuer: 'TechCorp Solutions',
      internshipStartDate: '2024-01-15',
      internshipEndDate: '2024-07-15',
      status: 'completed',
      type: 'Internship Completion',
      description: 'Certificate for successful completion of 6-month internship in Machine Learning',
      downloadUrl: '/certificates/ml-fundamentals.pdf',
      verificationCode: 'TC-ML-2024-001'
    },
    {
      id: 2,
      title: 'Data Science Internship',
      issuer: 'DataTech Inc',
      internshipStartDate: '2024-01-20',
      internshipEndDate: '2024-07-20',
      status: 'pending',
      type: 'Internship Completion',
      description: 'Certificate for data science internship completion',
      downloadUrl: null,
      verificationCode: 'DT-DS-2024-002'
    }
  ];

  const filteredCertificates = certificates.filter(cert => {
    const statusMatch = filterStatus === 'all' || cert.status === filterStatus;
    return statusMatch;
  });

  const getStatusColor = (status) => {
    switch (status) {
      case 'completed': return 'text-green-600 bg-green-100';
      case 'pending': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusIcon = (status) => {
    switch (status) {
      case 'completed': return <CheckCircleIcon className="h-5 w-5" />;
      case 'pending': return <ClockIcon className="h-5 w-5" />;
      default: return <ClockIcon className="h-5 w-5" />;
    }
  };

  const handleDownload = (certificate) => {
    if (certificate.downloadUrl) {
      // Handle certificate download
      console.log('Downloading certificate:', certificate.title);
      // In a real app, this would trigger the download
      alert(`Downloading ${certificate.title}...`);
    } else {
      alert('Certificate is not yet available for download.');
    }
  };

  const handleShare = (certificate) => {
    // Handle certificate sharing
    console.log('Sharing certificate:', certificate.title);
    if (navigator.share) {
      navigator.share({
        title: certificate.title,
        text: `Check out my certificate: ${certificate.title}`,
        url: window.location.href
      });
    } else {
      // Fallback for browsers that don't support Web Share API
      navigator.clipboard.writeText(`${certificate.title} - ${certificate.verificationCode}`);
      alert('Certificate link copied to clipboard!');
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Internship Certificates</h1>
        <p className="text-gray-600">Track your internship certificates and achievements</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">1</div>
          <div className="text-sm text-gray-600">Completed</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-yellow-600 mb-2">1</div>
          <div className="text-sm text-gray-600">Pending</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">2</div>
          <div className="text-sm text-gray-600">Total Internships</div>
        </div>
      </div>

      {/* Filter */}
      <div className="card">
        <div className="flex items-center space-x-4">
          <label className="text-sm font-medium text-gray-700">Filter by Status:</label>
          <select
            value={filterStatus}
            onChange={(e) => setFilterStatus(e.target.value)}
            className="dropdown-selector"
          >
            <option value="all">All Internships</option>
            <option value="completed">Completed</option>
            <option value="pending">Pending</option>
          </select>
        </div>
      </div>

      {/* Certificates List */}
      <div className="space-y-4">
        {filteredCertificates.map((certificate) => (
          <div key={certificate.id} className="card">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
                  <DocumentTextIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{certificate.title}</h3>
                  <p className="text-sm text-gray-600">{certificate.issuer}</p>
                  <p className="text-sm text-gray-500">{certificate.type}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Internship Start Date</p>
                  <p className="text-sm font-medium text-gray-900">{certificate.internshipStartDate}</p>
                </div>
                
                <div className="text-center">
                  <p className="text-sm text-gray-600">Internship End Date</p>
                  <p className="text-sm font-medium text-gray-900">{certificate.internshipEndDate}</p>
                </div>
                
                <div className="text-center">
                  <p className="text-sm text-gray-600">Verification Code</p>
                  <p className="text-sm font-medium text-gray-900">{certificate.verificationCode}</p>
                </div>
                
                <div className={`px-3 py-1 rounded-full text-sm font-medium flex items-center space-x-1 ${getStatusColor(certificate.status)}`}>
                  {getStatusIcon(certificate.status)}
                  <span>{certificate.status.toUpperCase()}</span>
                </div>
                
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleDownload(certificate)}
                    className="btn-secondary px-3 py-2 text-sm"
                    disabled={!certificate.downloadUrl}
                  >
                    <ArrowDownTrayIcon className="h-4 w-4 mr-1" />
                    Download
                  </button>
                  <button className="btn-secondary px-3 py-2 text-sm">
                    <EyeIcon className="h-4 w-4 mr-1" />
                    View
                  </button>
                  <button 
                    onClick={() => handleShare(certificate)}
                    className="btn-secondary px-3 py-2 text-sm"
                  >
                    <ShareIcon className="h-4 w-4 mr-1" />
                    Share
                  </button>
                </div>
              </div>
            </div>
            
            <div className="mt-4 pt-4 border-t border-gray-200">
              <p className="text-sm text-gray-600">{certificate.description}</p>
            </div>
          </div>
        ))}
      </div>

      {filteredCertificates.length === 0 && (
        <div className="text-center py-12">
          <DocumentTextIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No certificates found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your filter criteria or request a new certificate.
          </p>
        </div>
      )}

      {/* Certificate Verification */}
      <div className="card bg-blue-50 border-blue-200">
        <h2 className="text-lg font-semibold text-blue-900 mb-4">Certificate Verification</h2>
        <p className="text-blue-800 mb-4">
          Verify the authenticity of any certificate using the verification code.
        </p>
        <div className="flex space-x-4">
          <input
            type="text"
            placeholder="Enter verification code..."
            className="input-field flex-1"
          />
          <button className="btn-primary">
            Verify Certificate
          </button>
        </div>
      </div>
    </div>
  );
};

export default Certificates;
