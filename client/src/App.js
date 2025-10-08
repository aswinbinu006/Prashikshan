import React from 'react';
import { BrowserRouter as Router, Routes, Route, Navigate } from 'react-router-dom';
import { QueryClient, QueryClientProvider } from 'react-query';
import { Toaster } from 'react-hot-toast';

// Context
import { AuthProvider } from './contexts/AuthContext';
import { LanguageProvider } from './contexts/LanguageContext';

// Components
import ProtectedRoute from './components/ProtectedRoute';
import Layout from './components/Layout';
import LoadingSpinner from './components/LoadingSpinner';

// Pages
import LandingPage from './pages/LandingPage';
import LoginPage from './pages/LoginPage';
import StudentDashboard from './pages/StudentDashboard';
import CompanyDashboard from './pages/CompanyDashboard';
import FacultyDashboard from './pages/FacultyDashboard';
import AdminDashboard from './pages/AdminDashboard';
import NotFound from './pages/NotFound';

// Student Pages
import InternshipsList from './pages/student/InternshipsList';
import InternshipDetail from './pages/student/InternshipDetail';
import ApplicationsList from './pages/student/ApplicationsList';
import SkillGapAnalysis from './pages/student/SkillGapAnalysis';
import JobSuggestions from './pages/student/JobSuggestions';
import Certificates from './pages/student/Certificates';
import CourseCertificates from './pages/student/CourseCertificates';
import OngoingInternships from './pages/student/OngoingInternships';
import StudentMessages from './pages/student/Messages';
import StudentProfile from './pages/student/Profile';

// Company Pages
import InternshipsManagement from './pages/company/InternshipsManagement';
import PostInternship from './pages/company/PostInternship';
import ApplicationsManagement from './pages/company/ApplicationsManagement';
import AIScoring from './pages/company/AIScoring';
import InterviewsManagement from './pages/company/InterviewsManagement';
import OffersManagement from './pages/company/OffersManagement';
import CompanyMessages from './pages/company/Messages';
import CompanyProfile from './pages/company/Profile';

// Create a client
const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: 1,
      refetchOnWindowFocus: false,
    },
  },
});

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <LanguageProvider>
        <AuthProvider>
          <Router>
            <div className="App">
              <Toaster
                position="top-right"
                toastOptions={{
                  duration: 4000,
                  style: {
                    background: '#363636',
                    color: '#fff',
                  },
                  success: {
                    duration: 3000,
                    iconTheme: {
                      primary: '#10B981',
                      secondary: '#fff',
                    },
                  },
                  error: {
                    duration: 5000,
                    iconTheme: {
                      primary: '#EF4444',
                      secondary: '#fff',
                    },
                  },
                }}
              />
              
              <Routes>
                {/* Public Routes */}
                <Route path="/" element={<LandingPage />} />
                <Route path="/login" element={<LoginPage />} />
                <Route path="/superadmin/login" element={<LoginPage isAdmin={true} />} />
                
                {/* Protected Routes */}
                <Route path="/student" element={
                  <ProtectedRoute role="student">
                    <Layout>
                      <StudentDashboard />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/student/internships" element={
                  <ProtectedRoute role="student">
                    <Layout>
                      <InternshipsList />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/student/internships/:id" element={
                  <ProtectedRoute role="student">
                    <Layout>
                      <InternshipDetail />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/student/applications" element={
                  <ProtectedRoute role="student">
                    <Layout>
                      <ApplicationsList />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/student/skill-gap" element={
                  <ProtectedRoute role="student">
                    <Layout>
                      <SkillGapAnalysis />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/student/suggestions" element={
                  <ProtectedRoute role="student">
                    <Layout>
                      <JobSuggestions />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/student/certificates" element={
                  <ProtectedRoute role="student">
                    <Layout>
                      <Certificates />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/student/course-certificates" element={
                  <ProtectedRoute role="student">
                    <Layout>
                      <CourseCertificates />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/student/ongoing-internships" element={
                  <ProtectedRoute role="student">
                    <Layout>
                      <OngoingInternships />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/student/messages" element={
                  <ProtectedRoute role="student">
                    <Layout>
                      <StudentMessages />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/student/profile" element={
                  <ProtectedRoute role="student">
                    <Layout>
                      <StudentProfile />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/company" element={
                  <ProtectedRoute role="company">
                    <Layout>
                      <CompanyDashboard />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/company/internships" element={
                  <ProtectedRoute role="company">
                    <Layout>
                      <InternshipsManagement />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/company/internships/new" element={
                  <ProtectedRoute role="company">
                    <Layout>
                      <PostInternship />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/company/applications" element={
                  <ProtectedRoute role="company">
                    <Layout>
                      <ApplicationsManagement />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/company/ai-scoring" element={
                  <ProtectedRoute role="company">
                    <Layout>
                      <AIScoring />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/company/interviews" element={
                  <ProtectedRoute role="company">
                    <Layout>
                      <InterviewsManagement />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/company/offers" element={
                  <ProtectedRoute role="company">
                    <Layout>
                      <OffersManagement />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/company/messages" element={
                  <ProtectedRoute role="company">
                    <Layout>
                      <CompanyMessages />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/company/profile" element={
                  <ProtectedRoute role="company">
                    <Layout>
                      <CompanyProfile />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/faculty/*" element={
                  <ProtectedRoute role="faculty">
                    <Layout>
                      <FacultyDashboard />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                <Route path="/admin/*" element={
                  <ProtectedRoute role="admin">
                    <Layout>
                      <AdminDashboard />
                    </Layout>
                  </ProtectedRoute>
                } />
                
                {/* 404 Route */}
                <Route path="*" element={<NotFound />} />
              </Routes>
            </div>
          </Router>
        </AuthProvider>
      </LanguageProvider>
    </QueryClientProvider>
  );
}

export default App;
