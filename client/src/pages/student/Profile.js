import React, { useState } from 'react';
import { 
  UserIcon, 
  PencilIcon,
  CheckCircleIcon,
  XCircleIcon,
  PhotoIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  AcademicCapIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'John',
    lastName: 'Doe',
    email: 'john@university.edu',
    phone: '+91 98765 43210',
    dateOfBirth: '2002-05-15',
    gender: 'Male',
    course: 'Computer Science',
    year: '3rd Year',
    university: 'University of Technology',
    gpa: '8.5',
    skills: ['JavaScript', 'React', 'Node.js', 'Python', 'Machine Learning'],
    location: 'Mumbai, Maharashtra',
    linkedin: 'https://linkedin.com/in/johndoe',
    github: 'https://github.com/johndoe',
    portfolio: 'https://johndoe.dev'
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSkillAdd = (skill) => {
    if (skill && !profileData.skills.includes(skill)) {
      setProfileData(prev => ({
        ...prev,
        skills: [...prev.skills, skill]
      }));
    }
  };

  const handleSkillRemove = (skillToRemove) => {
    setProfileData(prev => ({
      ...prev,
      skills: prev.skills.filter(skill => skill !== skillToRemove)
    }));
  };

  const handleSave = () => {
    // Handle saving profile data
    console.log('Saving profile:', profileData);
    setIsEditing(false);
  };

  const handleCancel = () => {
    setIsEditing(false);
    // Reset to original data if needed
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Student Profile</h1>
          <p className="text-gray-600">Manage your personal information and academic details</p>
        </div>
        <div className="flex space-x-3">
          {isEditing ? (
            <>
              <button onClick={handleCancel} className="btn-secondary">
                <XCircleIcon className="h-4 w-4 mr-2" />
                Cancel
              </button>
              <button onClick={handleSave} className="btn-primary">
                <CheckCircleIcon className="h-4 w-4 mr-2" />
                Save Changes
              </button>
            </>
          ) : (
            <button onClick={() => setIsEditing(true)} className="btn-primary">
              <PencilIcon className="h-4 w-4 mr-2" />
              Edit Profile
            </button>
          )}
        </div>
      </div>

      {/* Profile Overview */}
      <div className="card">
        <div className="flex items-start space-x-6">
          {/* Profile Picture */}
          <div className="flex-shrink-0">
            <div className="w-24 h-24 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-xl flex items-center justify-center">
              <UserIcon className="h-12 w-12 text-white" />
            </div>
            {isEditing && (
              <button className="mt-2 text-sm text-blue-600 hover:text-blue-700 flex items-center">
                <PhotoIcon className="h-4 w-4 mr-1" />
                Change Photo
              </button>
            )}
          </div>

          {/* Basic Info */}
          <div className="flex-1">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  First Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="firstName"
                    value={profileData.firstName}
                    onChange={handleInputChange}
                    className="input-field w-full"
                  />
                ) : (
                  <p className="text-lg font-semibold text-gray-900">{profileData.firstName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Last Name
                </label>
                {isEditing ? (
                  <input
                    type="text"
                    name="lastName"
                    value={profileData.lastName}
                    onChange={handleInputChange}
                    className="input-field w-full"
                  />
                ) : (
                  <p className="text-lg font-semibold text-gray-900">{profileData.lastName}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Email
                </label>
                {isEditing ? (
                  <input
                    type="email"
                    name="email"
                    value={profileData.email}
                    onChange={handleInputChange}
                    className="input-field w-full"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.email}</p>
                )}
              </div>

              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Phone
                </label>
                {isEditing ? (
                  <input
                    type="tel"
                    name="phone"
                    value={profileData.phone}
                    onChange={handleInputChange}
                    className="input-field w-full"
                  />
                ) : (
                  <p className="text-gray-900">{profileData.phone}</p>
                )}
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Academic Information */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Academic Information</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Course
            </label>
            {isEditing ? (
              <input
                type="text"
                name="course"
                value={profileData.course}
                onChange={handleInputChange}
                className="input-field w-full"
              />
            ) : (
              <p className="text-gray-900">{profileData.course}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Year
            </label>
            {isEditing ? (
              <select
                name="year"
                value={profileData.year}
                onChange={handleInputChange}
                className="input-field w-full"
              >
                <option value="1st Year">1st Year</option>
                <option value="2nd Year">2nd Year</option>
                <option value="3rd Year">3rd Year</option>
                <option value="4th Year">4th Year</option>
                <option value="5th Year">5th Year</option>
              </select>
            ) : (
              <p className="text-gray-900">{profileData.year}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              University
            </label>
            {isEditing ? (
              <input
                type="text"
                name="university"
                value={profileData.university}
                onChange={handleInputChange}
                className="input-field w-full"
              />
            ) : (
              <p className="text-gray-900">{profileData.university}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              GPA
            </label>
            {isEditing ? (
              <input
                type="number"
                step="0.1"
                name="gpa"
                value={profileData.gpa}
                onChange={handleInputChange}
                className="input-field w-full"
              />
            ) : (
              <p className="text-gray-900">{profileData.gpa}/10.0</p>
            )}
          </div>
        </div>
      </div>

      {/* Skills */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Skills</h2>
        <div className="flex flex-wrap gap-2 mb-4">
          {profileData.skills.map((skill, index) => (
            <span
              key={index}
              className="px-3 py-1 bg-blue-100 text-blue-800 text-sm rounded-full font-medium flex items-center space-x-2"
            >
              <span>{skill}</span>
              {isEditing && (
                <button
                  onClick={() => handleSkillRemove(skill)}
                  className="text-blue-600 hover:text-blue-800"
                >
                  <XCircleIcon className="h-4 w-4" />
                </button>
              )}
            </span>
          ))}
        </div>
        {isEditing && (
          <div className="flex space-x-2">
            <input
              type="text"
              placeholder="Add a skill..."
              className="input-field flex-1"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  handleSkillAdd(e.target.value);
                  e.target.value = '';
                }
              }}
            />
            <button
              type="button"
              onClick={(e) => {
                const input = e.target.previousElementSibling;
                handleSkillAdd(input.value);
                input.value = '';
              }}
              className="btn-secondary"
            >
              Add
            </button>
          </div>
        )}
      </div>

      {/* Contact & Social */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact & Social Links</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              <MapPinIcon className="h-4 w-4 inline mr-1" />
              Location
            </label>
            {isEditing ? (
              <input
                type="text"
                name="location"
                value={profileData.location}
                onChange={handleInputChange}
                className="input-field w-full"
              />
            ) : (
              <p className="text-gray-900">{profileData.location}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              LinkedIn
            </label>
            {isEditing ? (
              <input
                type="url"
                name="linkedin"
                value={profileData.linkedin}
                onChange={handleInputChange}
                className="input-field w-full"
              />
            ) : (
              <a href={profileData.linkedin} className="text-blue-600 hover:text-blue-700">
                {profileData.linkedin}
              </a>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              GitHub
            </label>
            {isEditing ? (
              <input
                type="url"
                name="github"
                value={profileData.github}
                onChange={handleInputChange}
                className="input-field w-full"
              />
            ) : (
              <a href={profileData.github} className="text-blue-600 hover:text-blue-700">
                {profileData.github}
              </a>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Portfolio
            </label>
            {isEditing ? (
              <input
                type="url"
                name="portfolio"
                value={profileData.portfolio}
                onChange={handleInputChange}
                className="input-field w-full"
              />
            ) : (
              <a href={profileData.portfolio} className="text-blue-600 hover:text-blue-700">
                {profileData.portfolio}
              </a>
            )}
          </div>
        </div>
      </div>

      {/* Statistics */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Profile Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">5</div>
            <div className="text-sm text-gray-600">Applications</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">2</div>
            <div className="text-sm text-gray-600">Accepted</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">3</div>
            <div className="text-sm text-gray-600">Interviews</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">85%</div>
            <div className="text-sm text-gray-600">Profile Complete</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
