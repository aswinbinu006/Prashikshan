import React, { createContext, useContext, useReducer, useEffect } from 'react';
import toast from 'react-hot-toast';

const AuthContext = createContext();

const initialState = {
  user: JSON.parse(localStorage.getItem('user') || 'null'),
  token: localStorage.getItem('token'),
  isAuthenticated: !!localStorage.getItem('token'),
  loading: false,
  role: localStorage.getItem('role')
};

const authReducer = (state, action) => {
  switch (action.type) {
    case 'LOGIN_SUCCESS':
      return {
        ...state,
        user: action.payload.user,
        token: action.payload.token,
        isAuthenticated: true,
        role: action.payload.user.role,
        loading: false
      };
    case 'LOGIN_FAILURE':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        role: null,
        loading: false
      };
    case 'LOGOUT':
      return {
        ...state,
        user: null,
        token: null,
        isAuthenticated: false,
        role: null,
        loading: false
      };
    case 'SET_LOADING':
      return {
        ...state,
        loading: action.payload
      };
    case 'UPDATE_USER':
      return {
        ...state,
        user: { ...state.user, ...action.payload }
      };
    default:
      return state;
  }
};

export const AuthProvider = ({ children }) => {
  const [state, dispatch] = useReducer(authReducer, initialState);

  // Mock user data for different roles
  const mockUsers = {
    student: {
      id: '1',
      name: 'John Doe',
      email: 'john@example.com',
      role: 'student',
      profile: {
        university: 'Tech University',
        course: 'Computer Science',
        year: '3rd Year',
        skills: ['JavaScript', 'React', 'Node.js'],
        gpa: 3.8
      }
    },
    company: {
      id: '2',
      name: 'TechCorp Solutions',
      email: 'hr@techcorp.com',
      role: 'company',
      profile: {
        industry: 'Technology',
        size: '500+ employees',
        location: 'Mumbai, India'
      }
    },
    faculty: {
      id: '3',
      name: 'Dr. Sarah Wilson',
      email: 'sarah@university.edu',
      role: 'faculty',
      profile: {
        department: 'Computer Science',
        designation: 'Professor',
        specialization: 'Machine Learning'
      }
    },
    admin: {
      id: '4',
      name: 'Admin User',
      email: 'admin@prashikshan.com',
      role: 'admin',
      profile: {
        permissions: ['user_management', 'platform_governance']
      }
    }
  };

  const login = async (credentials) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Mock login logic based on email
      const { email, password } = credentials;
      
      // Simple mock authentication
      let user = null;
      let role = null;
      
      if (email.includes('student') || email === 'john@example.com') {
        user = mockUsers.student;
        role = 'student';
      } else if (email.includes('company') || email === 'hr@techcorp.com') {
        user = mockUsers.company;
        role = 'company';
      } else if (email.includes('faculty') || email === 'sarah@university.edu') {
        user = mockUsers.faculty;
        role = 'faculty';
      } else if (email.includes('admin') || email === 'admin@prashikshan.com') {
        user = mockUsers.admin;
        role = 'admin';
      } else {
        // Default to student for any other email
        user = mockUsers.student;
        role = 'student';
      }
      
      const token = 'mock-token-' + Date.now();
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(user));
      localStorage.setItem('role', role);
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user, token }
      });
      
      toast.success('Login successful!');
      return { success: true };
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      toast.error('Login failed');
      return { success: false, message: 'Login failed' };
    }
  };

  const registerStudent = async (studentData) => {
    try {
      dispatch({ type: 'SET_LOADING', payload: true });
      
      // Mock registration - create new student user
      const newUser = {
        ...mockUsers.student,
        name: studentData.name,
        email: studentData.email,
        profile: {
          ...mockUsers.student.profile,
          university: studentData.university || 'Tech University',
          course: studentData.course || 'Computer Science'
        }
      };
      
      const token = 'mock-token-' + Date.now();
      
      localStorage.setItem('token', token);
      localStorage.setItem('user', JSON.stringify(newUser));
      localStorage.setItem('role', 'student');
      
      dispatch({
        type: 'LOGIN_SUCCESS',
        payload: { user: newUser, token }
      });
      
      toast.success('Registration successful!');
      return { success: true };
    } catch (error) {
      dispatch({ type: 'LOGIN_FAILURE' });
      toast.error('Registration failed');
      return { success: false, message: 'Registration failed' };
    }
  };

  const registerCompany = async (companyData) => {
    try {
      toast.success('Registration successful! Please wait for admin approval.');
      return { success: true };
    } catch (error) {
      toast.error('Registration failed');
      return { success: false, message: 'Registration failed' };
    }
  };

  const registerFaculty = async (facultyData) => {
    try {
      toast.success('Registration successful! Please wait for admin approval.');
      return { success: true };
    } catch (error) {
      toast.error('Registration failed');
      return { success: false, message: 'Registration failed' };
    }
  };

  const logout = () => {
    localStorage.removeItem('token');
    localStorage.removeItem('user');
    localStorage.removeItem('role');
    dispatch({ type: 'LOGOUT' });
    toast.success('Logged out successfully');
  };

  const updateUser = (userData) => {
    dispatch({
      type: 'UPDATE_USER',
      payload: userData
    });
  };

  const value = {
    ...state,
    login,
    registerStudent,
    registerCompany,
    registerFaculty,
    logout,
    updateUser
  };

  return (
    <AuthContext.Provider value={value}>
      {children}
    </AuthContext.Provider>
  );
};

export const useAuth = () => {
  const context = useContext(AuthContext);
  if (!context) {
    throw new Error('useAuth must be used within an AuthProvider');
  }
  return context;
};

export default AuthContext;
