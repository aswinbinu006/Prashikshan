import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  AcademicCapIcon, 
  BuildingOfficeIcon, 
  UserGroupIcon, 
  ShieldCheckIcon,
  SparklesIcon,
  ChartBarIcon,
  ChatBubbleLeftRightIcon,
  DocumentCheckIcon
} from '@heroicons/react/24/outline';

const LandingPage = () => {
  const { t, language, changeLanguage } = useLanguage();
  const [activeTab, setActiveTab] = useState('student');

  const features = [
    {
      icon: SparklesIcon,
      title: 'AI-Powered Matching',
      description: 'Smart algorithms match students with the perfect internships based on skills and preferences'
    },
    {
      icon: ChartBarIcon,
      title: 'Skill Gap Analysis',
      description: 'Identify missing skills and get personalized learning recommendations'
    },
    {
      icon: DocumentCheckIcon,
      title: 'Automated Scoring',
      description: 'AI evaluates resumes and provides explainable scoring for companies'
    },
    {
      icon: ChatBubbleLeftRightIcon,
      title: 'Integrated Communication',
      description: 'Seamless messaging and video calls within the platform'
    }
  ];

  const roles = [
    {
      id: 'student',
      icon: AcademicCapIcon,
      title: 'Students',
      description: t('studentDescription'),
      features: [
        'Browse internships with AI recommendations',
        'Track application status in real-time',
        'Get skill gap analysis and learning suggestions',
        'Access certificates and progress tracking'
      ],
      link: '/login',
      color: 'blue'
    },
    {
      id: 'company',
      icon: BuildingOfficeIcon,
      title: 'Companies',
      description: t('companyDescription'),
      features: [
        'Post internships with AI-powered candidate matching',
        'Automated resume scoring and ranking',
        'Schedule interviews and manage offers',
        'Issue certificates and track progress'
      ],
      link: '/login',
      color: 'green'
    },
    {
      id: 'faculty',
      icon: UserGroupIcon,
      title: 'Faculty',
      description: t('facultyDescription'),
      features: [
        'Monitor student internship progress',
        'Manage credits and certificates',
        'Assign mentors and track outcomes',
        'Collaborate with companies'
      ],
      link: '/login',
      color: 'purple'
    },
    {
      id: 'admin',
      icon: ShieldCheckIcon,
      title: 'Administrators',
      description: t('adminDescription'),
      features: [
        'Verify and approve user accounts',
        'Monitor fraud reports and security',
        'Oversee platform governance',
        'Manage announcements and policies'
      ],
      link: '/superadmin/login',
      color: 'red'
    }
  ];

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Header */}
      <header className="glass-card sticky top-0 z-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-6">
            <div className="flex items-center">
              <div className="flex-shrink-0">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                    <AcademicCapIcon className="h-6 w-6 text-white" />
                  </div>
                  <h1 className="text-3xl font-bold gradient-text">Prashikshan</h1>
                </div>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              {/* Language Selector */}
              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="language-selector text-sm"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
              </select>
              
              <Link
                to="/login"
                className="btn-primary"
              >
                {t('login')}
              </Link>
            </div>
          </div>
        </div>
      </header>

      {/* Hero Section */}
      <section className="py-24 relative overflow-hidden">
        {/* Background Elements */}
        <div className="absolute inset-0 -z-10">
          <div className="absolute top-20 left-10 w-72 h-72 bg-blue-200/30 rounded-full blur-3xl animate-float"></div>
          <div className="absolute bottom-20 right-10 w-96 h-96 bg-indigo-200/30 rounded-full blur-3xl animate-float" style={{animationDelay: '2s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-80 h-80 bg-purple-200/20 rounded-full blur-3xl animate-pulse-slow"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center animate-fadeInUp">
            <h1 className="text-5xl md:text-7xl font-bold text-gray-900 mb-8 leading-tight">
              {t('welcome')} to <span className="gradient-text">Prashikshan</span>
            </h1>
            <p className="text-2xl text-gray-600 mb-12 max-w-4xl mx-auto leading-relaxed">
              {t('platformDescription')}
            </p>
            <div className="flex flex-col sm:flex-row gap-6 justify-center mb-16">
              <Link
                to="/login"
                className="btn-primary text-xl px-10 py-4 shadow-2xl"
              >
                🚀 Get Started
              </Link>
              <button className="btn-secondary text-xl px-10 py-4 shadow-xl">
                📚 Learn More
              </button>
            </div>
            
            {/* Trust Indicators */}
            <div className="flex flex-wrap justify-center items-center gap-8 text-sm text-gray-500">
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-green-500 rounded-full"></div>
                <span>Zero Fees</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-blue-500 rounded-full"></div>
                <span>AI-Powered</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-purple-500 rounded-full"></div>
                <span>NEP Compliant</span>
              </div>
              <div className="flex items-center space-x-2">
                <div className="w-2 h-2 bg-indigo-500 rounded-full"></div>
                <span>Secure Platform</span>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Section */}
      <section className="py-24 relative">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              AI-Powered <span className="gradient-text">Features</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Leveraging artificial intelligence to revolutionize internship management
            </p>
          </div>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8">
            {features.map((feature, index) => (
              <div key={index} className="feature-card animate-fadeInUp" style={{animationDelay: `${index * 0.1}s`}}>
                <div className="feature-icon">
                  <feature.icon className="h-8 w-8" />
                </div>
                <h3 className="text-xl font-bold text-gray-900 mb-4">
                  {feature.title}
                </h3>
                <p className="text-gray-600 leading-relaxed">
                  {feature.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Role Selection Section */}
      <section className="py-24 bg-gradient-to-br from-gray-50 to-blue-50">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-20">
            <h2 className="text-4xl md:text-5xl font-bold text-gray-900 mb-6">
              Choose Your <span className="gradient-text">Role</span>
            </h2>
            <p className="text-xl text-gray-600 max-w-3xl mx-auto">
              Different dashboards for different needs - all powered by AI
            </p>
          </div>

          {/* Role Tabs */}
          <div className="flex flex-wrap justify-center mb-12">
            {roles.map((role) => (
              <button
                key={role.id}
                onClick={() => setActiveTab(role.id)}
                className={`px-8 py-4 m-2 rounded-2xl font-semibold text-lg transition-all duration-300 transform hover:scale-105 ${
                  activeTab === role.id
                    ? `bg-gradient-to-r from-${role.color}-500 to-${role.color}-600 text-white shadow-xl`
                    : 'bg-white text-gray-700 hover:bg-gray-50 shadow-lg hover:shadow-xl'
                }`}
              >
                {role.title}
              </button>
            ))}
          </div>

          {/* Active Role Content */}
          <div className="card-gradient max-w-5xl mx-auto">
            {roles.map((role) => (
              activeTab === role.id && (
                <div key={role.id} className="text-center animate-fadeInUp">
                  <div className={`w-20 h-20 bg-gradient-to-br from-${role.color}-100 to-${role.color}-200 rounded-2xl flex items-center justify-center mx-auto mb-8`}>
                    <role.icon className={`h-10 w-10 text-${role.color}-600`} />
                  </div>
                  <h3 className="text-3xl font-bold text-gray-900 mb-6">
                    {role.title}
                  </h3>
                  <p className="text-xl text-gray-600 mb-12 max-w-3xl mx-auto">
                    {role.description}
                  </p>
                  
                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-12">
                    {role.features.map((feature, index) => (
                      <div key={index} className="flex items-start p-4 bg-white/50 rounded-xl">
                        <div className={`flex-shrink-0 w-8 h-8 bg-gradient-to-br from-${role.color}-100 to-${role.color}-200 rounded-full flex items-center justify-center mr-4 mt-1`}>
                          <div className={`w-3 h-3 bg-${role.color}-600 rounded-full`}></div>
                        </div>
                        <span className="text-gray-700 font-medium">{feature}</span>
                      </div>
                    ))}
                  </div>
                  
                  <Link
                    to={role.link}
                    className={`btn-primary bg-gradient-to-r from-${role.color}-500 to-${role.color}-600 hover:from-${role.color}-600 hover:to-${role.color}-700 text-xl px-12 py-4`}
                  >
                    🚀 Access {role.title} Dashboard
                  </Link>
                </div>
              )
            ))}
          </div>
        </div>
      </section>

      {/* Zero Fee Banner */}
      <section className="py-20 bg-gradient-to-r from-green-500 via-emerald-500 to-teal-500 text-white relative overflow-hidden">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="absolute inset-0">
          <div className="absolute top-10 left-10 w-32 h-32 bg-white/10 rounded-full animate-float"></div>
          <div className="absolute bottom-10 right-10 w-40 h-40 bg-white/10 rounded-full animate-float" style={{animationDelay: '1s'}}></div>
          <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-60 h-60 bg-white/5 rounded-full animate-pulse-slow"></div>
        </div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 text-center relative z-10">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">
            🎉 Zero Fees, <span className="text-yellow-300">Maximum Value</span>
          </h2>
          <p className="text-xl md:text-2xl mb-10 max-w-4xl mx-auto">
            No hidden charges, no subscription fees. Completely free for students, companies, and faculty.
          </p>
          <div className="flex flex-col sm:flex-row gap-6 justify-center">
            <Link
              to="/login"
              className="bg-white text-green-600 hover:bg-gray-100 font-bold py-4 px-10 rounded-2xl text-xl shadow-2xl transform hover:scale-105 transition-all duration-300"
            >
              🚀 Start Free Today
            </Link>
            <button className="border-2 border-white text-white hover:bg-white hover:text-green-600 font-bold py-4 px-10 rounded-2xl text-xl transition-all duration-300">
              📞 Contact Us
            </button>
          </div>
        </div>
      </section>

      {/* Footer */}
      <footer className="bg-gray-900 text-white py-12">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
            <div>
              <h3 className="text-lg font-semibold mb-4">Prashikshan</h3>
              <p className="text-gray-400">
                AI-powered internship management platform for the future of education.
              </p>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Students</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Browse Internships</li>
                <li>Skill Development</li>
                <li>Progress Tracking</li>
                <li>Certificates</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">For Companies</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Post Internships</li>
                <li>AI Candidate Matching</li>
                <li>Interview Management</li>
                <li>Progress Monitoring</li>
              </ul>
            </div>
            <div>
              <h4 className="font-semibold mb-4">Support</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Help Center</li>
                <li>Contact Us</li>
                <li>Privacy Policy</li>
                <li>Terms of Service</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-800 mt-8 pt-8 text-center text-gray-400">
            <p>&copy; 2024 Prashikshan. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default LandingPage;
