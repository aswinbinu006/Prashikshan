import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
// Removed React Query imports - using mock data instead
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
// Removed axios import - using mock data instead
import toast from 'react-hot-toast';
import { 
  UserGroupIcon,
  AcademicCapIcon,
  DocumentCheckIcon,
  ChartBarIcon,
  BuildingOfficeIcon,
  ChatBubbleLeftRightIcon,
  ExclamationTriangleIcon,
  CheckCircleIcon,
  ClockIcon
} from '@heroicons/react/24/outline';

// Components
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';

// Sub-pages
import StudentsProgress from './faculty/StudentsProgress';
import MentorAssignment from './faculty/MentorAssignment';
import CreditManagement from './faculty/CreditManagement';
import Collaboration from './faculty/Collaboration';
import Messages from './faculty/Messages';
import Profile from './faculty/Profile';

const FacultyDashboard = () => {
  return (
    <Routes>
      <Route path="/" element={<FacultyDashboardContent />} />
      <Route path="/students" element={<StudentsProgress />} />
      <Route path="/mentors" element={<MentorAssignment />} />
      <Route path="/credits" element={<CreditManagement />} />
      <Route path="/collaboration" element={<Collaboration />} />
      <Route path="/messages" element={<Messages />} />
      <Route path="/profile" element={<Profile />} />
    </Routes>
  );
};

const FacultyDashboardContent = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  // Use mock data instead of API calls
  const applications = [
    {
      id: '1',
      studentName: 'John Doe',
      internshipTitle: 'Software Development Intern',
      status: 'active',
      certificate: { issued: true, approvedByFaculty: true },
      appliedAt: '2024-01-15'
    },
    {
      id: '2',
      studentName: 'Jane Smith',
      internshipTitle: 'Data Science Intern',
      status: 'completed',
      certificate: { issued: true, approvedByFaculty: true },
      appliedAt: '2024-01-10'
    }
  ];
  const applicationsLoading = false;

  const stats = [
    {
      name: 'Total Students',
      value: applications?.length || 0,
      icon: UserGroupIcon,
      color: 'blue'
    },
    {
      name: 'Active Internships',
      value: applications?.filter(app => app.status === 'active').length || 0,
      icon: AcademicCapIcon,
      color: 'green'
    },
    {
      name: 'Certificates Issued',
      value: applications?.filter(app => app.certificate?.issued).length || 0,
      icon: DocumentCheckIcon,
      color: 'purple'
    },
    {
      name: 'Credits Approved',
      value: applications?.filter(app => app.certificate?.approvedByFaculty).length || 0,
      icon: CheckCircleIcon,
      color: 'indigo'
    }
  ];

  const recentApplications = applications?.slice(0, 5) || [];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-purple-600 to-purple-700 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {user?.name}!
        </h1>
        <p className="text-purple-100">
          Monitor student progress and manage internship credits for quality education.
        </p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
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
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Quick Actions</h3>
        </div>
        
        {/* Student Progress Section */}
        <div className="mb-8">
          {/* Student Progress Description */}
          <div className="p-4 bg-blue-50 rounded-lg border border-blue-200 mb-4">
            <h4 className="font-semibold text-blue-900 mb-2">Student Progress</h4>
            <p className="text-sm text-blue-700">
              Track student internship progress and completion rates with detailed analytics and reporting.
            </p>
          </div>
          
          {/* Student Progress Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* View Progress */}
            <Link
              to="/faculty/students"
              className="group flex items-center justify-center p-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <div className="flex items-center space-x-3">
                <ChartBarIcon className="h-5 w-5" />
                <span className="font-medium">View Progress</span>
              </div>
            </Link>

            {/* Assign Mentors */}
            <Link
              to="/faculty/mentors"
              className="group flex items-center justify-center p-4 bg-white border-2 border-gray-200 text-gray-700 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <div className="flex items-center space-x-3">
                <UserGroupIcon className="h-5 w-5" />
                <span className="font-medium">Assign Mentors</span>
              </div>
            </Link>
          </div>
        </div>

        {/* Credit Management Section */}
        <div>
          {/* Credit Management Description */}
          <div className="p-4 bg-green-50 rounded-lg border border-green-200 mb-4">
            <h4 className="font-semibold text-green-900 mb-2">Credit Management</h4>
            <p className="text-sm text-green-700">
              Approve certificates and push credits to DigiLocker for seamless academic integration.
            </p>
          </div>
          
          {/* Credit Management Buttons */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {/* Manage Credits */}
            <Link
              to="/faculty/credits"
              className="group flex items-center justify-center p-4 bg-gradient-to-br from-blue-500 to-blue-600 text-white rounded-xl hover:from-blue-600 hover:to-blue-700 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <div className="flex items-center space-x-3">
                <DocumentCheckIcon className="h-5 w-5" />
                <span className="font-medium">Manage Credits</span>
              </div>
            </Link>

            {/* Collaborate */}
            <Link
              to="/faculty/collaboration"
              className="group flex items-center justify-center p-4 bg-white border-2 border-gray-200 text-gray-700 rounded-xl hover:border-blue-300 hover:bg-blue-50 transition-all duration-300 hover:scale-105 hover:shadow-lg"
            >
              <div className="flex items-center space-x-3">
                <BuildingOfficeIcon className="h-5 w-5" />
                <span className="font-medium">Collaborate</span>
              </div>
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Student Applications</h3>
          <Link
            to="/faculty/students"
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            View All
          </Link>
        </div>
        
        {applicationsLoading ? (
          <div className="flex justify-center py-8">
            <LoadingSpinner />
          </div>
        ) : recentApplications.length > 0 ? (
          <div className="space-y-4">
            {recentApplications.map((application) => (
              <div key={application._id} className="border border-gray-200 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-medium text-gray-900">
                      {application.student?.name}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {application.internship?.title} at {application.internship?.company?.companyName}
                    </p>
                    <div className="flex items-center mt-2 space-x-4 text-sm text-gray-500">
                      <span>{application.student?.college}</span>
                      <span>•</span>
                      <span>{application.student?.course}</span>
                      <span>•</span>
                      <span>Applied {new Date(application.createdAt).toLocaleDateString()}</span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <StatusBadge status={application.status} />
                    {application.certificate?.issued && (
                      <span className="text-sm text-green-600 font-medium">
                        Certificate Ready
                      </span>
                    )}
                    <Link
                      to={`/faculty/students/${application.student?._id}`}
                      className="text-purple-600 hover:text-purple-700"
                    >
                      <UserGroupIcon className="h-5 w-5" />
                    </Link>
                  </div>
                </div>
              </div>
            ))}
          </div>
        ) : (
          <div className="text-center py-8">
            <UserGroupIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No student applications found</h3>
            <p className="mt-1 text-sm text-gray-500">
              Students will appear here once they start applying for internships.
            </p>
          </div>
        )}
      </div>

      {/* Faculty Features */}
      <div className="card bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-purple-900 flex items-center">
            <AcademicCapIcon className="h-5 w-5 mr-2" />
            Faculty Tools
          </h3>
          <Link
            to="/faculty/collaboration"
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Explore Tools
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <ChartBarIcon className="h-6 w-6 text-purple-600" />
            </div>
            <h4 className="font-medium text-purple-900 mb-1">Progress Tracking</h4>
            <p className="text-sm text-purple-700">Monitor student internship progress</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <DocumentCheckIcon className="h-6 w-6 text-blue-600" />
            </div>
            <h4 className="font-medium text-blue-900 mb-1">Credit Management</h4>
            <p className="text-sm text-blue-700">Approve and push credits to DigiLocker</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <BuildingOfficeIcon className="h-6 w-6 text-green-600" />
            </div>
            <h4 className="font-medium text-green-900 mb-1">Collaboration</h4>
            <p className="text-sm text-green-700">Partner with companies and platform</p>
          </div>
        </div>
      </div>

      {/* Zero Fee Banner */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-bold text-sm">₹</span>
            </div>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-green-800">
              Zero Fee Platform
            </h3>
            <p className="text-sm text-green-700">
              No hidden charges, no subscription fees. Completely free for faculty.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default FacultyDashboard;
