import React, { useState, useEffect, useRef } from 'react';
import { Link, useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import CommunicationHub from './Chat/CommunicationHub';
import toast from 'react-hot-toast';
import { 
  HomeIcon,
  AcademicCapIcon,
  BuildingOfficeIcon,
  UserGroupIcon,
  ShieldCheckIcon,
  BellIcon,
  ChatBubbleLeftRightIcon,
  Cog6ToothIcon,
  Bars3Icon,
  XMarkIcon,
  ArrowRightOnRectangleIcon,
  ChevronRightIcon
} from '@heroicons/react/24/outline';

const Layout = ({ children }) => {
  const { user, logout, role } = useAuth();
  const { t, language, changeLanguage } = useLanguage();
  const navigate = useNavigate();
  const location = useLocation();
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const [showCommunicationHub, setShowCommunicationHub] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [showLanguageDropdown, setShowLanguageDropdown] = useState(false);
  const languageDropdownRef = useRef(null);

  // Role-specific notifications data
  const getRoleSpecificNotifications = () => {
    const roleNotifications = {
      student: [
        {
          id: 1,
          title: 'Application Status Update',
          message: 'Your application for Software Development Intern at TechCorp has been shortlisted',
          time: '2 minutes ago',
          type: 'application',
          unread: true
        },
        {
          id: 2,
          title: 'Interview Scheduled',
          message: 'Interview with TechCorp scheduled for tomorrow at 2:00 PM',
          time: '1 hour ago',
          type: 'interview',
          unread: true
        },
        {
          id: 3,
          title: 'Skill Assessment Reminder',
          message: 'Complete your technical assessment for DataTech Inc by tomorrow',
          time: '3 hours ago',
          type: 'assessment',
          unread: false
        },
        {
          id: 4,
          title: 'Certificate Available',
          message: 'Your internship certificate from CloudSoft Ltd is ready for download',
          time: '1 day ago',
          type: 'certificate',
          unread: false
        }
      ],
      company: [
        {
          id: 1,
          title: 'New Application Received',
          message: 'John Doe has applied for Software Development Intern position',
          time: '2 minutes ago',
          type: 'application',
          unread: true
        },
        {
          id: 2,
          title: 'Interview Scheduled',
          message: 'Interview with Sarah Johnson scheduled for tomorrow at 2:00 PM',
          time: '1 hour ago',
          type: 'interview',
          unread: true
        },
        {
          id: 3,
          title: 'Skill Assessment Completed',
          message: 'Alex Brown has completed the technical assessment',
          time: '3 hours ago',
          type: 'assessment',
          unread: false
        },
        {
          id: 4,
          title: 'Offer Accepted',
          message: 'Mike Wilson has accepted the internship offer',
          time: '1 day ago',
          type: 'offer',
          unread: false
        }
      ],
      faculty: [
        {
          id: 1,
          title: 'Student Progress Update',
          message: 'John Doe has submitted his weekly internship report',
          time: '2 minutes ago',
          type: 'progress',
          unread: true
        },
        {
          id: 2,
          title: 'Certificate Approval Required',
          message: 'TechCorp has uploaded certificate for Jane Smith - approval needed',
          time: '1 hour ago',
          type: 'certificate',
          unread: true
        },
        {
          id: 3,
          title: 'Mentor Assignment',
          message: 'You have been assigned as mentor for Alex Brown\'s internship',
          time: '3 hours ago',
          type: 'mentor',
          unread: false
        },
        {
          id: 4,
          title: 'Company Collaboration',
          message: 'DataTech Inc wants to schedule a meeting about internship program',
          time: '1 day ago',
          type: 'collaboration',
          unread: false
        }
      ],
      admin: [
        {
          id: 1,
          title: 'New Company Registration',
          message: 'StartupXYZ has registered and requires verification',
          time: '2 minutes ago',
          type: 'verification',
          unread: true
        },
        {
          id: 2,
          title: 'Fraud Report',
          message: 'Suspicious activity reported in user account ID: 12345',
          time: '1 hour ago',
          type: 'fraud',
          unread: true
        },
        {
          id: 3,
          title: 'Platform Maintenance',
          message: 'Scheduled maintenance window tonight from 2 AM to 4 AM',
          time: '3 hours ago',
          type: 'maintenance',
          unread: false
        },
        {
          id: 4,
          title: 'User Verification Complete',
          message: 'Faculty member Dr. Sarah Wilson has been verified successfully',
          time: '1 day ago',
          type: 'verification',
          unread: false
        }
      ]
    };
    return roleNotifications[role] || roleNotifications.student;
  };

  // State for notifications with role-specific data
  const [notifications, setNotifications] = useState(() => {
    const storageKey = `appNotifications_${role}`;
    const savedNotifications = localStorage.getItem(storageKey);
    if (savedNotifications) {
      return JSON.parse(savedNotifications);
    }
    // Return role-specific default notifications
    return getRoleSpecificNotifications();
  });

  const unreadCount = notifications.filter(n => n.unread).length;

  // Save notifications to localStorage whenever they change (role-specific)
  useEffect(() => {
    const storageKey = `appNotifications_${role}`;
    localStorage.setItem(storageKey, JSON.stringify(notifications));
  }, [notifications, role]);

  // Mark all notifications as read when modal is opened
  useEffect(() => {
    if (showNotifications) {
      const hasUnreadNotifications = notifications.some(n => n.unread);
      if (hasUnreadNotifications) {
        setNotifications(prevNotifications => 
          prevNotifications.map(notification => ({ ...notification, unread: false }))
        );
        console.log('Notifications modal opened - all notifications marked as read.');
      }
    }
  }, [showNotifications]);

  // Close language dropdown when clicking outside
  useEffect(() => {
    const handleClickOutside = (event) => {
      if (languageDropdownRef.current && !languageDropdownRef.current.contains(event.target)) {
        setShowLanguageDropdown(false);
      }
    };

    if (showLanguageDropdown) {
      document.addEventListener('mousedown', handleClickOutside);
    }

    return () => {
      document.removeEventListener('mousedown', handleClickOutside);
    };
  }, [showLanguageDropdown]);

  const handleNotificationClick = (notification) => {
    // Mark notification as read
    setNotifications(prevNotifications => 
      prevNotifications.map(n => 
        n.id === notification.id 
          ? { ...n, unread: false }
          : n
      )
    );
    
    // Show toast message
    toast.success(`Redirecting to ${notification.title}...`);
    
    // Navigate based on notification type and role
    switch (notification.type) {
      case 'application':
        if (role === 'student') navigate(`/${role}/applications`);
        else if (role === 'company') navigate(`/${role}/applications`);
        else navigate(`/${role}`);
        break;
      case 'interview':
        if (role === 'student') navigate(`/${role}/applications`);
        else if (role === 'company') navigate(`/${role}/interviews`);
        else navigate(`/${role}`);
        break;
      case 'assessment':
        if (role === 'student') navigate(`/${role}/skill-gap`);
        else if (role === 'company') navigate(`/${role}/ai-scoring`);
        else navigate(`/${role}`);
        break;
      case 'certificate':
        if (role === 'student') navigate(`/${role}/certificates`);
        else if (role === 'faculty') navigate(`/${role}/credits`);
        else navigate(`/${role}`);
        break;
      case 'progress':
        if (role === 'faculty') navigate(`/${role}/students`);
        else navigate(`/${role}`);
        break;
      case 'mentor':
        if (role === 'faculty') navigate(`/${role}/mentors`);
        else navigate(`/${role}`);
        break;
      case 'collaboration':
        if (role === 'faculty') navigate(`/${role}/collaboration`);
        else navigate(`/${role}`);
        break;
      case 'verification':
        if (role === 'admin') navigate(`/${role}/verification`);
        else navigate(`/${role}`);
        break;
      case 'fraud':
        if (role === 'admin') navigate(`/${role}/fraud-monitoring`);
        else navigate(`/${role}`);
        break;
      case 'maintenance':
        if (role === 'admin') navigate(`/${role}/governance`);
        else navigate(`/${role}`);
        break;
      default:
        navigate(`/${role}`);
    }
    
    // Close the notifications modal
    setShowNotifications(false);
  };

  const handleLogout = () => {
    logout();
    navigate('/');
  };

  const getNavigationItems = () => {
    const baseItems = [
      { name: t('dashboard'), href: `/${role}`, icon: HomeIcon },
    ];

    switch (role) {
      case 'student':
        return [
          ...baseItems,
          { name: t('browseInternships'), href: `/${role}/internships`, icon: AcademicCapIcon },
          { name: t('myApplications'), href: `/${role}/applications`, icon: BuildingOfficeIcon },
          { name: t('skillGapAnalysis'), href: `/${role}/skill-gap`, icon: AcademicCapIcon },
          { name: t('jobSuggestions'), href: `/${role}/suggestions`, icon: AcademicCapIcon },
        { name: t('internshipCertificates'), href: `/${role}/certificates`, icon: AcademicCapIcon },
        { name: t('courseCertificates'), href: `/${role}/course-certificates`, icon: AcademicCapIcon },
        { name: t('ongoingInternships'), href: `/${role}/ongoing-internships`, icon: AcademicCapIcon },
        { name: t('messages'), href: `/${role}/messages`, icon: ChatBubbleLeftRightIcon },
        ];
      case 'company':
        return [
          ...baseItems,
          { name: t('postInternship'), href: `/${role}/internships`, icon: BuildingOfficeIcon },
          { name: t('manageApplications'), href: `/${role}/applications`, icon: UserGroupIcon },
          { name: t('aiScoring'), href: `/${role}/ai-scoring`, icon: AcademicCapIcon },
          { name: t('interviews'), href: `/${role}/interviews`, icon: ChatBubbleLeftRightIcon },
          { name: t('offers'), href: `/${role}/offers`, icon: BuildingOfficeIcon },
          { name: t('messages'), href: `/${role}/messages`, icon: ChatBubbleLeftRightIcon },
        ];
      case 'faculty':
        return [
          ...baseItems,
          { name: t('studentProgress'), href: `/${role}/students`, icon: UserGroupIcon },
          { name: t('mentorAssignment'), href: `/${role}/mentors`, icon: UserGroupIcon },
          { name: t('creditManagement'), href: `/${role}/credits`, icon: AcademicCapIcon },
          { name: t('collaboration'), href: `/${role}/collaboration`, icon: BuildingOfficeIcon },
          { name: t('messages'), href: `/${role}/messages`, icon: ChatBubbleLeftRightIcon },
        ];
      case 'admin':
        return [
          ...baseItems,
          { name: t('userVerification'), href: `/${role}/users`, icon: UserGroupIcon },
          { name: t('fraudMonitoring'), href: `/${role}/fraud`, icon: ShieldCheckIcon },
          { name: t('platformGovernance'), href: `/${role}/governance`, icon: ShieldCheckIcon },
          { name: t('auditLogs'), href: `/${role}/audit`, icon: AcademicCapIcon },
          { name: t('announcements'), href: `/${role}/announcements`, icon: BellIcon },
        ];
      default:
        return baseItems;
    }
  };

  const navigationItems = getNavigationItems();

  const getRoleIcon = () => {
    switch (role) {
      case 'student':
        return AcademicCapIcon;
      case 'company':
        return BuildingOfficeIcon;
      case 'faculty':
        return UserGroupIcon;
      case 'admin':
        return ShieldCheckIcon;
      default:
        return HomeIcon;
    }
  };

  const RoleIcon = getRoleIcon();

  return (
    <>
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Mobile sidebar */}
      <div className={`fixed inset-0 z-50 lg:hidden ${sidebarOpen ? 'block' : 'hidden'}`}>
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm" onClick={() => setSidebarOpen(false)} />
        <div className="relative flex-1 flex flex-col max-w-xs w-full glass-card">
          <div className="absolute top-0 right-0 -mr-12 pt-2">
            <button
              type="button"
              className="ml-1 flex items-center justify-center h-10 w-10 rounded-full bg-white/20 backdrop-blur-sm hover:bg-white/30 transition-colors"
              onClick={() => setSidebarOpen(false)}
            >
              <XMarkIcon className="h-6 w-6 text-white" />
            </button>
          </div>
          <div className="flex-1 h-0 pt-5 pb-4 overflow-y-auto">
            <div className="flex-shrink-0 flex items-center px-4">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <RoleIcon className="h-6 w-6 text-white" />
                </div>
                <span className="ml-3 text-xl font-bold gradient-text">Prashikshan</span>
              </div>
            </div>
            <nav className="mt-5 px-2 space-y-2">
              {navigationItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`nav-link ${
                      isActive ? 'nav-link-active' : ''
                    }`}
                    onClick={() => setSidebarOpen(false)}
                  >
                    <item.icon
                      className={`mr-4 h-6 w-6 ${
                        isActive ? 'text-blue-500' : 'text-gray-400 group-hover:text-blue-500'
                      }`}
                    />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Desktop sidebar */}
      <div className="hidden lg:flex lg:w-72 lg:flex-col lg:fixed lg:inset-y-0">
        <div className="flex-1 flex flex-col min-h-0 glass-card">
          <div className="flex-1 flex flex-col pt-6 pb-4 overflow-y-auto">
            <div className="flex items-center flex-shrink-0 px-6">
              <div className="flex items-center">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
                  <RoleIcon className="h-6 w-6 text-white" />
                </div>
                <span className="ml-3 text-xl font-bold gradient-text">Prashikshan</span>
              </div>
            </div>
            <nav className="mt-8 flex-1 px-4 space-y-2">
              {navigationItems.map((item) => {
                const isActive = location.pathname === item.href;
                return (
                  <Link
                    key={item.name}
                    to={item.href}
                    className={`nav-link ${
                      isActive ? 'nav-link-active' : ''
                    }`}
                  >
                    <item.icon
                      className={`mr-4 h-6 w-6 ${
                        isActive ? 'text-blue-500' : 'text-gray-400 group-hover:text-blue-500'
                      }`}
                    />
                    {item.name}
                  </Link>
                );
              })}
            </nav>
          </div>
        </div>
      </div>

      {/* Main content */}
      <div className="lg:pl-72 flex flex-col flex-1">
        {/* Top navigation */}
        <div className="sticky top-0 z-10 lg:hidden pl-1 pt-1 sm:pl-3 sm:pt-3 bg-gradient-to-r from-blue-50 to-indigo-50">
          <button
            type="button"
            className="-ml-0.5 -mt-0.5 h-12 w-12 inline-flex items-center justify-center rounded-xl bg-white/80 backdrop-blur-sm text-gray-500 hover:text-gray-900 hover:bg-white/90 shadow-lg transition-all duration-200"
            onClick={() => setSidebarOpen(true)}
          >
            <Bars3Icon className="h-6 w-6" />
          </button>
        </div>

        <div className="flex-1 relative">
          {/* Top bar */}
          <div className="glass-card sticky top-0 z-40">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="flex justify-between items-center py-6">
                <div className="flex items-center">
                  <h1 className="text-3xl font-bold text-gray-900 capitalize">
                    {role} <span className="gradient-text">Dashboard</span>
                  </h1>
                </div>
                
                <div className="flex items-center space-x-6">
                  {/* Enhanced Language Selector */}
                  <div className="relative" ref={languageDropdownRef}>
                    <button 
                      onClick={() => setShowLanguageDropdown(!showLanguageDropdown)}
                      className="flex items-center space-x-2 bg-white/80 backdrop-blur-sm border-2 border-blue-200 rounded-xl px-4 py-2.5 shadow-lg hover:shadow-xl transition-all duration-300 hover:border-blue-300 hover:bg-white/90 cursor-pointer"
                    >
                      <div className="flex items-center space-x-2">
                        <div className="w-6 h-6 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-lg flex items-center justify-center shadow-md">
                          <span className="text-white text-xs font-bold">
                            {language === 'en' ? 'EN' : 'HI'}
                          </span>
                        </div>
                        <span className="text-gray-800 font-medium text-sm">
                          {language === 'en' ? 'English' : 'हिंदी'}
                        </span>
                      </div>
                      <div className="flex items-center space-x-1">
                        <svg 
                          className={`w-4 h-4 text-gray-500 transition-colors duration-200 ${showLanguageDropdown ? 'text-blue-500 rotate-180' : ''}`}
                          fill="none" 
                          stroke="currentColor" 
                          viewBox="0 0 24 24"
                        >
                          <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M19 9l-7 7-7-7" />
                        </svg>
                      </div>
                    </button>
                    
                    {/* Custom Dropdown */}
                    {showLanguageDropdown && (
                      <div className="absolute top-full left-0 mt-2 w-full min-w-[200px] bg-white/95 backdrop-blur-md border border-gray-200 rounded-xl shadow-2xl overflow-hidden z-50 animate-slideUp">
                        <div className="py-2">
                          <button
                            onClick={() => {
                              changeLanguage('en');
                              setShowLanguageDropdown(false);
                            }}
                            className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors duration-200 flex items-center space-x-3 ${
                              language === 'en' 
                                ? 'bg-blue-100 text-blue-700 font-semibold' 
                                : 'text-gray-700 hover:text-blue-600'
                            }`}
                          >
                            <div className={`w-6 h-6 rounded-lg flex items-center justify-center shadow-sm ${
                              language === 'en' 
                                ? 'bg-blue-500 text-white' 
                                : 'bg-gray-100 text-gray-600'
                            }`}>
                              <span className="text-xs font-bold">EN</span>
                            </div>
                            <span className="flex-1">English</span>
                            {language === 'en' && (
                              <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </button>
                          
                          <button
                            onClick={() => {
                              changeLanguage('hi');
                              setShowLanguageDropdown(false);
                            }}
                            className={`w-full px-4 py-3 text-left hover:bg-blue-50 transition-colors duration-200 flex items-center space-x-3 ${
                              language === 'hi' 
                                ? 'bg-blue-100 text-blue-700 font-semibold' 
                                : 'text-gray-700 hover:text-blue-600'
                            }`}
                          >
                            <div className={`w-6 h-6 rounded-lg flex items-center justify-center shadow-sm ${
                              language === 'hi' 
                                ? 'bg-blue-500 text-white' 
                                : 'bg-gray-100 text-gray-600'
                            }`}>
                              <span className="text-xs font-bold">HI</span>
                            </div>
                            <span className="flex-1">हिंदी</span>
                            {language === 'hi' && (
                              <svg className="w-4 h-4 text-blue-500" fill="currentColor" viewBox="0 0 20 20">
                                <path fillRule="evenodd" d="M16.707 5.293a1 1 0 010 1.414l-8 8a1 1 0 01-1.414 0l-4-4a1 1 0 011.414-1.414L8 12.586l7.293-7.293a1 1 0 011.414 0z" clipRule="evenodd" />
                              </svg>
                            )}
                          </button>
                        </div>
                      </div>
                    )}
                  </div>
                  
                  {/* Notifications */}
                  <button 
                    onClick={() => setShowNotifications(true)}
                    className="relative p-3 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-xl transition-all duration-200"
                  >
                    <BellIcon className="h-6 w-6" />
                    {unreadCount > 0 && (
                      <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse">
                        {unreadCount}
                      </span>
                    )}
                  </button>
                  
                  {/* Messages */}
                  <button
                    onClick={() => setShowCommunicationHub(true)}
                    className="p-3 text-gray-400 hover:text-green-500 hover:bg-green-50 rounded-xl transition-all duration-200"
                  >
                    <ChatBubbleLeftRightIcon className="h-6 w-6" />
                  </button>
                  
                  {/* User menu */}
                  <div className="flex items-center space-x-4">
                    <div className="text-right">
                      <p className="text-sm font-semibold text-gray-900">
                        {user?.name || user?.companyName}
                      </p>
                      <p className="text-xs text-gray-500 capitalize font-medium">
                        {role}
                      </p>
                    </div>
                    
                    <div className="flex items-center space-x-2">
                      <Link
                        to={`/${role}/profile`}
                        className="p-3 text-gray-400 hover:text-purple-500 hover:bg-purple-50 rounded-xl transition-all duration-200"
                      >
                        <Cog6ToothIcon className="h-6 w-6" />
                      </Link>
                      
                      <button
                        onClick={handleLogout}
                        className="p-3 text-gray-400 hover:text-red-500 hover:bg-red-50 rounded-xl transition-all duration-200"
                        title="Logout"
                      >
                        <ArrowRightOnRectangleIcon className="h-6 w-6" />
                      </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>

          {/* Main content area */}
          <main className="flex-1">
            <div className="py-8">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                {children}
              </div>
            </div>
          </main>
        </div>
      </div>

      {/* Notifications Modal */}
      {showNotifications && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm animate-fadeIn">
          <div className="glass-card rounded-2xl shadow-2xl w-full max-w-md mx-4 animate-slideUp">
            <div className="p-6">
              <div className="flex items-center justify-between mb-6">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-red-500 to-pink-500 rounded-xl flex items-center justify-center shadow-lg">
                    <BellIcon className="h-6 w-6 text-white" />
                  </div>
                  <div>
                    <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
                    <p className="text-sm text-gray-500">{unreadCount} unread notifications</p>
                  </div>
                </div>
                <button
                  onClick={() => setShowNotifications(false)}
                  className="p-2 text-gray-400 hover:text-red-500 rounded-xl hover:bg-red-50 transition-all duration-300 hover:scale-110"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              </div>

              <div className="space-y-3 max-h-96 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
                {notifications.map((notification) => (
                  <div
                    key={notification.id}
                    onClick={() => handleNotificationClick(notification)}
                    className={`p-4 rounded-xl border transition-all duration-200 hover:shadow-md cursor-pointer hover:scale-105 ${
                      notification.unread 
                        ? 'bg-blue-50 border-blue-200 hover:bg-blue-100' 
                        : 'bg-gray-50 border-gray-200 hover:bg-gray-100'
                    }`}
                  >
                    <div className="flex items-start space-x-3">
                      <div className={`w-3 h-3 rounded-full mt-2 ${
                        notification.unread ? 'bg-blue-500 animate-pulse' : 'bg-gray-300'
                      }`}></div>
                      <div className="flex-1 min-w-0">
                        <h3 className="font-semibold text-gray-900 text-sm">
                          {notification.title}
                        </h3>
                        <p className="text-sm text-gray-600 mt-1">
                          {notification.message}
                        </p>
                        <p className="text-xs text-gray-500 mt-2">
                          {notification.time}
                        </p>
                      </div>
                      <ChevronRightIcon className="h-5 w-5 text-gray-400 mt-1" />
                    </div>
                  </div>
                ))}
              </div>

              {notifications.length === 0 && (
                <div className="text-center py-8">
                  <BellIcon className="h-12 w-12 text-gray-300 mx-auto mb-3" />
                  <p className="text-gray-500">No notifications yet</p>
                </div>
              )}
            </div>
          </div>
        </div>
      )}

      {/* Communication Hub */}
      <CommunicationHub
        isOpen={showCommunicationHub}
        onClose={() => setShowCommunicationHub(false)}
      />
    </div>
    </>
  );
};

export default Layout;
