import React from 'react';
import { 
  CheckCircleIcon, 
  ExclamationTriangleIcon, 
  InformationCircleIcon, 
  XCircleIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const Alert = ({ 
  type = 'info', 
  title, 
  message, 
  onClose, 
  showIcon = true,
  className = ''
}) => {
  const getAlertConfig = (type) => {
    switch (type) {
      case 'success':
        return {
          icon: CheckCircleIcon,
          className: 'alert-success',
          iconColor: 'text-green-600',
          bgColor: 'bg-green-50',
          borderColor: 'border-green-400'
        };
      case 'warning':
        return {
          icon: ExclamationTriangleIcon,
          className: 'alert-warning',
          iconColor: 'text-yellow-600',
          bgColor: 'bg-yellow-50',
          borderColor: 'border-yellow-400'
        };
      case 'error':
        return {
          icon: XCircleIcon,
          className: 'alert-error',
          iconColor: 'text-red-600',
          bgColor: 'bg-red-50',
          borderColor: 'border-red-400'
        };
      case 'info':
      default:
        return {
          icon: InformationCircleIcon,
          className: 'alert-info',
          iconColor: 'text-blue-600',
          bgColor: 'bg-blue-50',
          borderColor: 'border-blue-400'
        };
    }
  };

  const config = getAlertConfig(type);
  const Icon = config.icon;

  return (
    <div className={`alert ${config.className} ${className} relative`}>
      <div className="flex items-start">
        {showIcon && (
          <div className="flex-shrink-0">
            <Icon className={`h-6 w-6 ${config.iconColor}`} />
          </div>
        )}
        <div className="ml-3 flex-1">
          {title && (
            <h3 className="text-sm font-semibold mb-1">
              {title}
            </h3>
          )}
          <div className="text-sm">
            {message}
          </div>
        </div>
        {onClose && (
          <div className="ml-auto pl-3">
            <button
              onClick={onClose}
              className="inline-flex rounded-md p-1.5 hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-gray-500"
            >
              <XMarkIcon className="h-5 w-5 text-gray-400" />
            </button>
          </div>
        )}
      </div>
    </div>
  );
};

export default Alert;
