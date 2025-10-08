import React, { createContext, useContext, useState, useEffect } from 'react';

const LanguageContext = createContext();

const translations = {
  en: {
    // Common
    welcome: 'Welcome',
    login: 'Login',
    logout: 'Logout',
    register: 'Register',
    submit: 'Submit',
    cancel: 'Cancel',
    save: 'Save',
    edit: 'Edit',
    delete: 'Delete',
    view: 'View',
    back: 'Back',
    next: 'Next',
    previous: 'Previous',
    loading: 'Loading...',
    error: 'Error',
    success: 'Success',
    warning: 'Warning',
    info: 'Information',
    
    // Navigation
    dashboard: 'Dashboard',
    internships: 'Internships',
    applications: 'Applications',
    profile: 'Profile',
    messages: 'Messages',
    settings: 'Settings',
    
    // Student specific
    browseInternships: 'Browse Internships',
    myApplications: 'My Applications',
    skillGapAnalysis: 'Skill Gap Analysis',
    jobSuggestions: 'Job Suggestions',
    certificates: 'Certificates',
    internshipCertificates: 'Internship Certificate',
    courseCertificates: 'Course Certificates',
    ongoingInternships: 'Ongoing Internships',
    progressTracker: 'Progress Tracker',
    
    // Company specific
    postInternship: 'Post Internship',
    manageApplications: 'Manage Applications',
    aiScoring: 'AI Scoring',
    interviews: 'Interviews',
    offers: 'Offers',
    
    // Faculty specific
    studentProgress: 'Student Progress',
    mentorAssignment: 'Mentor Assignment',
    creditManagement: 'Credit Management',
    collaboration: 'Collaboration',
    
    // Admin specific
    userVerification: 'User Verification',
    fraudMonitoring: 'Fraud Monitoring',
    platformGovernance: 'Platform Governance',
    auditLogs: 'Audit Logs',
    announcements: 'Announcements',
    
    // Status
    applied: 'Applied',
    waitlist: 'Waitlist',
    quiz: 'Quiz',
    shortlisted: 'Shortlisted',
    offer: 'Offer',
    active: 'Active',
    completed: 'Completed',
    rejected: 'Rejected',
    
    // Forms
    name: 'Name',
    email: 'Email',
    password: 'Password',
    confirmPassword: 'Confirm Password',
    phone: 'Phone',
    address: 'Address',
    skills: 'Skills',
    experience: 'Experience',
    education: 'Education',
    
    // Messages
    loginSuccess: 'Login successful!',
    logoutSuccess: 'Logged out successfully',
    registrationSuccess: 'Registration successful!',
    updateSuccess: 'Update successful!',
    deleteSuccess: 'Delete successful!',
    errorOccurred: 'An error occurred',
    accessDenied: 'Access denied',
    notFound: 'Not found',
    
    // Placeholders
    enterName: 'Enter your name',
    enterEmail: 'Enter your email',
    enterPassword: 'Enter your password',
    searchInternships: 'Search internships...',
    selectDomain: 'Select domain',
    selectMode: 'Select mode',
    
    // Descriptions
    platformDescription: 'AI-powered internship management platform connecting students, companies, and faculty',
    studentDescription: 'Find internships, track applications, and develop skills with AI guidance',
    companyDescription: 'Post internships, manage applications, and find the best candidates with AI',
    facultyDescription: 'Monitor student progress, manage credits, and ensure quality education',
    adminDescription: 'Oversee platform operations, verify users, and maintain security'
  },
  
  hi: {
    // Common
    welcome: 'स्वागत',
    login: 'लॉगिन',
    logout: 'लॉग आउट',
    register: 'रजिस्टर',
    submit: 'जमा करें',
    cancel: 'रद्द करें',
    save: 'सहेजें',
    edit: 'संपादित करें',
    delete: 'हटाएं',
    view: 'देखें',
    back: 'वापस',
    next: 'अगला',
    previous: 'पिछला',
    loading: 'लोड हो रहा है...',
    error: 'त्रुटि',
    success: 'सफलता',
    warning: 'चेतावनी',
    info: 'जानकारी',
    
    // Navigation
    dashboard: 'डैशबोर्ड',
    internships: 'इंटर्नशिप',
    applications: 'आवेदन',
    profile: 'प्रोफाइल',
    messages: 'संदेश',
    settings: 'सेटिंग्स',
    
    // Student specific
    browseInternships: 'इंटर्नशिप ब्राउज़ करें',
    myApplications: 'मेरे आवेदन',
    skillGapAnalysis: 'स्किल गैप विश्लेषण',
    jobSuggestions: 'नौकरी सुझाव',
    certificates: 'प्रमाणपत्र',
    progressTracker: 'प्रगति ट्रैकर',
    
    // Company specific
    postInternship: 'इंटर्नशिप पोस्ट करें',
    manageApplications: 'आवेदन प्रबंधन',
    aiScoring: 'AI स्कोरिंग',
    interviews: 'इंटरव्यू',
    offers: 'ऑफर',
    
    // Faculty specific
    studentProgress: 'छात्र प्रगति',
    mentorAssignment: 'मेंटर असाइनमेंट',
    creditManagement: 'क्रेडिट प्रबंधन',
    collaboration: 'सहयोग',
    
    // Admin specific
    userVerification: 'उपयोगकर्ता सत्यापन',
    fraudMonitoring: 'धोखाधड़ी निगरानी',
    platformGovernance: 'प्लेटफॉर्म शासन',
    auditLogs: 'ऑडिट लॉग',
    announcements: 'घोषणाएं',
    
    // Status
    applied: 'आवेदित',
    waitlist: 'वेटलिस्ट',
    quiz: 'क्विज़',
    shortlisted: 'शॉर्टलिस्टेड',
    offer: 'ऑफर',
    active: 'सक्रिय',
    completed: 'पूर्ण',
    rejected: 'अस्वीकृत',
    
    // Forms
    name: 'नाम',
    email: 'ईमेल',
    password: 'पासवर्ड',
    confirmPassword: 'पासवर्ड की पुष्टि करें',
    phone: 'फोन',
    address: 'पता',
    skills: 'कौशल',
    experience: 'अनुभव',
    education: 'शिक्षा',
    
    // Messages
    loginSuccess: 'लॉगिन सफल!',
    logoutSuccess: 'सफलतापूर्वक लॉग आउट',
    registrationSuccess: 'रजिस्ट्रेशन सफल!',
    updateSuccess: 'अपडेट सफल!',
    deleteSuccess: 'हटाना सफल!',
    errorOccurred: 'एक त्रुटि हुई',
    accessDenied: 'पहुंच अस्वीकृत',
    notFound: 'नहीं मिला',
    
    // Placeholders
    enterName: 'अपना नाम दर्ज करें',
    enterEmail: 'अपना ईमेल दर्ज करें',
    enterPassword: 'अपना पासवर्ड दर्ज करें',
    searchInternships: 'इंटर्नशिप खोजें...',
    selectDomain: 'डोमेन चुनें',
    selectMode: 'मोड चुनें',
    
    // Descriptions
    platformDescription: 'AI-संचालित इंटर्नशिप प्रबंधन प्लेटफॉर्म जो छात्रों, कंपनियों और संकाय को जोड़ता है',
    studentDescription: 'इंटर्नशिप खोजें, आवेदन ट्रैक करें, और AI मार्गदर्शन के साथ कौशल विकसित करें',
    companyDescription: 'इंटर्नशिप पोस्ट करें, आवेदन प्रबंधित करें, और AI के साथ सर्वश्रेष्ठ उम्मीदवार खोजें',
    facultyDescription: 'छात्र प्रगति की निगरानी करें, क्रेडिट प्रबंधित करें, और गुणवत्तापूर्ण शिक्षा सुनिश्चित करें',
    adminDescription: 'प्लेटफॉर्म संचालन की निगरानी करें, उपयोगकर्ताओं को सत्यापित करें, और सुरक्षा बनाए रखें'
  }
};

export const LanguageProvider = ({ children }) => {
  const [language, setLanguage] = useState(() => {
    const savedLanguage = localStorage.getItem('language');
    return savedLanguage || 'en';
  });

  useEffect(() => {
    localStorage.setItem('language', language);
  }, [language]);

  const t = (key) => {
    return translations[language][key] || key;
  };

  const changeLanguage = (newLanguage) => {
    setLanguage(newLanguage);
  };

  const value = {
    language,
    changeLanguage,
    t
  };

  return (
    <LanguageContext.Provider value={value}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};

export default LanguageContext;
