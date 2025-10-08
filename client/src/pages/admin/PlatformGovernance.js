import React, { useState } from 'react';
import { 
  CogIcon, 
  ShieldCheckIcon, 
  UserGroupIcon,
  DocumentTextIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon
} from '@heroicons/react/24/outline';

const PlatformGovernance = () => {
  const [activeTab, setActiveTab] = useState('policies');

  const policies = [
    {
      id: 1,
      title: 'User Registration Policy',
      status: 'active',
      lastUpdated: '2024-01-10',
      description: 'Guidelines for user registration and verification process'
    },
    {
      id: 2,
      title: 'Content Moderation Policy',
      status: 'active',
      lastUpdated: '2024-01-08',
      description: 'Rules for content moderation and user behavior'
    },
    {
      id: 3,
      title: 'Data Privacy Policy',
      status: 'draft',
      lastUpdated: '2024-01-15',
      description: 'Updated data privacy and protection guidelines'
    }
  ];

  const complianceChecks = [
    {
      id: 1,
      name: 'GDPR Compliance',
      status: 'compliant',
      lastChecked: '2024-01-15',
      score: 95
    },
    {
      id: 2,
      name: 'Data Security Audit',
      status: 'compliant',
      lastChecked: '2024-01-12',
      score: 88
    },
    {
      id: 3,
      name: 'Accessibility Standards',
      status: 'warning',
      lastChecked: '2024-01-14',
      score: 72
    }
  ];

  const getStatusColor = (status) => {
    switch (status) {
      case 'active':
      case 'compliant':
        return 'text-green-600 bg-green-100';
      case 'draft':
      case 'warning':
        return 'text-yellow-600 bg-yellow-100';
      case 'inactive':
      case 'non-compliant':
        return 'text-red-600 bg-red-100';
      default:
        return 'text-gray-600 bg-gray-100';
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Platform Governance</h1>
        <p className="text-gray-600">Manage platform policies, compliance, and governance</p>
      </div>

      {/* Tabs */}
      <div className="border-b border-gray-200">
        <nav className="-mb-px flex space-x-8">
          {[
            { id: 'policies', name: 'Policies', icon: DocumentTextIcon },
            { id: 'compliance', name: 'Compliance', icon: ShieldCheckIcon },
            { id: 'settings', name: 'Settings', icon: CogIcon }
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

      {/* Policies Tab */}
      {activeTab === 'policies' && (
        <div className="space-y-6">
          <div className="flex justify-between items-center">
            <h2 className="text-lg font-semibold text-gray-900">Platform Policies</h2>
            <button className="btn-primary">
              Create New Policy
            </button>
          </div>

          <div className="space-y-4">
            {policies.map((policy) => (
              <div key={policy.id} className="card">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <div className="flex items-center space-x-3 mb-2">
                      <h3 className="font-semibold text-gray-900">{policy.title}</h3>
                      <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(policy.status)}`}>
                        {policy.status.toUpperCase()}
                      </div>
                    </div>
                    <p className="text-gray-600 mb-2">{policy.description}</p>
                    <p className="text-sm text-gray-500">Last updated: {policy.lastUpdated}</p>
                  </div>
                  <div className="flex space-x-2">
                    <button className="btn-secondary px-4 py-2 text-sm">
                      Edit
                    </button>
                    <button className="btn-primary px-4 py-2 text-sm">
                      View
                    </button>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Compliance Tab */}
      {activeTab === 'compliance' && (
        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-gray-900">Compliance Monitoring</h2>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {complianceChecks.map((check) => (
              <div key={check.id} className="card">
                <div className="flex items-center justify-between mb-4">
                  <h3 className="font-semibold text-gray-900">{check.name}</h3>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(check.status)}`}>
                    {check.status.toUpperCase()}
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex justify-between text-sm">
                    <span className="text-gray-600">Score</span>
                    <span className="font-medium">{check.score}%</span>
                  </div>
                  <div className="w-full bg-gray-200 rounded-full h-2">
                    <div 
                      className={`h-2 rounded-full ${
                        check.score >= 90 ? 'bg-green-500' : 
                        check.score >= 70 ? 'bg-yellow-500' : 'bg-red-500'
                      }`}
                      style={{ width: `${check.score}%` }}
                    ></div>
                  </div>
                  <p className="text-sm text-gray-500">Last checked: {check.lastChecked}</p>
                </div>
                <div className="mt-4">
                  <button className="btn-secondary w-full text-sm">
                    Run Check
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Settings Tab */}
      {activeTab === 'settings' && (
        <div className="space-y-6">
          <h2 className="text-lg font-semibold text-gray-900">Governance Settings</h2>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">User Management</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Auto-approve verified users</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Require email verification</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>

            <div className="card">
              <h3 className="font-semibold text-gray-900 mb-4">Content Moderation</h3>
              <div className="space-y-4">
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Auto-moderate content</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
                <div className="flex items-center justify-between">
                  <span className="text-gray-600">Require admin approval</span>
                  <label className="relative inline-flex items-center cursor-pointer">
                    <input type="checkbox" className="sr-only peer" defaultChecked />
                    <div className="w-11 h-6 bg-gray-200 peer-focus:outline-none peer-focus:ring-4 peer-focus:ring-blue-300 rounded-full peer peer-checked:after:translate-x-full peer-checked:after:border-white after:content-[''] after:absolute after:top-[2px] after:left-[2px] after:bg-white after:border-gray-300 after:border after:rounded-full after:h-5 after:w-5 after:transition-all peer-checked:bg-blue-600"></div>
                  </label>
                </div>
              </div>
            </div>
          </div>

          <div className="flex justify-end space-x-4">
            <button className="btn-secondary">
              Reset to Defaults
            </button>
            <button className="btn-primary">
              Save Changes
            </button>
          </div>
        </div>
      )}
    </div>
  );
};

export default PlatformGovernance;
