import React from 'react';

const StatusBadge = ({ status, size = 'sm', showIcon = false }) => {
  const getStatusConfig = (status) => {
    switch (status) {
      case 'applied':
        return {
          label: 'Applied',
          className: 'status-applied',
          icon: '📝'
        };
      case 'waitlist':
        return {
          label: 'Waitlist',
          className: 'status-waitlist',
          icon: '⏳'
        };
      case 'quiz':
        return {
          label: 'Quiz',
          className: 'status-quiz',
          icon: '📊'
        };
      case 'shortlisted':
        return {
          label: 'Shortlisted',
          className: 'status-shortlisted',
          icon: '✅'
        };
      case 'offer':
        return {
          label: 'Offer',
          className: 'status-offer',
          icon: '🎉'
        };
      case 'active':
        return {
          label: 'Active',
          className: 'status-active',
          icon: '🚀'
        };
      case 'completed':
        return {
          label: 'Completed',
          className: 'status-completed',
          icon: '🏆'
        };
      case 'rejected':
        return {
          label: 'Rejected',
          className: 'status-rejected',
          icon: '❌'
        };
      default:
        return {
          label: status,
          className: 'bg-gray-100 text-gray-800',
          icon: '📄'
        };
    }
  };

  const config = getStatusConfig(status);
  const sizeClass = size === 'sm' ? 'text-xs px-3 py-1.5' : 'text-sm px-4 py-2';

  return (
    <span className={`status-badge ${config.className} ${sizeClass} flex items-center space-x-1`}>
      {showIcon && <span className="text-xs">{config.icon}</span>}
      <span className="font-semibold">{config.label}</span>
    </span>
  );
};

export default StatusBadge;
