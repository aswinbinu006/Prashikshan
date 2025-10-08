import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';
import { 
  MagnifyingGlassIcon,
  FunnelIcon,
  AcademicCapIcon,
  ClockIcon,
  MapPinIcon,
  CurrencyRupeeIcon,
  EyeIcon,
  DocumentArrowUpIcon,
  StarIcon,
  BuildingOfficeIcon
} from '@heroicons/react/24/outline';

// Components
import LoadingSpinner from '../../components/LoadingSpinner';
import StatusBadge from '../../components/StatusBadge';

const InternshipsList = () => {
  const [searchTerm, setSearchTerm] = useState('');
  const [categoryFilter, setCategoryFilter] = useState('all');
  const [typeFilter, setTypeFilter] = useState('all');
  const [sortBy, setSortBy] = useState('newest');

  // Check if user has applied to internships
  const hasAppliedToInternship = (internshipId) => {
    return localStorage.getItem(`applied_internship_${internshipId}`) === 'true';
  };

  // Mock data for internships
  const internshipsData = {
    internships: [
      {
        id: '1',
        title: 'Software Development Intern',
        company: 'TechCorp Solutions',
        location: 'Mumbai, India',
        type: 'Remote',
        duration: '3 months',
        stipend: '₹15,000/month',
        description: 'Work on cutting-edge web applications using React and Node.js',
        requirements: ['JavaScript', 'React', 'Node.js', 'Git'],
        skills: ['Frontend Development', 'Backend Development', 'Database Design'],
        status: 'active',
        applications: 45,
        deadline: '2024-02-15',
        startDate: '2024-03-01',
        category: 'Technology',
        level: 'Intermediate',
        rating: 4.5,
        postedDate: '2024-01-10'
      },
      {
        id: '2',
        title: 'Data Science Intern',
        company: 'Analytics Pro',
        location: 'Bangalore, India',
        type: 'Hybrid',
        duration: '6 months',
        stipend: '₹20,000/month',
        description: 'Analyze large datasets and build machine learning models',
        requirements: ['Python', 'Machine Learning', 'Statistics', 'SQL'],
        skills: ['Data Analysis', 'Machine Learning', 'Data Visualization'],
        status: 'active',
        applications: 32,
        deadline: '2024-02-20',
        startDate: '2024-03-15',
        category: 'Data Science',
        level: 'Advanced',
        rating: 4.8,
        postedDate: '2024-01-12'
      },
      {
        id: '3',
        title: 'Marketing Intern',
        company: 'Digital Marketing Co',
        location: 'Delhi, India',
        type: 'On-site',
        duration: '2 months',
        stipend: '₹10,000/month',
        description: 'Create marketing campaigns and manage social media presence',
        requirements: ['Marketing', 'Social Media', 'Content Creation', 'Analytics'],
        skills: ['Digital Marketing', 'Content Strategy', 'Social Media Management'],
        status: 'active',
        applications: 28,
        deadline: '2024-02-10',
        startDate: '2024-02-20',
        category: 'Marketing',
        level: 'Beginner',
        rating: 4.2,
        postedDate: '2024-01-08'
      }
    ]
  };

  const categories = [
    { id: 'all', name: 'All Categories', count: internshipsData.internships.length },
    { id: 'Technology', name: 'Technology', count: internshipsData.internships.filter(i => i.category === 'Technology').length },
    { id: 'Data Science', name: 'Data Science', count: internshipsData.internships.filter(i => i.category === 'Data Science').length },
    { id: 'Marketing', name: 'Marketing', count: internshipsData.internships.filter(i => i.category === 'Marketing').length }
  ];

  const typeOptions = [
    { value: 'all', label: 'All Types', count: internshipsData.internships.length },
    { value: 'Remote', label: 'Remote', count: internshipsData.internships.filter(i => i.type === 'Remote').length },
    { value: 'Hybrid', label: 'Hybrid', count: internshipsData.internships.filter(i => i.type === 'Hybrid').length },
    { value: 'On-site', label: 'On-site', count: internshipsData.internships.filter(i => i.type === 'On-site').length }
  ];

  const filteredInternships = internshipsData.internships.filter(internship => {
    const matchesSearch = internship.title.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.company.toLowerCase().includes(searchTerm.toLowerCase()) ||
                         internship.description.toLowerCase().includes(searchTerm.toLowerCase());
    const matchesCategory = categoryFilter === 'all' || internship.category === categoryFilter;
    const matchesType = typeFilter === 'all' || internship.type === typeFilter;
    const notApplied = !hasAppliedToInternship(internship.id); // Filter out applied internships
    return matchesSearch && matchesCategory && matchesType && notApplied;
  });

  const sortedInternships = [...filteredInternships].sort((a, b) => {
    switch (sortBy) {
      case 'newest':
        return new Date(b.postedDate) - new Date(a.postedDate);
      case 'oldest':
        return new Date(a.postedDate) - new Date(b.postedDate);
      case 'rating':
        return b.rating - a.rating;
      case 'deadline':
        return new Date(a.deadline) - new Date(b.deadline);
      default:
        return 0;
    }
  });

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="flex items-center justify-between">
        <div>
            <h1 className="text-2xl font-bold text-gray-900 flex items-center">
              <AcademicCapIcon className="h-8 w-8 text-blue-600 mr-3" />
              Available Internships
            </h1>
            <p className="text-gray-600 mt-2">
              Discover exciting internship opportunities from top companies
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

      {/* Filters */}
      <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-6">
        <div className="grid grid-cols-1 md:grid-cols-5 gap-4">
          {/* Search */}
            <div className="relative">
            <MagnifyingGlassIcon className="h-5 w-5 absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400" />
              <input
                type="text"
                placeholder="Search internships..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>

          {/* Category Filter */}
                <select
            value={categoryFilter}
            onChange={(e) => setCategoryFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {categories.map(category => (
              <option key={category.id} value={category.id}>
                {category.name} ({category.count})
              </option>
                  ))}
                </select>

          {/* Type Filter */}
                <select
            value={typeFilter}
            onChange={(e) => setTypeFilter(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            {typeOptions.map(option => (
              <option key={option.value} value={option.value}>
                {option.label} ({option.count})
              </option>
                  ))}
                </select>

          {/* Sort */}
          <select
            value={sortBy}
            onChange={(e) => setSortBy(e.target.value)}
            className="px-4 py-2 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 focus:border-transparent"
          >
            <option value="newest">Newest First</option>
            <option value="oldest">Oldest First</option>
            <option value="rating">Highest Rated</option>
            <option value="deadline">Deadline Soon</option>
          </select>

          {/* Results Count */}
          <div className="flex items-center text-gray-600">
            <span>{sortedInternships.length} internships found</span>
              </div>
            </div>
      </div>

      {/* Internships List */}
      <div className="space-y-4">
        {sortedInternships.map((internship) => (
          <div
            key={internship.id}
            className="bg-white rounded-xl shadow-sm border border-gray-200 p-6 hover:shadow-md transition-shadow"
          >
            <div className="flex items-start justify-between">
                <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="text-xl font-semibold text-gray-900">
                        {internship.title}
                      </h3>
                  <StatusBadge status={internship.status} />
                  <div className="flex items-center text-yellow-600">
                    <StarIcon className="h-4 w-4 mr-1" />
                    <span className="text-sm font-medium">{internship.rating}</span>
                      </div>
                    </div>
                
                <div className="flex items-center space-x-4 mb-3">
                  <div className="flex items-center text-gray-600">
                    <BuildingOfficeIcon className="h-4 w-4 mr-1" />
                    {internship.company}
                  </div>
                  <div className="flex items-center text-gray-600">
                      <MapPinIcon className="h-4 w-4 mr-1" />
                      {internship.location}
                    </div>
                  <div className="flex items-center text-gray-600">
                      <ClockIcon className="h-4 w-4 mr-1" />
                    {internship.duration}
                    </div>
                  <div className="flex items-center text-gray-600">
                    <CurrencyRupeeIcon className="h-4 w-4 mr-1" />
                    {internship.stipend}
                    </div>
                  </div>
                
                <p className="text-gray-600 mb-4">{internship.description}</p>

                  <div className="flex flex-wrap gap-2 mb-4">
                  {internship.skills.map((skill, index) => (
                      <span
                        key={index}
                      className="px-2 py-1 bg-blue-100 text-blue-800 text-xs rounded-full"
                      >
                        {skill}
                      </span>
                    ))}
                  </div>

                  <div className="flex items-center justify-between">
                    <div className="text-sm text-gray-500">
                    <span>Posted: {new Date(internship.postedDate).toLocaleDateString()}</span>
                    <span className="ml-4">Deadline: {new Date(internship.deadline).toLocaleDateString()}</span>
                    <span className="ml-4">{internship.applications} applications</span>
                    </div>
                  
                  <div className="flex items-center space-x-3">
                      <Link
                      to={`/student/internships/${internship.id}`}
                      className="bg-blue-600 text-white px-4 py-2 rounded-lg hover:bg-blue-700 transition-colors flex items-center"
                      >
                      <EyeIcon className="h-4 w-4 mr-2" />
                        View Details
                      </Link>
                    <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 transition-colors flex items-center">
                      <DocumentArrowUpIcon className="h-4 w-4 mr-2" />
                        Apply Now
                    </button>
                    </div>
                  </div>
                </div>
              </div>
            </div>
        ))}
      </div>

      {/* Empty State */}
      {sortedInternships.length === 0 && (
        <div className="bg-white rounded-xl shadow-sm border border-gray-200 p-12 text-center">
          <AcademicCapIcon className="h-16 w-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 mb-2">No Internships Found</h3>
          <p className="text-gray-600 mb-6">
            {searchTerm || categoryFilter !== 'all' || typeFilter !== 'all'
              ? 'Try adjusting your search criteria or filters.'
              : 'No internships are currently available.'
            }
          </p>
          <button
            onClick={() => {
              setSearchTerm('');
              setCategoryFilter('all');
              setTypeFilter('all');
            }}
            className="bg-blue-600 text-white px-6 py-3 rounded-lg hover:bg-blue-700 transition-colors"
          >
            Clear Filters
          </button>
          </div>
        )}
    </div>
  );
};

export default InternshipsList;
