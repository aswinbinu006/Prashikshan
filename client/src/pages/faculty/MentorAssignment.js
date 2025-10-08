import React, { useState } from 'react';
import { 
  UserPlusIcon, 
  UserGroupIcon,
  AcademicCapIcon,
  ClockIcon,
  CheckCircleIcon,
  MagnifyingGlassIcon,
  XMarkIcon,
  EyeIcon
} from '@heroicons/react/24/outline';
import toast from 'react-hot-toast';

const MentorAssignment = () => {
  // Mock data for demonstration
  const mentors = [
    {
      id: 1,
      name: 'Dr. Sarah Wilson',
      department: 'Computer Science',
      specialization: 'Machine Learning',
      currentStudents: 3,
      maxStudents: 5,
      rating: 4.8,
      experience: '8 years',
      status: 'available'
    },
    {
      id: 2,
      name: 'Prof. Mike Johnson',
      department: 'Information Technology',
      specialization: 'Software Engineering',
      currentStudents: 5,
      maxStudents: 6,
      rating: 4.6,
      experience: '12 years',
      status: 'available'
    },
    {
      id: 3,
      name: 'Dr. Lisa Chen',
      department: 'Data Science',
      specialization: 'Big Data Analytics',
      currentStudents: 4,
      maxStudents: 4,
      rating: 4.9,
      experience: '6 years',
      status: 'full'
    }
  ];

  const students = [
    {
      id: 1,
      name: 'John Doe',
      course: 'Computer Science',
      year: '3rd Year',
      specialization: 'Machine Learning',
      gpa: 8.5,
      status: 'unassigned'
    },
    {
      id: 2,
      name: 'Jane Smith',
      course: 'Information Technology',
      year: '2nd Year',
      specialization: 'Software Engineering',
      gpa: 8.2,
      status: 'assigned',
      mentor: 'Prof. Mike Johnson'
    },
    {
      id: 3,
      name: 'Alex Brown',
      course: 'Data Science',
      year: '4th Year',
      specialization: 'Big Data Analytics',
      gpa: 9.1,
      status: 'assigned',
      mentor: 'Dr. Lisa Chen'
    }
  ];

  // State management
  const [searchTerm, setSearchTerm] = useState('');
  const [selectedMentor, setSelectedMentor] = useState('');
  const [showMentorModal, setShowMentorModal] = useState(false);
  const [showStudentModal, setShowStudentModal] = useState(false);
  const [showAssignModal, setShowAssignModal] = useState(false);
  const [selectedMentorForAssignment, setSelectedMentorForAssignment] = useState(null);
  const [selectedStudentForAssignment, setSelectedStudentForAssignment] = useState(null);
  const [currentMentors, setCurrentMentors] = useState(mentors);
  const [currentStudents, setCurrentStudents] = useState(students);

  const filteredMentors = currentMentors.filter(mentor =>
    mentor.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.department.toLowerCase().includes(searchTerm.toLowerCase()) ||
    mentor.specialization.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const getStatusColor = (status) => {
    switch (status) {
      case 'available': return 'text-green-600 bg-green-100';
      case 'full': return 'text-red-600 bg-red-100';
      case 'busy': return 'text-yellow-600 bg-yellow-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStudentStatusColor = (status) => {
    switch (status) {
      case 'assigned': return 'text-green-600 bg-green-100';
      case 'unassigned': return 'text-yellow-600 bg-yellow-100';
      case 'pending': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  // Handler functions
  const handleViewMentorProfile = (mentor) => {
    setSelectedMentor(mentor);
    setShowMentorModal(true);
  };

  const handleViewStudentDetails = (student) => {
    setSelectedStudentForAssignment(student);
    setShowStudentModal(true);
  };

  const handleAssignStudentToMentor = (mentor) => {
    setSelectedMentorForAssignment(mentor);
    setShowAssignModal(true);
  };

  const handleAssignMentorToStudent = (student) => {
    setSelectedStudentForAssignment(student);
    setShowAssignModal(true);
  };

  const handleChangeMentor = (student) => {
    setSelectedStudentForAssignment(student);
    setShowAssignModal(true);
  };

  const confirmAssignment = () => {
    if (selectedMentorForAssignment && selectedStudentForAssignment) {
      // Update mentor's student count
      setCurrentMentors(prev => prev.map(mentor => 
        mentor.id === selectedMentorForAssignment.id 
          ? { ...mentor, currentStudents: mentor.currentStudents + 1 }
          : mentor
      ));

      // Update student's mentor assignment
      setCurrentStudents(prev => prev.map(student => 
        student.id === selectedStudentForAssignment.id 
          ? { ...student, status: 'assigned', mentor: selectedMentorForAssignment.name }
          : student
      ));

      toast.success(`Successfully assigned ${selectedStudentForAssignment.name} to ${selectedMentorForAssignment.name}`);
      setShowAssignModal(false);
      setSelectedMentorForAssignment(null);
      setSelectedStudentForAssignment(null);
    }
  };

  const closeModals = () => {
    setShowMentorModal(false);
    setShowStudentModal(false);
    setShowAssignModal(false);
    setSelectedMentor(null);
    setSelectedMentorForAssignment(null);
    setSelectedStudentForAssignment(null);
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Mentor Assignment</h1>
        <p className="text-gray-600">Assign mentors to students and manage mentoring relationships</p>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
        <div className="card text-center">
          <div className="text-3xl font-bold text-blue-600 mb-2">
            {currentMentors.filter(mentor => mentor.status === 'available').length}
          </div>
          <div className="text-sm text-gray-600">Available Mentors</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-green-600 mb-2">
            {currentStudents.filter(student => student.status === 'assigned').length}
          </div>
          <div className="text-sm text-gray-600">Assigned Students</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-yellow-600 mb-2">
            {currentStudents.filter(student => student.status === 'unassigned').length}
          </div>
          <div className="text-sm text-gray-600">Unassigned Students</div>
        </div>
        <div className="card text-center">
          <div className="text-3xl font-bold text-purple-600 mb-2">
            {(currentMentors.reduce((sum, mentor) => sum + mentor.rating, 0) / currentMentors.length).toFixed(1)}
          </div>
          <div className="text-sm text-gray-600">Average Rating</div>
        </div>
      </div>

      {/* Search */}
      <div className="card">
        <div className="relative">
          <MagnifyingGlassIcon className="absolute left-3 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400" />
          <input
            type="text"
            placeholder="Search mentors by name, department, or specialization..."
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            className="input-field pl-10 w-full"
          />
        </div>
      </div>

      {/* Mentors List */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Available Mentors</h2>
        {filteredMentors.map((mentor) => (
          <div key={mentor.id} className="card">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <AcademicCapIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{mentor.name}</h3>
                  <p className="text-sm text-gray-600">{mentor.department}</p>
                  <p className="text-sm text-gray-500">Specialization: {mentor.specialization}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600">Students</p>
                  <p className="text-sm font-medium text-gray-900">
                    {mentor.currentStudents}/{mentor.maxStudents}
                  </p>
                </div>
                
                <div className="text-center">
                  <p className="text-sm text-gray-600">Rating</p>
                  <p className="text-sm font-medium text-gray-900">{mentor.rating}/5.0</p>
                </div>
                
                <div className="text-center">
                  <p className="text-sm text-gray-600">Experience</p>
                  <p className="text-sm font-medium text-gray-900">{mentor.experience}</p>
                </div>
                
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStatusColor(mentor.status)}`}>
                  {mentor.status.toUpperCase()}
                </div>
                
                <div className="flex space-x-2">
                  <button 
                    onClick={() => handleViewMentorProfile(mentor)}
                    className="btn-secondary px-3 py-2 text-sm"
                  >
                    <EyeIcon className="h-4 w-4 mr-1" />
                    View Profile
                  </button>
                  {mentor.status === 'available' && (
                    <button 
                      onClick={() => handleAssignStudentToMentor(mentor)}
                      className="btn-primary px-3 py-2 text-sm"
                    >
                      <UserPlusIcon className="h-4 w-4 mr-1" />
                      Assign Student
                    </button>
                  )}
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Students List */}
      <div className="space-y-4">
        <h2 className="text-lg font-semibold text-gray-900">Student Assignments</h2>
        {students.map((student) => (
          <div key={student.id} className="card">
            <div className="flex items-center justify-between">
              <div className="flex items-center space-x-4">
                <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                  <UserGroupIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h3 className="font-semibold text-gray-900">{student.name}</h3>
                  <p className="text-sm text-gray-600">{student.course} - {student.year}</p>
                  <p className="text-sm text-gray-500">Specialization: {student.specialization}</p>
                </div>
              </div>
              
              <div className="flex items-center space-x-6">
                <div className="text-center">
                  <p className="text-sm text-gray-600">GPA</p>
                  <p className="text-sm font-medium text-gray-900">{student.gpa}</p>
                </div>
                
                {student.status === 'assigned' ? (
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Mentor</p>
                    <p className="text-sm font-medium text-gray-900">{student.mentor}</p>
                  </div>
                ) : (
                  <div className="text-center">
                    <p className="text-sm text-gray-600">Status</p>
                    <p className="text-sm font-medium text-gray-900">Unassigned</p>
                  </div>
                )}
                
                <div className={`px-3 py-1 rounded-full text-sm font-medium ${getStudentStatusColor(student.status)}`}>
                  {student.status.toUpperCase()}
                </div>
                
                <div className="flex space-x-2">
                  {student.status === 'unassigned' ? (
                    <button 
                      onClick={() => handleAssignMentorToStudent(student)}
                      className="btn-primary px-3 py-2 text-sm"
                    >
                      <UserPlusIcon className="h-4 w-4 mr-1" />
                      Assign Mentor
                    </button>
                  ) : (
                    <button 
                      onClick={() => handleChangeMentor(student)}
                      className="btn-secondary px-3 py-2 text-sm"
                    >
                      Change Mentor
                    </button>
                  )}
                  <button 
                    onClick={() => handleViewStudentDetails(student)}
                    className="btn-secondary px-3 py-2 text-sm"
                  >
                    <EyeIcon className="h-4 w-4 mr-1" />
                    View Details
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredMentors.length === 0 && (
        <div className="text-center py-12">
          <AcademicCapIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No mentors found</h3>
          <p className="mt-1 text-sm text-gray-500">
            Try adjusting your search criteria.
          </p>
        </div>
      )}

      {/* Mentor Profile Modal */}
      {showMentorModal && selectedMentor && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Mentor Profile</h3>
              <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-purple-500 to-pink-500 rounded-full flex items-center justify-center">
                  <AcademicCapIcon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{selectedMentor.name}</h4>
                  <p className="text-gray-600">{selectedMentor.department}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Specialization</p>
                  <p className="font-medium">{selectedMentor.specialization}</p>
                </div>
                <div>
                  <p className="text-gray-500">Experience</p>
                  <p className="font-medium">{selectedMentor.experience}</p>
                </div>
                <div>
                  <p className="text-gray-500">Rating</p>
                  <p className="font-medium">{selectedMentor.rating}/5.0</p>
                </div>
                <div>
                  <p className="text-gray-500">Students</p>
                  <p className="font-medium">{selectedMentor.currentStudents}/{selectedMentor.maxStudents}</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Student Details Modal */}
      {showStudentModal && selectedStudentForAssignment && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Student Details</h3>
              <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="flex items-center space-x-4">
                <div className="w-16 h-16 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                  <UserGroupIcon className="h-8 w-8 text-white" />
                </div>
                <div>
                  <h4 className="text-lg font-semibold text-gray-900">{selectedStudentForAssignment.name}</h4>
                  <p className="text-gray-600">{selectedStudentForAssignment.course} - {selectedStudentForAssignment.year}</p>
                </div>
              </div>
              <div className="grid grid-cols-2 gap-4 text-sm">
                <div>
                  <p className="text-gray-500">Specialization</p>
                  <p className="font-medium">{selectedStudentForAssignment.specialization}</p>
                </div>
                <div>
                  <p className="text-gray-500">GPA</p>
                  <p className="font-medium">{selectedStudentForAssignment.gpa}</p>
                </div>
                {selectedStudentForAssignment.mentor && (
                  <div className="col-span-2">
                    <p className="text-gray-500">Current Mentor</p>
                    <p className="font-medium">{selectedStudentForAssignment.mentor}</p>
                  </div>
                )}
              </div>
            </div>
          </div>
        </div>
      )}

      {/* Assignment Modal */}
      {showAssignModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-2xl shadow-2xl w-full max-w-md mx-4 p-6">
            <div className="flex items-center justify-between mb-4">
              <h3 className="text-xl font-bold text-gray-900">Assign Mentor</h3>
              <button onClick={closeModals} className="text-gray-400 hover:text-gray-600">
                <XMarkIcon className="h-6 w-6" />
              </button>
            </div>
            <div className="space-y-4">
              <p className="text-gray-600">Select a mentor to assign:</p>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {currentMentors.filter(mentor => mentor.status === 'available').map(mentor => (
                  <button
                    key={mentor.id}
                    onClick={() => {
                      setSelectedMentorForAssignment(mentor);
                      confirmAssignment();
                    }}
                    className="w-full p-3 text-left border border-gray-200 rounded-lg hover:bg-blue-50 hover:border-blue-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <div>
                        <p className="font-medium text-gray-900">{mentor.name}</p>
                        <p className="text-sm text-gray-600">{mentor.specialization}</p>
                      </div>
                      <div className="text-sm text-gray-500">
                        {mentor.currentStudents}/{mentor.maxStudents} students
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default MentorAssignment;
