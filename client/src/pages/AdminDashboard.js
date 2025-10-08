import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
// Removed React Query imports - using mock data instead
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
// Removed axios import - using mock data instead
import toast from 'react-hot-toast';
import { 
  ShieldCheckIcon,
  UserGroupIcon,
  ExclamationTriangleIcon,
  ChartBarIcon,
  BellIcon,
  DocumentCheckIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  EyeIcon,
  CheckCircleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

// Components
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';

// Sub-pages
import UserVerification from './admin/UserVerification';
import FraudMonitoring from './admin/FraudMonitoring';
import PlatformGovernance from './admin/PlatformGovernance';
import AuditLogs from './admin/AuditLogs';
import Announcements from './admin/Announcements';

const AdminDashboard = () => {
  return (
    <Routes>
      <Route path="/" element={<AdminDashboardContent />} />
      <Route path="/users" element={<UserVerification />} />
      <Route path="/fraud" element={<FraudMonitoring />} />
      <Route path="/governance" element={<PlatformGovernance />} />
      <Route path="/audit" element={<AuditLogs />} />
      <Route path="/announcements" element={<Announcements />} />
    </Routes>
  );
};

const AdminDashboardContent = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  // Removed queryClient - using mock data instead

  // Use mock data instead of API calls
  const statistics = {
    totalStudents: 1250,
    totalCompanies: 150,
    totalFaculty: 45,
    activeInternships: 89,
    pendingApprovals: 12,
    fraudReports: 3
  };
  const statsLoading = false;
  
  const fraudReports = [
    {
      id: '1',
      studentName: 'John Doe',
      companyName: 'TechCorp',
      reportType: 'Fake Resume',
      status: 'Under Review',
      reportedAt: '2024-01-15'
    },
    {
      id: '2',
      studentName: 'Jane Smith',
      companyName: 'Analytics Pro',
      reportType: 'Fake Certificate',
      status: 'Resolved',
      reportedAt: '2024-01-10'
    }
  ];
  const fraudLoading = false;

  const stats = [
    {
      name: 'Total Students',
      value: statistics?.totalStudents || 0,
      icon: AcademicCapIcon,
      color: 'blue'
    },
    {
      name: 'Total Companies',
      value: statistics?.totalCompanies || 0,
      icon: BuildingOfficeIcon,
      color: 'green'
    },
    {
      name: 'Total Faculty',
      value: statistics?.totalFaculty || 0,
      icon: UserGroupIcon,
      color: 'purple'
    },
    {
      name: 'Active Internships',
      value: statistics?.activeInternships || 0,
      icon: DocumentCheckIcon,
      color: 'indigo'
    },
    {
      name: 'Pending Approvals',
      value: statistics?.pendingApprovals || 0,
      icon: ExclamationTriangleIcon,
      color: 'yellow'
    },
    {
      name: 'Fraud Reports',
      value: statistics?.fraudReports || 0,
      icon: ShieldCheckIcon,
      color: 'orange'
    }
  ];

  const recentFraudReports = fraudReports?.slice(0, 5) || [];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-indigo-600 to-blue-700 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-blue-100">
          Monitor platform operations, verify users, and maintain security across the platform.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="card">
            <div className="flex items-center">
              <div className={`p-3 rounded-lg bg-${stat.color}-100`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-medium text-gray-600">{stat.name}</p>
                <p className="text-2xl font-semibold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* User Verification */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">User Verification</h3>
            <Link
              to="/admin/users"
              className="text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Verify Users
            </Link>
          </div>
          <p className="text-gray-600 mb-4">
            Approve companies and faculty before they can access the platform
          </p>
          <div className="flex space-x-3">
            <Link
              to="/admin/users"
              className="btn-primary"
            >
              <UserGroupIcon className="h-4 w-4 mr-2" />
              Verify Users
            </Link>
            <Link
              to="/admin/fraud"
              className="btn-secondary"
            >
              Monitor Fraud
            </Link>
          </div>
        </div>

        {/* Platform Governance */}
        <div className="card">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-lg font-semibold text-gray-900">Platform Governance</h3>
            <Link
              to="/admin/governance"
              className="text-indigo-600 hover:text-indigo-700 font-medium"
            >
              Manage Platform
            </Link>
          </div>
          <p className="text-gray-600 mb-4">
            Oversee all platform operations and ensure compliance with NEP/ABC
          </p>
          <div className="flex space-x-3">
            <Link
              to="/admin/governance"
              className="btn-primary"
            >
              <ShieldCheckIcon className="h-4 w-4 mr-2" />
              Governance
            </Link>
            <Link
              to="/admin/announcements"
              className="btn-secondary"
            >
              Announcements
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Fraud Reports */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Fraud Reports</h3>
          <Link
            to="/admin/fraud"
            className="text-indigo-600 hover:text-indigo-700 font-medium"
          >
            View All
          </Link>
        </div>
        
        {fraudLoading ? (
          <div className="flex justify-center py-8">
            <LoadingSpinner />
          </div>
        ) : recentFraudReports.length > 0 ? (
          <div className="space-y-4">
            {recentFraudReports.map((report) => (
              <div key={report._id} className="border border-orange-200 rounded-lg p-4 bg-orange-50">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">
                      {report.student?.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      Reported fraud in {report.internship?.title} at {report.internship?.company?.companyName}
                    </p>
                    <div className="flex items-center mt-2 space-x-4 text-sm text-gray-500">
                      <span>Reason: {report.fraudReport?.reason}</span>
                      <span>•</span>
                      <span>Reported {new Date(report.fraudReport?.reportedAt).toLocaleDateString()}</span>
                    </div>
                    {report.fraudReport?.description && (
                      <p className="text-sm text-gray-700 mt-2">
                        {report.fraudReport.description}
                      </p>
                    )}
                  </div>
                  <div className="flex items-center space-x-3">
                    <span className="text-sm text-orange-600 font-medium">
                      {report.fraudReport?.resolved ? 'Resolved' : 'Pending'}
                    </span>
                    <Link
                      to={`/admin/fraud/${report._id}`}
                      className="text-indigo-600 hover:text-indigo-700"
                    >
                      <EyeIcon className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <ShieldCheckIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No fraud reports</h3>
            <p className="mt-1 text-sm text-gray-500">
              Great! No fraud reports to investigate at the moment.
            </p>
          </div>
        )}
      </div>

      {/* Admin Tools */}
      <div className="card bg-gradient-to-r from-indigo-50 to-blue-50 border-indigo-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-indigo-900 flex items-center">
            <ShieldCheckIcon className="h-5 w-5 mr-2" />
            Admin Tools
          </h3>
          <Link
            to="/admin/audit"
            className="text-indigo-600 hover:text-indigo-700 font-medium"
          >
            View Audit Logs
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-indigo-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <UserGroupIcon className="h-6 w-6 text-indigo-600" />
            </div>
            <h4 className="font-medium text-indigo-900 mb-1">User Management</h4>
            <p className="text-sm text-indigo-700">Verify and manage users</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-orange-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <ExclamationTriangleIcon className="h-6 w-6 text-orange-600" />
            </div>
            <h4 className="font-medium text-orange-900 mb-1">Fraud Monitoring</h4>
            <p className="text-sm text-orange-700">Track and resolve fraud reports</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-yellow-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <ChartBarIcon className="h-6 w-6 text-yellow-600" />
            </div>
            <h4 className="font-medium text-yellow-900 mb-1">Platform Stats</h4>
            <p className="text-sm text-yellow-700">Monitor platform metrics</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <BellIcon className="h-6 w-6 text-green-600" />
            </div>
            <h4 className="font-medium text-green-900 mb-1">Announcements</h4>
            <p className="text-sm text-green-700">Send platform-wide updates</p>
          </div>
        </div>
      </div>

      {/* Security Notice */}
      <div className="card bg-yellow-50 border-yellow-200">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <ExclamationTriangleIcon className="h-8 w-8 text-yellow-600" />
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-yellow-800">
              Security Notice
            </h3>
            <p className="text-sm text-yellow-700">
              This is a hidden admin route. Ensure all admin actions are logged and follow security protocols.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default AdminDashboard;
