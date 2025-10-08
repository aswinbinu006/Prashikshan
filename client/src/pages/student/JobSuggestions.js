import React, { useState } from 'react';
import { Link } from 'react-router-dom';
import { 
  LightBulbIcon,
  AcademicCapIcon,
  ChartBarIcon,
  StarIcon,
  MapPinIcon,
  ClockIcon,
  CurrencyRupeeIcon,
  EyeIcon
} from '@heroicons/react/24/outline';

// Components
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';

const JobSuggestions = () => {
  const [selectedCategory, setSelectedCategory] = useState('all');

  // Mock data for job suggestions
  const suggestionsData = {
    suggestions: [
      {
        id: '1',
        title: 'Software Development Intern',
        company: 'TechCorp Solutions',
        location: 'Mumbai, India',
        type: 'Remote',
        duration: '3 months',
        stipend: '₹15,000/month',
        skills: ['JavaScript', 'React', 'Node.js'],
        matchScore: 92,
        description: 'Work on cutting-edge web applications',
        requirements: ['JavaScript', 'React', 'Git'],
        benefits: ['Mentorship', 'Certificate', 'Job Offer'],
        deadline: '2024-02-15',
        status: 'active'
      },
      {
        id: '2',
        title: 'Data Science Intern',
        company: 'Analytics Pro',
        location: 'Bangalore, India',
        type: 'Hybrid',
        duration: '6 months',
        stipend: '₹20,000/month',
        skills: ['Python', 'Machine Learning', 'Statistics'],
        matchScore: 88,
        description: 'Analyze large datasets and build ML models',
        requirements: ['Python', 'ML', 'Statistics'],
        benefits: ['Research Experience', 'Publication Opportunity'],
        deadline: '2024-02-20',
        status: 'active'
      }
    ],
    skillGaps: ['Python', 'Machine Learning', 'Database Design'],
    recommendations: [
      'Improve your Python skills',
      'Learn about cloud computing',
      'Practice data structures'
    ]
  };

  const categories = [
    { id: 'all', name: 'All Suggestions', count: suggestionsData.suggestions.length },
    { id: 'high-match', name: 'High Match', count: suggestionsData.suggestions.filter(s => s.matchScore >= 85).length },
    { id: 'remote', name: 'Remote', count: suggestionsData.suggestions.filter(s => s.type === 'Remote').length },
    { id: 'paid', name: 'Paid', count: suggestionsData.suggestions.filter(s => s.stipend).length }
  ];

  const filteredSuggestions = selectedCategory === 'all' 
    ? suggestionsData.suggestions 
    : suggestionsData.suggestions.filter(suggestion => {
        switch (selectedCategory) {
          case 'high-match':
            return suggestion.matchScore >= 85;
          case 'remote':
            return suggestion.type === 'Remote';
          case 'paid':
            return suggestion.stipend;
          default:
            return true;
        }
      });

  const getMatchColor = (score) => {
    if (score >= 90) return 'text-green-600 bg-green-100';
    if (score >= 80) return 'text-blue-600 bg-blue-100';
    if (score >= 70) return 'text-yellow-600 bg-yellow-100';
    return 'text-orange-600 bg-orange-100';
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
          <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <LightBulbIcon className="h-8 w-8 text-yellow-600 mr-3" />
              AI-Powered Job Suggestions
            </h1>
            <p className="text-gray-600 mt-2">
              Discover personalized internship opportunities based on your skills and preferences
            </p>
          </div>
          <div className="flex items-center space-x-3">
            <Link
              to="/student"
              className="text-gray-500 hover:text-gray-700 transition-colors"
            >
              ← Back to Dashboard
            </Link>
          </div>
        </div>
      </div>

      {/* Categories */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4">Filter Suggestions</h2>
        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {categories.map((category) => (
            <button
              key={category.id}
              onClick={() => setSelectedCategory(category.id)}
              className={`p-4 rounded-lg border-2 transition-all ${
                selectedCategory === category.id
                  ? 'border-blue-500 bg-blue-50 text-blue-700'
                  : 'border-gray-200 hover:border-gray-300 text-gray-700'
              }`}
            >
              <div className="text-center">
                <div className="text-2xl font-bold">{category.count}</div>
                <div className="text-sm">{category.name}</div>
              </div>
            </button>
          ))}
        </div>
      </div>

      {/* Suggestions List */}
      <div className="space-y-4">
        {filteredSuggestions.map((suggestion) => (
          <div
            key={suggestion.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                    {suggestion.title}
                  </h3>
                  <StatusBadge status={suggestion.status} />
                  <div className={`px-2 py-1 rounded-full text-sm font-medium ${getMatchColor(suggestion.matchScore)}`}>
                    {suggestion.matchScore}% Match
                  </div>
                </div>
                
                <p className="text-gray-600 mb-3">{suggestion.description}</p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-600 mb-4">
                  <div className="flex items-center">
                    <AcademicCapIcon className="h-4 w-4 mr-1" />
                    {suggestion.company}
                  </div>
                  <div className="flex items-center">
                    <MapPinIcon className="h-4 w-4 mr-1" />
                    {suggestion.location}
                  </div>
                  <div className="flex items-center">
                    <ClockIcon className="h-4 w-4 mr-1" />
                    {suggestion.duration}
                  </div>
                  <div className="flex items-center">
                    <CurrencyRupeeIcon className="h-4 w-4 mr-1" />
                    {suggestion.stipend}
                  </div>
                </div>
                
                <div className="flex flex-wrap gap-2 mb-4">
                  {suggestion.skills.map((skill, index) => (
                    <span
                      key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                
                <div className="flex items-center space-x-4">
                  <Link
                    to={`/student/internships/${suggestion.id}`}
                    className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                  >
                    <EyeIcon className="h-4 w-4 mr-2" />
                    View Details
                  </Link>
                  <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors">
                    Apply Now
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Skill Gap Analysis */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <h2 className="text-lg font-semibold text-gray-900 mb-4 flex items-center">
          <ChartBarIcon className="h-5 w-5 text-purple-600 mr-2" />
          Skill Gap Analysis
        </h2>
        
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Skills to Improve</h3>
            <div className="space-y-2">
              {suggestionsData.skillGaps.map((skill, index) => (
                <div key={index} className="flex items-center justify-between p-2 bg-red-50 rounded-lg">
                  <span className="text-red-800">{skill}</span>
                  <span className="text-red-600 text-sm">Needs Improvement</span>
                </div>
              ))}
            </div>
          </div>
          
          <div>
            <h3 className="font-semibold text-gray-900 mb-3">Recommendations</h3>
            <div className="space-y-2">
              {suggestionsData.recommendations.map((rec, index) => (
                <div key={index} className="flex items-start p-2 bg-blue-50 rounded-lg">
                  <LightBulbIcon className="h-4 w-4 text-blue-600 mr-2 mt-0.5" />
                  <span className="text-blue-800 text-sm">{rec}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default JobSuggestions;