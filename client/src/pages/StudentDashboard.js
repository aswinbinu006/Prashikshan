import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import toast from 'react-hot-toast';
import { mockApplications, mockInternships, mockStats } from '../data/mockData';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  AcademicCapIcon,
  ClockIcon,
  MapPinIcon,
  CurrencyRupeeIcon,
  EyeIcon,
  DocumentArrowUpIcon,
  ChartBarIcon,
  LightBulbIcon,
  DocumentCheckIcon,
  ExclamationTriangleIcon
} from '@heroicons/react/24/outline';

// Components
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';

// Sub-pages
import InternshipsList from './student/InternshipsList';
import ApplicationsList from './student/ApplicationsList';
import SkillGapAnalysis from './student/SkillGapAnalysis';
import JobSuggestions from './student/JobSuggestions';
import Certificates from './student/Certificates';
import Messages from './student/Messages';
import Profile from './student/Profile';

const StudentDashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();

  // Use mock data instead of API calls
  const applications = mockApplications.filter(app => app.studentId === user?.id).map(app => ({
    ...app,
    internship: {
      title: app.internshipTitle,
      company: { companyName: app.company },
      location: app.location,
      stipend: { amount: app.stipend },
      duration: app.duration
    }
  }));
  const applicationsLoading = false;

  // Use mock data for internships
  const internships = mockInternships;

  // Use mock data for job suggestions
  const jobSuggestions = {
    suggestions: mockInternships.slice(0, 3).map(internship => ({
      internship: {
        title: internship.title,
        company: internship.company,
        id: internship.id
      },
      similarityScore: Math.floor(Math.random() * 30) + 70 // Random score between 70-100
    })),
    skillGaps: ['Python', 'Machine Learning', 'Database Design'],
    recommendations: ['Improve your Python skills', 'Learn about cloud computing', 'Practice data structures']
  };

  const stats = [
    {
      name: 'Total Applications',
      value: applications?.length || 0,
      icon: DocumentArrowUpIcon,
      color: 'blue'
    },
    {
      name: 'Active Internships',
      value: applications?.filter(app => app.status === 'active').length || 0,
      icon: AcademicCapIcon,
      color: 'green'
    },
    {
      name: 'Completed',
      value: applications?.filter(app => app.status === 'completed').length || 0,
      icon: DocumentCheckIcon,
      color: 'purple'
    },
    {
      name: 'Certificates',
      value: applications?.filter(app => app.certificate?.issued).length || 0,
      icon: DocumentCheckIcon,
      color: 'indigo'
    }
  ];

  const recentApplications = applications?.slice(0, 5) || [];

  return (
    <div className="space-y-8">
      {/* Welcome Section */}
      <div className="card-gradient bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute top-0 right-0 w-64 h-64 bg-white/10 rounded-full -translate-y-32 translate-x-32 animate-float"></div>
        <div className="absolute bottom-0 left-0 w-48 h-48 bg-white/10 rounded-full translate-y-24 -translate-x-24 animate-float" style={{animationDelay: '2s'}}></div>
        <div className="relative z-10">
          <h1 className="text-3xl md:text-4xl font-bold mb-4">
            Welcome back, <span className="text-yellow-300">{user?.name}</span>! 👋
          </h1>
          <p className="text-xl text-blue-100 mb-6">
            Track your internship journey and develop new skills with AI guidance.
          </p>
          <div className="flex flex-wrap gap-4 text-sm">
            <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-green-400 rounded-full mr-2"></span>
              AI-Powered Learning
            </div>
            <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-blue-400 rounded-full mr-2"></span>
              Zero Fees
            </div>
            <div className="flex items-center bg-white/20 rounded-full px-4 py-2">
              <span className="w-2 h-2 bg-purple-400 rounded-full mr-2"></span>
              NEP Compliant
            </div>
          </div>
        </div>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, index) => (
          <div key={index} className="stat-card animate-fadeInUp" style={{animationDelay: `${index * 0.1}s`}}>
            <div className="flex items-center">
              <div className={`stat-icon bg-gradient-to-br from-${stat.color}-100 to-${stat.color}-200`}>
                <stat.icon className={`h-6 w-6 text-${stat.color}-600`} />
              </div>
              <div className="ml-4">
                <p className="text-sm font-semibold text-gray-600 uppercase tracking-wide">{stat.name}</p>
                <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Quick Actions */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Browse Internships */}
        <div className="card-hover">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center mr-4">
                <AcademicCapIcon className="h-6 w-6 text-blue-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Browse Internships</h3>
            </div>
            <Link
              to="/student/internships"
              className="text-blue-600 hover:text-blue-700 font-semibold"
            >
              View All →
            </Link>
          </div>
          <p className="text-gray-600 mb-6 text-lg">
            Discover new opportunities with AI-powered recommendations
          </p>
          <div className="flex space-x-4">
            <Link
              to="/student/internships"
              className="btn-primary"
            >
              🔍 Browse Now
            </Link>
            <Link
              to="/student/suggestions"
              className="btn-secondary"
            >
              🤖 AI Suggestions
            </Link>
          </div>
        </div>

        {/* Skill Gap Analysis */}
        <div className="card-hover">
          <div className="flex items-center justify-between mb-6">
            <div className="flex items-center">
              <div className="w-12 h-12 bg-gradient-to-br from-green-100 to-emerald-100 rounded-xl flex items-center justify-center mr-4">
                <ChartBarIcon className="h-6 w-6 text-green-600" />
              </div>
              <h3 className="text-xl font-bold text-gray-900">Skill Development</h3>
            </div>
            <Link
              to="/student/skill-gap"
              className="text-green-600 hover:text-green-700 font-semibold"
            >
              Analyze →
            </Link>
          </div>
          <p className="text-gray-600 mb-6 text-lg">
            Identify missing skills and get personalized learning recommendations
          </p>
          <div className="flex space-x-4">
            <Link
              to="/student/skill-gap"
              className="btn-success"
            >
              📊 Analyze Skills
            </Link>
            <Link
              to="/student/suggestions"
              className="btn-secondary"
            >
              📚 Learning Path
            </Link>
          </div>
        </div>
      </div>

      {/* Recent Applications */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Applications</h3>
          <Link
            to="/student/applications"
            className="text-primary-600 hover:text-primary-700 font-medium"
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
                      {application.internship?.title}
                    </h4>
                    <p className="text-sm text-gray-600">
                      {application.internship?.company?.companyName}
                    </p>
                    <div className="flex items-center mt-2 space-x-4 text-sm text-gray-500">
                      <span className="flex items-center">
                        <MapPinIcon className="h-4 w-4 mr-1" />
                        {application.internship?.location}
                      </span>
                      <span className="flex items-center">
                        <CurrencyRupeeIcon className="h-4 w-4 mr-1" />
                        {application.internship?.stipend?.amount}/month
                      </span>
                      <span className="flex items-center">
                        <ClockIcon className="h-4 w-4 mr-1" />
                        {application.internship?.duration} weeks
                      </span>
                    </div>
                  </div>
                  <div className="flex items-center space-x-3">
                    <StatusBadge status={application.status} />
                    <Link
                      to={`/student/applications/${application._id}`}
                      className="text-primary-600 hover:text-primary-700"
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
            <AcademicCapIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No applications yet</h3>
            <p className="mt-1 text-sm text-gray-500">
              Start by browsing internships and applying to opportunities.
            </p>
            <div className="mt-6">
              <Link
                to="/student/internships"
                className="btn-primary"
              >
                Browse Internships
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* AI Job Suggestions */}
      {jobSuggestions?.suggestions?.length > 0 && (
        <div className="card">
          <div className="flex items-center justify-between mb-6">
            <h3 className="text-lg font-semibold text-gray-900">AI Job Suggestions</h3>
            <Link
              to="/student/suggestions"
              className="text-primary-600 hover:text-primary-700 font-medium"
            >
              View All
            </Link>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {jobSuggestions.suggestions.slice(0, 3).map((suggestion, index) => (
              <div key={index} className="border border-gray-200 rounded-lg p-4">
                <h4 className="font-medium text-gray-900 mb-2">
                  {suggestion.internship.title}
                </h4>
                <p className="text-sm text-gray-600 mb-3">
                  {suggestion.internship.company}
                </p>
                <div className="flex items-center justify-between">
                  <span className="text-sm text-gray-500">
                    {suggestion.similarityScore}% match
                  </span>
                  <Link
                    to={`/student/internships/${suggestion.internship.id}`}
                    className="text-primary-600 hover:text-primary-700 text-sm font-medium"
                  >
                    View Details
                  </Link>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}

      {/* Zero Fee Banner */}
      <div className="bg-green-50 border border-green-200 rounded-lg p-4">
        <div className="flex items-center">
          <div className="flex-shrink-0">
            <div className="w-8 h-8 bg-green-100 rounded-full flex items-center justify-center">
              <span className="text-green-600 font-bold">₹</span>
            </div>
          </div>
          <div className="ml-3">
            <h3 className="text-sm font-medium text-green-800">
              Zero Fee Platform
            </h3>
            <p className="text-sm text-green-700">
              No hidden charges, no subscription fees. Completely free for students.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
