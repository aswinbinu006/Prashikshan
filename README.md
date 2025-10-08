# 🚀 Prashikshan - AI-Powered Internship Management Platform

<div align="center">
  <img src="https://img.shields.io/badge/Status-Production%20Ready-brightgreen" alt="Status: Production Ready">
  <img src="https://img.shields.io/badge/React-18.2.0-blue" alt="React 18.2.0">
  <img src="https://img.shields.io/badge/Node.js-Express-green" alt="Node.js Express">
  <img src="https://img.shields.io/badge/MongoDB-Database-brightgreen" alt="MongoDB">
  <img src="https://img.shields.io/badge/AI-Powered-orange" alt="AI Powered">
  <img src="https://img.shields.io/badge/Mobile-Responsive-blue" alt="Mobile Responsive">
</div>

## 📋 Table of Contents
- [Overview](#overview)
- [Key Features](#key-features)
- [Technology Stack](#technology-stack)
- [Quick Start Guide](#quick-start-guide)
- [Detailed Setup Instructions](#detailed-setup-instructions)
- [How to Launch on Localhost](#how-to-launch-on-localhost)
- [Website Functionality](#website-functionality)
- [System Architecture](#system-architecture)
- [API Documentation](#api-documentation)
- [Testing](#testing)
- [Deployment](#deployment)
- [Contributing](#contributing)

## 🎯 Overview

**Prashikshan** is a comprehensive, AI-powered internship management platform designed specifically for the Indian education system. It connects students, companies, faculty, and administrators in a seamless ecosystem that facilitates internship discovery, application management, and skill development.

### 🌟 Why Prashikshan?

- **Zero-Fee Platform**: Completely free for students, companies, and faculty
- **AI-Powered**: Advanced resume scoring, skill gap analysis, and job matching
- **NEP/ABC Compliant**: Full integration with India's educational framework
- **Real-time Communication**: Built-in messaging, voice calls, and video conferencing
- **Mobile-First Design**: Responsive design that works perfectly on all devices
- **Enterprise Security**: Bank-grade security with role-based access control

## ✨ Key Features

### 🎓 Student Dashboard
- **Smart Internship Discovery**: Browse internships with advanced filters (domain, stipend, hours, mode)
- **AI Skill Gap Analysis**: Get personalized insights on missing skills and learning recommendations
- **AI Job Suggestions**: Receive tailored internship recommendations based on your profile
- **Application Tracking**: Real-time status updates (Applied → Waitlist → Quiz → Shortlisted → Offer → Active → Completed)
- **Certificate Management**: Digital certificates with faculty approval workflow
- **Progress Tracking**: NEP credit mapping and skill development monitoring
- **APAAR/ABC ID Integration**: Seamless authentication with government ID system

### 🏢 Company Dashboard (HR)
- **Internship Management**: Post and manage internships with vacancy caps
- **AI Resume Scoring**: Automated candidate ranking with explainable AI breakdown
- **Interview Management**: Schedule and conduct interviews with in-platform video calls
- **Offer Management**: Generate standardized offer letters
- **Candidate Communication**: Real-time messaging with applicants
- **Analytics Dashboard**: Track application metrics and hiring success rates
- **Certificate Issuance**: Issue digital certificates to completed interns

### 👨‍🏫 Faculty Dashboard
- **Student Progress Monitoring**: Track student internship progress and completion rates
- **Mentor Assignment**: Assign and manage student mentors
- **Credit Management**: Manage academic credits with DigiLocker integration
- **Certificate Approval**: Review and approve student certificates
- **Company Collaboration**: Direct communication with company HR teams
- **Issue Reporting**: Report delayed certificates or student issues
- **Academic Analytics**: Monitor student success rates and skill development

### 🛡️ Admin Dashboard (Hidden Access)
- **User Verification**: Verify and approve company/faculty registrations
- **Fraud Monitoring**: 24-hour fraud resolution system with automated detection
- **Platform Governance**: Comprehensive audit trails and system oversight
- **Announcement Management**: Platform-wide announcements and notifications
- **System Analytics**: Platform usage statistics and performance metrics
- **Content Moderation**: Review and moderate platform content

### 💬 Communication Features
- **Real-time Messaging**: Instant messaging with message history and read receipts
- **Voice Calling**: High-quality voice calls with call controls and history
- **Video Calling**: Full-screen video calls with camera/microphone controls
- **Meeting Rooms**: Multi-participant meeting rooms for interviews and collaboration
- **File Sharing**: Secure file sharing during conversations
- **Screen Sharing**: Share screens during video calls and meetings

### 🤖 AI-Powered Features

#### 1. AI Resume Scoring (Company Dashboard)
- **Resume Parsing**: Extract skills, education, experience, and projects using NLP
- **Skill Matching**: Compare candidate skills with job requirements
- **Scoring Algorithm**: Weighted scoring based on skill match, experience, and projects
- **Explainable AI**: Detailed breakdown of matched vs missing skills with reasoning

#### 2. AI Skill Gap Analysis (Student Dashboard)
- **Resume Analysis**: Parse student resume and extract skills
- **Gap Identification**: Compare with applied internship requirements
- **Learning Recommendations**: Suggest specific courses and resources for missing skills
- **Progress Tracking**: Monitor skill development over time

#### 3. AI Job Suggestions (Student Dashboard)
- **Profile Matching**: Use TF-IDF and semantic similarity for job matching
- **Personalized Recommendations**: Rank internships by compatibility score
- **Learning Path Integration**: Connect skill gaps with learning resources

## 🛠️ Technology Stack

### Frontend
- **React 18** with functional components and hooks
- **Tailwind CSS** for responsive, mobile-first design
- **React Router** for navigation and routing
- **React Query** for state management and caching
- **Axios** for API calls
- **Heroicons** for consistent iconography
- **Framer Motion** for smooth animations
- **React Hook Form** for form management
- **React Hot Toast** for notifications
- **Socket.io Client** for real-time communication

### Backend
- **Node.js** with Express.js framework
- **MongoDB** with Mongoose ODM
- **JWT** for secure authentication
- **bcryptjs** for password hashing
- **Multer** for file uploads
- **Nodemailer** for email notifications
- **Helmet** for security headers
- **CORS** for cross-origin requests
- **Express Rate Limit** for API protection
- **Socket.io** for real-time communication

### AI/ML
- **Natural Language Processing** with spaCy and NLTK
- **TF-IDF** and **Cosine Similarity** for text matching
- **BERT embeddings** for semantic similarity
- **Resume parsing** with PyPDF2 and text extraction
- **Explainable AI** with detailed scoring breakdowns

### Security
- **JWT authentication** with role-based access control
- **Password hashing** with bcrypt (12 rounds)
- **Data encryption** for sensitive information
- **Rate limiting** and **CORS** protection
- **Input validation** and sanitization
- **GDPR-style privacy** controls

## 🚀 Quick Start Guide

### Prerequisites
- Node.js (v16 or higher)
- MongoDB (local or cloud)
- Git (for version control)

### 1. Clone the Repository
```bash
git clone <repository-url>
cd "SIH 25"
```

### 2. Install Dependencies
```bash
# Install all dependencies (root, server, client)
npm run install-all
```

### 3. Environment Setup
Create a `.env` file in the server directory:
```env
# Database
MONGODB_URI=mongodb://localhost:27017/prashikshan

# JWT Secret
JWT_SECRET=your-super-secret-jwt-key-here

# Server Configuration
PORT=5000
NODE_ENV=development

# Client URL
CLIENT_URL=http://localhost:3000

# Email configuration (optional)
EMAIL_HOST=smtp.gmail.com
EMAIL_PORT=587
EMAIL_USER=your-email@gmail.com
EMAIL_PASS=your-app-password
```

Create a `.env` file in the client directory:
```env
REACT_APP_API_URL=http://localhost:5000/api
REACT_APP_WS_URL=ws://localhost:5000
```

### 4. Start the Application
```bash
# Start both frontend and backend
npm run dev

# Or start individually
npm run server  # Backend on port 5000
npm run client  # Frontend on port 3000
```

### 5. Access the Application
- **Main Website**: http://localhost:3000
- **API Server**: http://localhost:5000
- **Admin Login**: http://localhost:3000/superadmin/login

## 📖 How to Launch on Localhost

### Method 1: Using Launch Script (Recommended)
```bash
# Windows - Double-click or run:
start_website.bat
```

### Method 2: Manual Terminal Launch

#### Step 1: Start Backend Server
Open Terminal 1:
```bash
cd "C:\SIH 25\server"
npm start
```
**Expected Output:**
```
Server running on port 5000
MongoDB connected successfully
```

#### Step 2: Start Frontend Client
Open Terminal 2:
```bash
cd "C:\SIH 25\client"
npm start
```
**Expected Output:**
```
webpack compiled with 0 errors
Local:            http://localhost:3000
On Your Network:  http://192.168.x.x:3000
```

### Method 3: Command Prompt
```cmd
# Backend
cd /d "C:\SIH 25\server"
npm start

# Frontend (in new command prompt)
cd /d "C:\SIH 25\client"
npm start
```

### 🌐 Access Your Website
Once both servers are running:
- **Main Website**: http://localhost:3000
- **API Server**: http://localhost:5000
- **Admin Panel**: http://localhost:3000/admin

### 🔧 Troubleshooting

#### If Backend Server Fails:
1. **Check if you're in the right directory:**
   ```bash
   cd "C:\SIH 25\server"
   dir
   ```
   You should see: package.json, index.js, node_modules, etc.

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Check if port 5000 is free:**
   ```bash
   netstat -an | findstr "5000"
   ```

#### If Frontend Client Fails:
1. **Check if you're in the right directory:**
   ```bash
   cd "C:\SIH 25\client"
   dir
   ```
   You should see: package.json, src folder, node_modules, etc.

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Clear cache:**
   ```bash
   npm start -- --reset-cache
   ```

#### If Both Servers Are Running But Website Doesn't Load:
1. **Wait 2-3 minutes** for both servers to fully start
2. **Check browser** - it should open automatically to http://localhost:3000
3. **Try manual URL**: http://localhost:3000
4. **Check terminal output** for any error messages
5. **Try different browser** or incognito mode

### 👥 Test User Accounts
You can test the platform with these accounts:

**Student Account:**
- Email: student@example.com
- Password: password123
- Access: Student Dashboard

**Company Account:**
- Email: company@example.com
- Password: password123
- Access: Company Dashboard

**Faculty Account:**
- Email: faculty@example.com
- Password: password123
- Access: Faculty Dashboard

**Admin Account:**
- Email: admin@example.com
- Password: password123
- Access: Admin Dashboard

## 🌐 Website Functionality

### 🎯 Core User Flows

#### Student Journey
1. **Registration**: Sign up with APAAR/ABC ID
2. **Profile Setup**: Complete profile with skills, education, and experience
3. **Internship Discovery**: Browse and filter internships using AI-powered recommendations
4. **Application Process**: Apply to internships with one-click applications
5. **Skill Development**: Receive AI-powered skill gap analysis and learning recommendations
6. **Progress Tracking**: Monitor application status and internship progress
7. **Certificate Management**: Receive and manage digital certificates
8. **Communication**: Chat with companies and faculty throughout the process

#### Company Journey
1. **Registration**: Sign up with business email and KYC documents
2. **Verification**: Wait for admin approval and verification
3. **Internship Posting**: Create detailed internship postings with requirements
4. **Candidate Management**: Review applications with AI-powered resume scoring
5. **Interview Process**: Schedule and conduct interviews using in-platform video calls
6. **Offer Management**: Send offers and manage candidate communications
7. **Internship Monitoring**: Track intern progress and provide feedback
8. **Certificate Issuance**: Issue digital certificates upon completion

#### Faculty Journey
1. **Registration**: Sign up with institutional email
2. **Verification**: Wait for admin approval
3. **Student Monitoring**: Track student internship applications and progress
4. **Mentor Assignment**: Assign mentors to students
5. **Credit Management**: Manage academic credits and NEP compliance
6. **Certificate Approval**: Review and approve student certificates
7. **Company Collaboration**: Communicate with company HR teams
8. **Progress Analytics**: Monitor student success rates and outcomes

#### Admin Journey
1. **Platform Access**: Access hidden admin dashboard
2. **User Verification**: Verify and approve company/faculty registrations
3. **Fraud Monitoring**: Monitor platform for fraudulent activities
4. **Content Moderation**: Review and moderate platform content
5. **System Analytics**: Monitor platform performance and usage
6. **Announcement Management**: Create platform-wide announcements
7. **Audit Trails**: Review system logs and user activities

### 🔄 Real-time Features

#### Communication System
- **Instant Messaging**: Real-time chat with typing indicators and read receipts
- **Voice Calls**: High-quality voice calls with call controls and history
- **Video Calls**: Full-screen video calls with camera and microphone controls
- **Meeting Rooms**: Multi-participant meetings for interviews and collaboration
- **File Sharing**: Secure file sharing during conversations
- **Screen Sharing**: Share screens during video calls and meetings

#### Notifications
- **Real-time Updates**: Instant notifications for messages, calls, and application updates
- **Email Notifications**: Email alerts for important events
- **In-app Notifications**: Toast notifications for user actions
- **Status Updates**: Real-time application status changes

### 📊 Analytics and Reporting

#### Student Analytics
- Application success rates
- Skill development progress
- Internship completion rates
- Certificate management
- Communication activity

#### Company Analytics
- Application metrics
- Hiring success rates
- Interview scheduling
- Candidate communication
- Internship completion rates

#### Faculty Analytics
- Student progress monitoring
- Credit management
- Certificate approval rates
- Company collaboration
- Mentor assignment effectiveness

#### Admin Analytics
- Platform usage statistics
- User verification rates
- Fraud detection metrics
- System performance
- Content moderation statistics

## 🏗️ System Architecture

### Frontend Architecture (React)
```
client/
├── src/
│   ├── components/          # Reusable UI components
│   │   ├── Chat/           # Communication components
│   │   ├── Layout.js       # Main layout component
│   │   ├── LoadingSpinner.js
│   │   └── ...
│   ├── pages/              # Page components
│   │   ├── admin/          # Admin-specific pages
│   │   ├── company/        # Company-specific pages
│   │   ├── faculty/        # Faculty-specific pages
│   │   ├── student/        # Student-specific pages
│   │   ├── LandingPage.js
│   │   ├── LoginPage.js
│   │   └── ...
│   ├── contexts/           # React contexts
│   │   ├── AuthContext.js  # Authentication context
│   │   └── LanguageContext.js # Language context
│   ├── services/           # API services
│   │   └── communicationService.js
│   ├── data/               # Mock data and constants
│   ├── App.js              # Main app component
│   └── index.js            # App entry point
```

### Backend Architecture (Node.js/Express)
```
server/
├── routes/                 # API route handlers
│   ├── auth.js            # Authentication routes
│   ├── student.js         # Student-specific routes
│   ├── company.js         # Company-specific routes
│   ├── faculty.js         # Faculty-specific routes
│   ├── admin.js           # Admin-specific routes
│   ├── ai.js              # AI-powered features
│   └── communication.js   # Communication features
├── models/                 # Database models
│   ├── User.js            # User model with discriminator
│   ├── Application.js     # Application model
│   ├── Internship.js      # Internship model
│   └── Message.js         # Message model
├── middleware/             # Custom middleware
│   └── auth.js            # Authentication middleware
├── config/                 # Configuration files
│   └── database.js        # Database configuration
└── index.js               # Server entry point
```

### Database Schema (MongoDB)
```
Users Collection (Discriminator Pattern)
├── Student Users
│   ├── apaarId: String
│   ├── skills: [String]
│   ├── education: Object
│   └── applications: [ObjectId]
├── Company Users
│   ├── businessEmail: String
│   ├── kycDocuments: [String]
│   ├── verificationStatus: String
│   └── internships: [ObjectId]
├── Faculty Users
│   ├── institutionEmail: String
│   ├── department: String
│   ├── verificationStatus: String
│   └── students: [ObjectId]
└── Admin Users
    ├── adminLevel: String
    ├── permissions: [String]
    └── auditLogs: [ObjectId]

Applications Collection
├── student: ObjectId
├── internship: ObjectId
├── status: String
├── appliedAt: Date
├── score: Number
└── documents: [String]

Internships Collection
├── company: ObjectId
├── title: String
├── description: String
├── requirements: [String]
├── skills: [String]
├── stipend: Number
├── duration: Number
├── mode: String
└── status: String

Messages Collection
├── sender: ObjectId
├── recipient: ObjectId
├── content: String
├── type: String
├── timestamp: Date
└── readStatus: Boolean
```

## 📡 API Documentation

### Authentication Endpoints
```
POST /api/auth/login          # User login
POST /api/auth/register       # User registration
POST /api/auth/logout         # User logout
GET  /api/auth/profile        # Get user profile
PUT  /api/auth/profile        # Update user profile
```

### Student Endpoints
```
GET  /api/student/internships     # Get available internships
POST /api/student/apply           # Apply to internship
GET  /api/student/applications    # Get student applications
GET  /api/student/skills          # Get skill gap analysis
GET  /api/student/suggestions     # Get job suggestions
```

### Company Endpoints
```
POST /api/company/internships     # Create internship
GET  /api/company/internships     # Get company internships
GET  /api/company/applications    # Get internship applications
POST /api/company/score           # Score application with AI
POST /api/company/schedule        # Schedule interview
```

### Faculty Endpoints
```
GET  /api/faculty/students        # Get faculty students
GET  /api/faculty/progress        # Get student progress
POST /api/faculty/approve         # Approve certificate
GET  /api/faculty/collaborations  # Get company collaborations
```

### Admin Endpoints
```
GET  /api/admin/users             # Get all users
POST /api/admin/verify            # Verify user
GET  /api/admin/fraud             # Get fraud reports
POST /api/admin/announcement      # Create announcement
GET  /api/admin/analytics         # Get platform analytics
```

### Communication Endpoints
```
GET  /api/communication/conversations    # Get conversations
POST /api/communication/messages         # Send message
GET  /api/communication/messages/:userId # Get messages
POST /api/communication/calls/voice      # Start voice call
POST /api/communication/calls/video      # Start video call
POST /api/communication/meetings         # Create meeting
```

### AI Endpoints
```
POST /api/ai/score-resume         # Score resume with AI
POST /api/ai/analyze-skills       # Analyze skill gaps
POST /api/ai/suggest-jobs         # Get job suggestions
POST /api/ai/match-profile        # Match profile to jobs
```

## 🧪 Testing

### Test Coverage
- **Component Testing**: All React components tested
- **API Testing**: All endpoints functional and tested
- **Integration Testing**: Frontend-backend communication verified
- **Security Testing**: Authentication and authorization tested
- **Performance Testing**: Load testing and optimization verified

### Running Tests
```bash
# Frontend tests
cd client
npm test

# Backend tests
cd server
npm test

# Integration tests
npm run test:integration
```

## 🚀 Deployment

### Production Build
```bash
# Build frontend for production
cd client
npm run build

# The build folder will contain optimized production files
```

### Environment Variables for Production
```env
NODE_ENV=production
MONGODB_URI=your-production-mongodb-uri
JWT_SECRET=your-production-jwt-secret
CLIENT_URL=https://your-domain.com
EMAIL_HOST=your-production-email-host
EMAIL_USER=your-production-email
EMAIL_PASS=your-production-email-password
```

### Deployment Options
- **Frontend**: Deploy to Vercel, Netlify, or AWS S3
- **Backend**: Deploy to Heroku, AWS EC2, or DigitalOcean
- **Database**: Use MongoDB Atlas for cloud database
- **Full Stack**: Deploy to AWS, Google Cloud, or Azure

### Docker Deployment
```dockerfile
# Dockerfile for backend
FROM node:16-alpine
WORKDIR /app
COPY package*.json ./
RUN npm install
COPY . .
EXPOSE 5000
CMD ["npm", "start"]
```

## 🤝 Contributing

1. Fork the repository
2. Create a feature branch (`git checkout -b feature/amazing-feature`)
3. Commit your changes (`git commit -m 'Add some amazing feature'`)
4. Push to the branch (`git push origin feature/amazing-feature`)
5. Open a Pull Request

### Development Guidelines
- Follow the existing code style and conventions
- Write meaningful commit messages
- Add tests for new features
- Update documentation as needed
- Ensure mobile responsiveness
- Test across different browsers

## 📄 License

This project is licensed under the MIT License - see the [LICENSE](LICENSE) file for details.

## 🆘 Support

For support and questions:
- Create an issue in the repository
- Contact the development team
- Check the documentation
- Review the troubleshooting guide above

## 🎉 Acknowledgments

- Built for **Smart India Hackathon 2025**
- AI-powered features for modern education
- Zero-fee platform for accessibility
- NEP/ABC compliant for Indian education system
- Designed for scalability and performance

## 📊 Platform Statistics

- **Components**: 50+ React components
- **Pages**: 15+ pages and dashboards
- **API Endpoints**: 50+ REST API endpoints
- **Database Models**: 4 optimized models
- **Communication Features**: 5 real-time features
- **Security Measures**: Enterprise-grade security
- **Mobile Support**: 100% responsive design
- **Languages Supported**: English, Hindi (expandable)

---

<div align="center">
  <h3>🚀 Ready to Launch Your Prashikshan Platform!</h3>
  <p>Follow the launch instructions above to get your platform running on localhost in minutes!</p>
  
  <strong>Main Website:</strong> http://localhost:3000<br>
  <strong>Admin Panel:</strong> http://localhost:3000/admin<br>
  <strong>API Server:</strong> http://localhost:5000
  
  <br><br>
  <strong>Prashikshan - Empowering the future of internship management with AI! 🚀</strong>
</div>