// Mock data for the Prashikshan Platform

export const mockInternships = [
  {
    id: '1',
    title: 'Software Development Intern',
    company: 'TechCorp Solutions',
    location: 'Mumbai, India',
    duration: '3 months',
    stipend: '₹15,000/month',
    type: 'Remote',
    description: 'Work on cutting-edge web applications using React and Node.js',
    requirements: ['JavaScript', 'React', 'Node.js', 'Git'],
    skills: ['Frontend Development', 'Backend Development', 'Database Design'],
    status: 'active',
    applications: 45,
    deadline: '2024-02-15',
    startDate: '2024-03-01',
    category: 'Technology',
    level: 'Intermediate'
  },
  {
    id: '2',
    title: 'Data Science Intern',
    company: 'Analytics Pro',
    location: 'Bangalore, India',
    duration: '6 months',
    stipend: '₹20,000/month',
    type: 'Hybrid',
    description: 'Analyze large datasets and build machine learning models',
    requirements: ['Python', 'Machine Learning', 'Statistics', 'SQL'],
    skills: ['Data Analysis', 'Machine Learning', 'Data Visualization'],
    status: 'active',
    applications: 32,
    deadline: '2024-02-20',
    startDate: '2024-03-15',
    category: 'Data Science',
    level: 'Advanced'
  },
  {
    id: '3',
    title: 'Marketing Intern',
    company: 'Digital Marketing Co',
    location: 'Delhi, India',
    duration: '2 months',
    stipend: '₹10,000/month',
    type: 'On-site',
    description: 'Create marketing campaigns and manage social media presence',
    requirements: ['Marketing', 'Social Media', 'Content Creation', 'Analytics'],
    skills: ['Digital Marketing', 'Content Strategy', 'Social Media Management'],
    status: 'active',
    applications: 28,
    deadline: '2024-02-10',
    startDate: '2024-02-20',
    category: 'Marketing',
    level: 'Beginner'
  }
];

export const mockApplications = [
  {
    id: '1',
    _id: '1',
    internshipId: '1',
    studentId: '1',
    studentName: 'John Doe',
    status: 'pending',
    appliedDate: '2024-01-15',
    resume: 'john_doe_resume.pdf',
    coverLetter: 'I am excited to apply for this position...',
    skills: ['JavaScript', 'React', 'Node.js'],
    experience: '2 years of web development experience',
    gpa: 3.8,
    university: 'Tech University',
    internshipTitle: 'Software Development Intern',
    company: 'TechCorp Solutions',
    location: 'Mumbai, India',
    stipend: '₹15,000',
    duration: '3 months'
  },
  {
    id: '2',
    _id: '2',
    internshipId: '2',
    studentId: '1',
    studentName: 'John Doe',
    status: 'accepted',
    appliedDate: '2024-01-10',
    resume: 'john_doe_resume.pdf',
    coverLetter: 'I have a strong background in data science...',
    skills: ['Python', 'Machine Learning', 'Statistics'],
    experience: '1 year of data analysis experience',
    gpa: 3.8,
    university: 'Tech University',
    internshipTitle: 'Data Science Intern',
    company: 'Analytics Pro',
    location: 'Bangalore, India',
    stipend: '₹20,000',
    duration: '6 months'
  },
  {
    id: '3',
    _id: '3',
    internshipId: '3',
    studentId: '1',
    studentName: 'John Doe',
    status: 'pending',
    appliedDate: '2024-01-05',
    resume: 'john_doe_resume.pdf',
    coverLetter: 'I am passionate about digital marketing and social media...',
    skills: ['Digital Marketing', 'Social Media', 'Content Creation'],
    experience: '6 months of marketing experience',
    gpa: 3.8,
    university: 'Tech University',
    internshipTitle: 'Marketing Intern',
    company: 'Digital Marketing Co',
    location: 'Delhi, India',
    stipend: '₹10,000',
    duration: '2 months'
  }
];

export const mockStudents = [
  {
    id: '1',
    name: 'John Doe',
    email: 'john@example.com',
    university: 'Tech University',
    course: 'Computer Science',
    year: '3rd Year',
    gpa: 3.8,
    skills: ['JavaScript', 'React', 'Node.js', 'Python'],
    applications: 3,
    accepted: 1,
    profile: {
      bio: 'Passionate about web development and technology',
      linkedin: 'https://linkedin.com/in/johndoe',
      github: 'https://github.com/johndoe',
      phone: '+91 9876543210'
    }
  },
  {
    id: '2',
    name: 'Jane Smith',
    email: 'jane@example.com',
    university: 'Data University',
    course: 'Data Science',
    year: '2nd Year',
    gpa: 3.9,
    skills: ['Python', 'Machine Learning', 'Statistics', 'R'],
    applications: 2,
    accepted: 1,
    profile: {
      bio: 'Data science enthusiast with a passion for AI',
      linkedin: 'https://linkedin.com/in/janesmith',
      github: 'https://github.com/janesmith',
      phone: '+91 9876543211'
    }
  }
];

export const mockCompanies = [
  {
    id: '1',
    name: 'TechCorp Solutions',
    email: 'hr@techcorp.com',
    industry: 'Technology',
    size: '500+ employees',
    location: 'Mumbai, India',
    description: 'Leading technology company specializing in web development',
    internships: 5,
    activeInternships: 3,
    profile: {
      website: 'https://techcorp.com',
      founded: '2015',
      employees: '500+',
      description: 'We build innovative web solutions for businesses worldwide'
    }
  },
  {
    id: '2',
    name: 'Analytics Pro',
    email: 'careers@analyticspro.com',
    industry: 'Data Science',
    size: '100+ employees',
    location: 'Bangalore, India',
    description: 'Data analytics and machine learning solutions provider',
    internships: 3,
    activeInternships: 2,
    profile: {
      website: 'https://analyticspro.com',
      founded: '2018',
      employees: '100+',
      description: 'Transforming businesses through data-driven insights'
    }
  }
];

export const mockFaculty = [
  {
    id: '1',
    name: 'Dr. Sarah Wilson',
    email: 'sarah@university.edu',
    department: 'Computer Science',
    designation: 'Professor',
    specialization: 'Machine Learning',
    students: 25,
    activeProjects: 3,
    profile: {
      bio: 'Expert in machine learning and artificial intelligence',
      research: 'Deep Learning, Neural Networks, Computer Vision',
      publications: 45,
      experience: '15 years'
    }
  },
  {
    id: '2',
    name: 'Prof. Michael Brown',
    email: 'michael@university.edu',
    department: 'Data Science',
    designation: 'Associate Professor',
    specialization: 'Statistics',
    students: 20,
    activeProjects: 2,
    profile: {
      bio: 'Statistics and data analysis expert',
      research: 'Statistical Modeling, Data Analysis, Research Methods',
      publications: 32,
      experience: '12 years'
    }
  }
];

export const mockMessages = [
  {
    id: '1',
    sender: 'student',
    recipient: 'faculty',
    content: 'Hello Dr. Wilson, I have a question about my project.',
    timestamp: '2024-01-15 10:30',
    type: 'text',
    conversationId: '1'
  },
  {
    id: '2',
    sender: 'faculty',
    recipient: 'student',
    content: 'Hi! I\'m here to help. What would you like to know?',
    timestamp: '2024-01-15 10:32',
    type: 'text',
    conversationId: '1'
  },
  {
    id: '3',
    sender: 'company',
    recipient: 'student',
    content: 'We would like to schedule an interview for next week.',
    timestamp: '2024-01-15 09:15',
    type: 'text',
    conversationId: '2'
  }
];

export const mockNotifications = [
  {
    id: '1',
    type: 'application',
    title: 'New Application Received',
    message: 'John Doe applied for Software Development Intern',
    timestamp: '2024-01-15 10:30',
    read: false,
    priority: 'high'
  },
  {
    id: '2',
    type: 'interview',
    title: 'Interview Scheduled',
    message: 'Your interview with TechCorp is scheduled for tomorrow',
    timestamp: '2024-01-14 15:20',
    read: true,
    priority: 'medium'
  },
  {
    id: '3',
    type: 'approval',
    title: 'Application Approved',
    message: 'Your application for Data Science Intern has been approved',
    timestamp: '2024-01-13 14:45',
    read: true,
    priority: 'high'
  }
];

export const mockStats = {
  totalStudents: 1250,
  totalCompanies: 150,
  totalInternships: 89,
  totalApplications: 2340,
  successRate: 78,
  activeInternships: 45,
  completedInternships: 156,
  averageRating: 4.2
};
