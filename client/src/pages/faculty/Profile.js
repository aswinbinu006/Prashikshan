import React, { useState } from 'react';
import { 
  AcademicCapIcon, 
  PencilIcon,
  CheckCircleIcon,
  XCircleIcon,
  PhotoIcon,
  MapPinIcon,
  PhoneIcon,
  EnvelopeIcon,
  BuildingOfficeIcon,
  CalendarIcon
} from '@heroicons/react/24/outline';

const Profile = () => {
  const [isEditing, setIsEditing] = useState(false);
  const [profileData, setProfileData] = useState({
    firstName: 'Dr. Sarah',
    lastName: 'Wilson',
    email: 'sarah.wilson@university.edu',
    phone: '+91 98765 43210',
    department: 'Computer Science',
    designation: 'Professor',
    specialization: 'Machine Learning',
    experience: '8 years',
    university: 'University of Technology',
    location: 'Mumbai, Maharashtra',
    linkedin: 'https://linkedin.com/in/sarahwilson',
    research: 'AI and Machine Learning applications in education',
    publications: 25,
    students: 15
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setProfileData(prev => ({
      ...prev,
      [name]: value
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
          <h1 className="text-2xl font-bold text-gray-900">Faculty Profile</h1>
          <p className="text-gray-600">Manage your academic profile and information</p>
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
            <div className="w-24 h-24 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
              <AcademicCapIcon className="h-12 w-12 text-white" />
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
              Department
            </label>
            {isEditing ? (
              <input
                type="text"
                name="department"
                value={profileData.department}
                onChange={handleInputChange}
                className="input-field w-full"
              />
            ) : (
              <p className="text-gray-900">{profileData.department}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Designation
            </label>
            {isEditing ? (
              <select
                name="designation"
                value={profileData.designation}
                onChange={handleInputChange}
                className="input-field w-full"
              >
                <option value="Professor">Professor</option>
                <option value="Associate Professor">Associate Professor</option>
                <option value="Assistant Professor">Assistant Professor</option>
                <option value="Lecturer">Lecturer</option>
              </select>
            ) : (
              <p className="text-gray-900">{profileData.designation}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Specialization
            </label>
            {isEditing ? (
              <input
                type="text"
                name="specialization"
                value={profileData.specialization}
                onChange={handleInputChange}
                className="input-field w-full"
              />
            ) : (
              <p className="text-gray-900">{profileData.specialization}</p>
            )}
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Experience
            </label>
            {isEditing ? (
              <input
                type="text"
                name="experience"
                value={profileData.experience}
                onChange={handleInputChange}
                className="input-field w-full"
              />
            ) : (
              <p className="text-gray-900">{profileData.experience}</p>
            )}
          </div>

          <div className="md:col-span-2">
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
        </div>
      </div>

      {/* Research Information */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Research & Publications</h2>
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Research Interests
            </label>
            {isEditing ? (
              <textarea
                name="research"
                value={profileData.research}
                onChange={handleInputChange}
                rows={3}
                className="input-field w-full"
              />
            ) : (
              <p className="text-gray-900">{profileData.research}</p>
            )}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Publications
              </label>
              {isEditing ? (
                <input
                  type="number"
                  name="publications"
                  value={profileData.publications}
                  onChange={handleInputChange}
                  className="input-field w-full"
                />
              ) : (
                <p className="text-gray-900">{profileData.publications} papers</p>
              )}
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Current Students
              </label>
              {isEditing ? (
                <input
                  type="number"
                  name="students"
                  value={profileData.students}
                  onChange={handleInputChange}
                  className="input-field w-full"
                />
              ) : (
                <p className="text-gray-900">{profileData.students} students</p>
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Contact Information */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Contact Information</h2>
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
        </div>
      </div>

      {/* Statistics */}
      <div className="card">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Faculty Statistics</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
          <div className="text-center">
            <div className="text-3xl font-bold text-blue-600 mb-2">{profileData.students}</div>
            <div className="text-sm text-gray-600">Current Students</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-green-600 mb-2">{profileData.publications}</div>
            <div className="text-sm text-gray-600">Publications</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-purple-600 mb-2">8</div>
            <div className="text-sm text-gray-600">Years Experience</div>
          </div>
          <div className="text-center">
            <div className="text-3xl font-bold text-orange-600 mb-2">4.8</div>
            <div className="text-sm text-gray-600">Average Rating</div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
