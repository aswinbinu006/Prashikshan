import React, { useState, useEffect } from 'react';
import { Routes, Route, Link, useNavigate } from 'react-router-dom';
// Removed React Query imports - using mock data instead
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
// Removed axios import - using mock data instead
import toast from 'react-hot-toast';
import { 
  BuildingOfficeIcon,
  UserGroupIcon,
  DocumentArrowUpIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  DocumentCheckIcon,
  PlusIcon,
  EyeIcon,
  SparklesIcon,
  PencilIcon,
  TrashIcon
} from '@heroicons/react/24/outline';

// Components
import LoadingSpinner from '../components/LoadingSpinner';
import StatusBadge from '../components/StatusBadge';

// Sub-pages
import InternshipsManagement from './company/InternshipsManagement';
import PostInternship from './company/PostInternship';
import ApplicationsManagement from './company/ApplicationsManagement';
import AIScoring from './company/AIScoring';
import InterviewsManagement from './company/InterviewsManagement';
import OffersManagement from './company/OffersManagement';
import Messages from './company/Messages';
import Profile from './company/Profile';

const CompanyDashboard = () => {
  const { user } = useAuth();
  const { t } = useLanguage();
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState('manage'); // 'manage' or 'create'
  // Removed queryClient - using mock data instead

  // Use mock data instead of API calls
  const internships = [
    {
      id: '1',
      title: 'Software Development Intern',
      company: 'TechCorp Solutions',
      isActive: true,
      applications: 45,
      deadline: '2024-02-15'
    },
    {
      id: '2',
      title: 'Data Science Intern',
      company: 'Analytics Pro',
      isActive: true,
      applications: 32,
      deadline: '2024-02-20'
    }
  ];
  const internshipsLoading = false;
  
  const allApplications = [
    {
      id: '1',
      studentName: 'John Doe',
      internshipTitle: 'Software Development Intern',
      status: 'pending',
      quiz: { passed: true, score: 85 },
      appliedAt: '2024-01-15'
    },
    {
      id: '2',
      studentName: 'Jane Smith',
      internshipTitle: 'Data Science Intern',
      status: 'active',
      quiz: { passed: true, score: 92 },
      appliedAt: '2024-01-10'
    }
  ];
  const applicationsLoading = false;

  const stats = [
    {
      name: 'Active Internships',
      value: internships?.filter(internship => internship.isActive).length || 0,
      icon: BuildingOfficeIcon,
      color: 'blue'
    },
    {
      name: 'Total Applications',
      value: allApplications?.length || 0,
      icon: DocumentArrowUpIcon,
      color: 'green'
    },
    {
      name: 'Quiz Passed',
      value: allApplications?.filter(app => app.quiz?.passed).length || 0,
      icon: ChartBarIcon,
      color: 'purple'
    },
    {
      name: 'Active Interns',
      value: allApplications?.filter(app => app.status === 'active').length || 0,
      icon: UserGroupIcon,
      color: 'indigo'
    }
  ];

  const recentApplications = allApplications?.slice(0, 5) || [];

  return (
    <div className="space-y-6">
      {/* Welcome Section */}
      <div className="bg-gradient-to-r from-green-600 to-green-700 rounded-lg p-6 text-white">
        <h1 className="text-2xl font-bold mb-2">
          Welcome back, {user?.companyName}!
        </h1>
        <p className="text-green-100">
          Manage your internships and find the best candidates with AI-powered tools.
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

      {/* Tabbed Interface */}
      <div className="card">
        {/* Tab Navigation */}
        <div className="border-b border-gray-200">
          <nav className="-mb-px flex space-x-8">
            <button
              onClick={() => setActiveTab('manage')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'manage'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <BuildingOfficeIcon className="h-5 w-5 mr-2" />
                Manage Existing Posts
              </div>
            </button>
            <button
              onClick={() => setActiveTab('create')}
              className={`py-4 px-1 border-b-2 font-medium text-sm ${
                activeTab === 'create'
                  ? 'border-blue-500 text-blue-600'
                  : 'border-transparent text-gray-500 hover:text-gray-700 hover:border-gray-300'
              }`}
            >
              <div className="flex items-center">
                <PlusIcon className="h-5 w-5 mr-2" />
                Create New Post
              </div>
            </button>
          </nav>
        </div>

        {/* Tab Content */}
        <div className="p-6">
          {activeTab === 'manage' && <InternshipsManagement />}
          {activeTab === 'create' && <PostInternship />}
        </div>
      </div>

      {/* Recent Applications */}
      <div className="card">
        <div className="flex items-center justify-between mb-6">
          <h3 className="text-lg font-semibold text-gray-900">Recent Applications</h3>
          <Link
            to="/company/applications"
            className="text-green-600 hover:text-green-700 font-medium"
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
                      Applied for {application.internship?.title}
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
                    {application.aiScore?.score && (
                      <span className="text-sm font-medium text-gray-700">
                        AI: {application.aiScore.score}%
                      </span>
                    )}
                    <Link
                      to={`/company/applications/${application._id}`}
                      className="text-green-600 hover:text-green-700"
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
            <UserGroupIcon className="mx-auto h-12 w-12 text-gray-400" />
            <h3 className="mt-2 text-sm font-medium text-gray-900">No applications yet</h3>
            <p className="mt-1 text-sm text-gray-500">
              Post internships to start receiving applications from students.
            </p>
            <div className="mt-6">
              <Link
                to="/company/internships/new"
                className="btn-primary"
              >
                Post Internship
              </Link>
            </div>
          </div>
        )}
      </div>

      {/* AI Features Highlight */}
      <div className="card bg-gradient-to-r from-purple-50 to-blue-50 border-purple-200">
        <div className="flex items-center justify-between mb-4">
          <h3 className="text-lg font-semibold text-purple-900 flex items-center">
            <SparklesIcon className="h-5 w-5 mr-2" />
            AI-Powered Features
          </h3>
          <Link
            to="/company/ai-scoring"
            className="text-purple-600 hover:text-purple-700 font-medium"
          >
            Explore AI Tools
          </Link>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div className="text-center">
            <div className="w-12 h-12 bg-purple-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <ChartBarIcon className="h-6 w-6 text-purple-600" />
            </div>
            <h4 className="font-medium text-purple-900 mb-1">Resume Scoring</h4>
            <p className="text-sm text-purple-700">Automated candidate ranking</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-blue-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <UserGroupIcon className="h-6 w-6 text-blue-600" />
            </div>
            <h4 className="font-medium text-blue-900 mb-1">Smart Matching</h4>
            <p className="text-sm text-blue-700">AI-powered candidate suggestions</p>
          </div>
          <div className="text-center">
            <div className="w-12 h-12 bg-green-100 rounded-lg flex items-center justify-center mx-auto mb-3">
              <DocumentCheckIcon className="h-6 w-6 text-green-600" />
            </div>
            <h4 className="font-medium text-green-900 mb-1">Explainable AI</h4>
            <p className="text-sm text-green-700">Transparent scoring breakdown</p>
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
              No hidden charges, no subscription fees. Completely free for companies.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CompanyDashboard;
