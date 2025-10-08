import React from 'react';

const ProgressBar = ({ 
  progress, 
  size = 'md', 
  showLabel = true, 
  label, 
  color = 'blue',
  animated = true,
  className = ''
}) => {
  const sizeClasses = {
    sm: 'h-2',
    md: 'h-3',
    lg: 'h-4',
    xl: 'h-6'
  };

  const colorClasses = {
    blue: 'bg-gradient-to-r from-blue-500 to-indigo-500',
    green: 'bg-gradient-to-r from-green-500 to-emerald-500',
    yellow: 'bg-gradient-to-r from-yellow-500 to-orange-500',
    red: 'bg-gradient-to-r from-red-500 to-pink-500',
    purple: 'bg-gradient-to-r from-purple-500 to-violet-500',
    gray: 'bg-gradient-to-r from-gray-500 to-gray-600'
  };

  const progressValue = Math.min(Math.max(progress, 0), 100);

  return (
    <div className={`w-full ${className}`}>
      {showLabel && label && (
        <div className="flex justify-between items-center mb-2">
          <span className="text-sm font-medium text-gray-700">{label}</span>
          <span className="text-sm font-semibold text-gray-900">{progressValue}%</span>
        </div>
      )}
      <div className={`progress-bar ${sizeClasses[size]}`}>
        <div
          className={`progress-fill ${colorClasses[color]} ${animated ? 'transition-all duration-500 ease-out' : ''}`}
          style={{ width: `${progressValue}%` }}
        />
      </div>
    </div>
  );
};

export default ProgressBar;
