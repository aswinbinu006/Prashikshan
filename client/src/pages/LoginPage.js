import React, { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useAuth } from '../contexts/AuthContext';
import { useLanguage } from '../contexts/LanguageContext';
import { 
  AcademicCapIcon, 
  BuildingOfficeIcon, 
  UserGroupIcon, 
  ShieldCheckIcon,
  EyeIcon,
  EyeSlashIcon
} from '@heroicons/react/24/outline';

const LoginPage = ({ isAdmin = false }) => {
  const { t, language, changeLanguage } = useLanguage();
  const { login, registerStudent, registerCompany, registerFaculty, loading } = useAuth();
  const navigate = useNavigate();
  
  const [activeTab, setActiveTab] = useState('login');
  const [showPassword, setShowPassword] = useState(false);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    role: 'student',
    apaarId: '',
    name: '',
    dateOfBirth: '',
    college: '',
    course: '',
    year: '',
    companyName: '',
    businessEmail: '',
    industry: '',
    companySize: '',
    website: '',
    description: '',
    institutionEmail: '',
    institution: '',
    department: '',
    designation: ''
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleLogin = async (e) => {
    e.preventDefault();
    const result = await login({
      email: formData.email,
      password: formData.password,
      role: formData.role
    });
    
    if (result.success) {
      const redirectPath = isAdmin ? '/admin' : `/${formData.role}`;
      navigate(redirectPath);
    }
  };

  const handleStudentRegister = async (e) => {
    e.preventDefault();
    const result = await registerStudent({
      apaarId: formData.apaarId,
      name: formData.name,
      dateOfBirth: formData.dateOfBirth,
      college: formData.college,
      course: formData.course,
      year: formData.year
    });
    
    if (result.success) {
      navigate('/student');
    }
  };

  const handleCompanyRegister = async (e) => {
    e.preventDefault();
    const result = await registerCompany({
      businessEmail: formData.businessEmail,
      password: formData.password,
      companyName: formData.companyName,
      industry: formData.industry,
      companySize: formData.companySize,
      website: formData.website,
      description: formData.description
    });
    
    if (result.success) {
      navigate('/login');
    }
  };

  const handleFacultyRegister = async (e) => {
    e.preventDefault();
    const result = await registerFaculty({
      institutionEmail: formData.institutionEmail,
      password: formData.password,
      name: formData.name,
      institution: formData.institution,
      department: formData.department,
      designation: formData.designation
    });
    
    if (result.success) {
      navigate('/login');
    }
  };

  const roleOptions = [
    { value: 'student', label: 'Student', icon: AcademicCapIcon, color: 'blue' },
    { value: 'company', label: 'Company', icon: BuildingOfficeIcon, color: 'green' },
    { value: 'faculty', label: 'Faculty', icon: UserGroupIcon, color: 'purple' }
  ];

  if (isAdmin) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-red-50 to-gray-50 flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <ShieldCheckIcon className="mx-auto h-12 w-12 text-red-600" />
            <h2 className="mt-6 text-3xl font-bold text-gray-900">
              Admin Login
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              Hidden admin access route
            </p>
          </div>
          
          <form className="mt-8 space-y-6" onSubmit={handleLogin}>
            <div>
              <label className="label">
                Admin Email
              </label>
              <input
                name="email"
                type="email"
                required
                value={formData.email}
                onChange={handleInputChange}
                className="input-field"
                placeholder="admin@prashikshan.com"
              />
            </div>
            
            <div>
              <label className="label">
                Password
              </label>
              <div className="relative">
                <input
                  name="password"
                  type={showPassword ? 'text' : 'password'}
                  required
                  value={formData.password}
                  onChange={handleInputChange}
                  className="input-field pr-10"
                  placeholder="Enter admin password"
                />
                <button
                  type="button"
                  className="absolute inset-y-0 right-0 pr-3 flex items-center"
                  onClick={() => setShowPassword(!showPassword)}
                >
                  {showPassword ? (
                    <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                  ) : (
                    <EyeIcon className="h-5 w-5 text-gray-400" />
                  )}
                </button>
              </div>
            </div>
            
            <input type="hidden" name="role" value="admin" />
            
            <button
              type="submit"
              disabled={loading}
              className="w-full btn-primary bg-red-600 hover:bg-red-700"
            >
              {loading ? 'Signing in...' : 'Admin Login'}
            </button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-primary-50 to-secondary-50">
      {/* Header */}
      <header className="bg-white shadow-sm">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex justify-between items-center py-4">
            <Link to="/" className="text-2xl font-bold text-primary-600">
              Prashikshan
            </Link>
            <div className="flex items-center space-x-4">
              <select
                value={language}
                onChange={(e) => changeLanguage(e.target.value)}
                className="language-selector text-sm"
              >
                <option value="en">English</option>
                <option value="hi">हिंदी</option>
              </select>
              <Link to="/" className="text-gray-600 hover:text-gray-900">
                Back to Home
              </Link>
            </div>
          </div>
        </div>
      </header>

      <div className="flex items-center justify-center py-12 px-4 sm:px-6 lg:px-8">
        <div className="max-w-md w-full space-y-8">
          <div className="text-center">
            <h2 className="mt-6 text-3xl font-bold text-gray-900">
              {activeTab === 'login' ? 'Sign In' : 'Create Account'}
            </h2>
            <p className="mt-2 text-sm text-gray-600">
              {activeTab === 'login' 
                ? 'Access your dashboard' 
                : 'Join the Prashikshan platform'
              }
            </p>
          </div>

          {/* Tab Navigation */}
          <div className="flex rounded-lg bg-gray-100 p-1">
            <button
              onClick={() => setActiveTab('login')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'login'
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Login
            </button>
            <button
              onClick={() => setActiveTab('register')}
              className={`flex-1 py-2 px-4 rounded-md text-sm font-medium transition-colors ${
                activeTab === 'register'
                  ? 'bg-white text-primary-600 shadow-sm'
                  : 'text-gray-600 hover:text-gray-900'
              }`}
            >
              Register
            </button>
          </div>

          {/* Login Form */}
          {activeTab === 'login' && (
            <form className="mt-8 space-y-6" onSubmit={handleLogin}>
              <div>
                <label className="label">Email</label>
                <input
                  name="email"
                  type="email"
                  required
                  value={formData.email}
                  onChange={handleInputChange}
                  className="input-field"
                  placeholder={t('enterEmail')}
                />
              </div>

              <div>
                <label className="label">Password</label>
                <div className="relative">
                  <input
                    name="password"
                    type={showPassword ? 'text' : 'password'}
                    required
                    value={formData.password}
                    onChange={handleInputChange}
                    className="input-field pr-10"
                    placeholder={t('enterPassword')}
                  />
                  <button
                    type="button"
                    className="absolute inset-y-0 right-0 pr-3 flex items-center"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    {showPassword ? (
                      <EyeSlashIcon className="h-5 w-5 text-gray-400" />
                    ) : (
                      <EyeIcon className="h-5 w-5 text-gray-400" />
                    )}
                  </button>
                </div>
              </div>

              <div>
                <label className="label">Role</label>
                <select
                  name="role"
                  value={formData.role}
                  onChange={handleInputChange}
                  className="input-field"
                >
                  {roleOptions.map((role) => (
                    <option key={role.value} value={role.value}>
                      {role.label}
                    </option>
                  ))}
                </select>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="w-full btn-primary"
              >
                {loading ? 'Signing in...' : 'Sign In'}
              </button>
            </form>
          )}

          {/* Registration Form */}
          {activeTab === 'register' && (
            <div className="mt-8 space-y-6">
              {/* Role Selection */}
              <div>
                <label className="label">I am a:</label>
                <div className="grid grid-cols-1 gap-3">
                  {roleOptions.map((role) => (
                    <button
                      key={role.value}
                      type="button"
                      onClick={() => setFormData(prev => ({ ...prev, role: role.value }))}
                      className={`p-4 border-2 rounded-lg text-left transition-colors ${
                        formData.role === role.value
                          ? `border-${role.color}-500 bg-${role.color}-50`
                          : 'border-gray-200 hover:border-gray-300'
                      }`}
                    >
                      <div className="flex items-center">
                        <role.icon className={`h-6 w-6 text-${role.color}-600 mr-3`} />
                        <span className="font-medium">{role.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              </div>

              {/* Student Registration */}
              {formData.role === 'student' && (
                <form onSubmit={handleStudentRegister} className="space-y-4">
                  <div>
                    <label className="label">APAAR/ABC ID *</label>
                    <input
                      name="apaarId"
                      type="text"
                      required
                      value={formData.apaarId}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Enter your APAAR ID"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Full Name *</label>
                    <input
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder={t('enterName')}
                    />
                  </div>
                  
                  <div>
                    <label className="label">Date of Birth *</label>
                    <input
                      name="dateOfBirth"
                      type="date"
                      required
                      value={formData.dateOfBirth}
                      onChange={handleInputChange}
                      className="input-field"
                    />
                  </div>
                  
                  <div>
                    <label className="label">College/University *</label>
                    <input
                      name="college"
                      type="text"
                      required
                      value={formData.college}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Enter your college name"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Course *</label>
                    <input
                      name="course"
                      type="text"
                      required
                      value={formData.course}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="e.g., Computer Science Engineering"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Year *</label>
                    <select
                      name="year"
                      required
                      value={formData.year}
                      onChange={handleInputChange}
                      className="input-field"
                    >
                      <option value="">Select Year</option>
                      <option value="1st Year">1st Year</option>
                      <option value="2nd Year">2nd Year</option>
                      <option value="3rd Year">3rd Year</option>
                      <option value="4th Year">4th Year</option>
                      <option value="5th Year">5th Year</option>
                    </select>
                  </div>
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary"
                  >
                    {loading ? 'Creating Account...' : 'Create Student Account'}
                  </button>
                </form>
              )}

              {/* Company Registration */}
              {formData.role === 'company' && (
                <form onSubmit={handleCompanyRegister} className="space-y-4">
                  <div>
                    <label className="label">Company Name *</label>
                    <input
                      name="companyName"
                      type="text"
                      required
                      value={formData.companyName}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Enter company name"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Business Email *</label>
                    <input
                      name="businessEmail"
                      type="email"
                      required
                      value={formData.businessEmail}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="company@example.com"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Password *</label>
                    <input
                      name="password"
                      type="password"
                      required
                      value={formData.password}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Create a strong password"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Industry *</label>
                    <input
                      name="industry"
                      type="text"
                      required
                      value={formData.industry}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="e.g., Technology, Healthcare, Finance"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Company Size *</label>
                    <select
                      name="companySize"
                      required
                      value={formData.companySize}
                      onChange={handleInputChange}
                      className="input-field"
                    >
                      <option value="">Select Company Size</option>
                      <option value="1-10">1-10 employees</option>
                      <option value="11-50">11-50 employees</option>
                      <option value="51-200">51-200 employees</option>
                      <option value="201-500">201-500 employees</option>
                      <option value="500+">500+ employees</option>
                    </select>
                  </div>
                  
                  <div>
                    <label className="label">Website</label>
                    <input
                      name="website"
                      type="url"
                      value={formData.website}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="https://www.company.com"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Company Description</label>
                    <textarea
                      name="description"
                      value={formData.description}
                      onChange={handleInputChange}
                      className="input-field"
                      rows="3"
                      placeholder="Brief description of your company"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary"
                  >
                    {loading ? 'Creating Account...' : 'Create Company Account'}
                  </button>
                </form>
              )}

              {/* Faculty Registration */}
              {formData.role === 'faculty' && (
                <form onSubmit={handleFacultyRegister} className="space-y-4">
                  <div>
                    <label className="label">Full Name *</label>
                    <input
                      name="name"
                      type="text"
                      required
                      value={formData.name}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder={t('enterName')}
                    />
                  </div>
                  
                  <div>
                    <label className="label">Institution Email *</label>
                    <input
                      name="institutionEmail"
                      type="email"
                      required
                      value={formData.institutionEmail}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="faculty@university.edu"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Password *</label>
                    <input
                      name="password"
                      type="password"
                      required
                      value={formData.password}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="Create a strong password"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Institution *</label>
                    <input
                      name="institution"
                      type="text"
                      required
                      value={formData.institution}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="University/College name"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Department *</label>
                    <input
                      name="department"
                      type="text"
                      required
                      value={formData.department}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="e.g., Computer Science, Engineering"
                    />
                  </div>
                  
                  <div>
                    <label className="label">Designation *</label>
                    <input
                      name="designation"
                      type="text"
                      required
                      value={formData.designation}
                      onChange={handleInputChange}
                      className="input-field"
                      placeholder="e.g., Professor, Assistant Professor"
                    />
                  </div>
                  
                  <button
                    type="submit"
                    disabled={loading}
                    className="w-full btn-primary"
                  >
                    {loading ? 'Creating Account...' : 'Create Faculty Account'}
                  </button>
                </form>
              )}
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default LoginPage;
