import React from 'react';

const StatCard = ({ 
  title, 
  value, 
  icon: Icon, 
  color = 'blue',
  trend,
  subtitle,
  className = ''
}) => {
  const colorClasses = {
    blue: {
      bg: 'from-blue-100 to-indigo-100',
      text: 'text-blue-600',
      icon: 'text-blue-600'
    },
    green: {
      bg: 'from-green-100 to-emerald-100',
      text: 'text-green-600',
      icon: 'text-green-600'
    },
    purple: {
      bg: 'from-purple-100 to-violet-100',
      text: 'text-purple-600',
      icon: 'text-purple-600'
    },
    yellow: {
      bg: 'from-yellow-100 to-orange-100',
      text: 'text-yellow-600',
      icon: 'text-yellow-600'
    },
    red: {
      bg: 'from-red-100 to-pink-100',
      text: 'text-red-600',
      icon: 'text-red-600'
    },
    indigo: {
      bg: 'from-indigo-100 to-blue-100',
      text: 'text-indigo-600',
      icon: 'text-indigo-600'
    }
  };

  const colors = colorClasses[color] || colorClasses.blue;

  return (
    <div className={`stat-card ${className}`}>
      <div className="flex items-center">
        <div className={`stat-icon bg-gradient-to-br ${colors.bg}`}>
          <Icon className={`h-6 w-6 ${colors.icon}`} />
        </div>
        <div className="ml-4 flex-1">
          <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">
            {title}
          </p>
          <div className="flex items-baseline">
            <p className="text-3xl font-bold text-gray-900">{value}</p>
            {trend && (
              <span className={`ml-2 text-sm font-medium ${trend > 0 ? 'text-green-600' : 'text-red-600'}`}>
                {trend > 0 ? '+' : ''}{trend}%
              </span>
            )}
          </div>
          {subtitle && (
            <p className="text-sm text-gray-500 mt-1">{subtitle}</p>
          )}
        </div>
      </div>
    </div>
  );
};

export default StatCard;
