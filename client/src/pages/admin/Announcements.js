import React, { useState } from 'react';
import { 
  MegaphoneIcon, 
  PlusIcon,
  PencilIcon,
  TrashIcon,
  EyeIcon,
  CalendarIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const Announcements = () => {
  const [showCreateForm, setShowCreateForm] = useState(false);
  const [newAnnouncement, setNewAnnouncement] = useState({
    title: '',
    content: '',
    priority: 'normal',
    targetAudience: 'all'
  });

  // Mock data for demonstration
  const announcements = [
    {
      id: 1,
      title: 'System Maintenance Notice',
      content: 'The platform will undergo scheduled maintenance on January 20th from 2:00 AM to 4:00 AM IST.',
      priority: 'high',
      targetAudience: 'all',
      author: 'Admin',
      createdAt: '2024-01-15',
      status: 'active',
      views: 1250
    },
    {
      id: 2,
      title: 'New Feature: AI Skill Analysis',
      content: 'We are excited to announce the launch of our AI-powered skill gap analysis feature for students.',
      priority: 'normal',
      targetAudience: 'students',
      author: 'Admin',
      createdAt: '2024-01-14',
      status: 'active',
      views: 890
    },
    {
      id: 3,
      title: 'Updated Application Guidelines',
      content: 'Please review the updated guidelines for internship applications. New requirements have been added.',
      priority: 'medium',
      targetAudience: 'companies',
      author: 'Admin',
      createdAt: '2024-01-13',
      status: 'draft',
      views: 0
    }
  ];

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'high': return 'text-red-600 bg-red-100';
      case 'medium': return 'text-yellow-600 bg-yellow-100';
      case 'normal': return 'text-blue-600 bg-blue-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'active': return 'text-green-600 bg-green-100';
      case 'draft': return 'text-gray-600 bg-gray-100';
      case 'archived': return 'text-purple-600 bg-purple-100';
      default: return 'text-gray-600 bg-gray-100';
    }
  };

  const handleCreateAnnouncement = (e) => {
    e.preventDefault();
    // Handle announcement creation
    console.log('Creating announcement:', newAnnouncement);
    setShowCreateForm(false);
    setNewAnnouncement({ title: '', content: '', priority: 'normal', targetAudience: 'all' });
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div className="flex justify-between items-center">
        <div>
          <h1 className="text-2xl font-bold text-gray-900">Announcements</h1>
          <p className="text-gray-600">Manage platform announcements and notifications</p>
        </div>
        <button
          onClick={() => setShowCreateForm(true)}
          className="btn-primary flex items-center space-x-2"
        >
          <PlusIcon className="h-5 w-5" />
          <span>Create Announcement</span>
        </button>
      </div>

      {/* Create Announcement Form */}
      {showCreateForm && (
        <div className="card">
          <h2 className="text-lg font-semibold text-gray-900 mb-4">Create New Announcement</h2>
          <form onSubmit={handleCreateAnnouncement} className="space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Title
              </label>
              <input
                type="text"
                value={newAnnouncement.title}
                onChange={(e) => setNewAnnouncement({...newAnnouncement, title: e.target.value})}
                className="input-field w-full"
                placeholder="Enter announcement title"
                required
              />
            </div>
            
            <div>
              <label className="block text-sm font-medium text-gray-700 mb-2">
                Content
              </label>
              <textarea
                value={newAnnouncement.content}
                onChange={(e) => setNewAnnouncement({...newAnnouncement, content: e.target.value})}
                className="input-field w-full h-32"
                placeholder="Enter announcement content"
                required
              />
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Priority
                </label>
                <select
                  value={newAnnouncement.priority}
                  onChange={(e) => setNewAnnouncement({...newAnnouncement, priority: e.target.value})}
                  className="input-field w-full"
                >
                  <option value="normal">Normal</option>
                  <option value="medium">Medium</option>
                  <option value="high">High</option>
                </select>
              </div>
              
              <div>
                <label className="block text-sm font-medium text-gray-700 mb-2">
                  Target Audience
                </label>
                <select
                  value={newAnnouncement.targetAudience}
                  onChange={(e) => setNewAnnouncement({...newAnnouncement, targetAudience: e.target.value})}
                  className="input-field w-full"
                >
                  <option value="all">All Users</option>
                  <option value="students">Students</option>
                  <option value="companies">Companies</option>
                  <option value="faculty">Faculty</option>
                </select>
              </div>
            </div>

            <div className="flex justify-end space-x-4">
              <button
                type="button"
                onClick={() => setShowCreateForm(false)}
                className="btn-secondary"
              >
                Cancel
              </button>
              <button type="submit" className="btn-primary">
                Create Announcement
              </button>
            </div>
          </form>
        </div>
      )}

      {/* Announcements List */}
      <div className="space-y-4">
        {announcements.map((announcement) => (
          <div key={announcement.id} className="card">
            <div className="flex items-start justify-between">
              <div className="flex-1">
                <div className="flex items-center space-x-3 mb-2">
                  <h3 className="font-semibold text-gray-900">{announcement.title}</h3>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(announcement.priority)}`}>
                    {announcement.priority.toUpperCase()}
                  </div>
                  <div className={`px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(announcement.status)}`}>
                    {announcement.status.toUpperCase()}
                  </div>
                </div>
                
                <p className="text-gray-600 mb-3">{announcement.content}</p>
                
                <div className="flex items-center space-x-6 text-sm text-gray-500">
                  <div className="flex items-center">
                    <UserIcon className="h-4 w-4 mr-1" />
                    <span>{announcement.author}</span>
                  </div>
                  <div className="flex items-center">
                    <CalendarIcon className="h-4 w-4 mr-1" />
                    <span>{announcement.createdAt}</span>
                  </div>
                  <div className="flex items-center">
                    <EyeIcon className="h-4 w-4 mr-1" />
                    <span>{announcement.views} views</span>
                  </div>
                  <span className="capitalize">Target: {announcement.targetAudience}</span>
                </div>
              </div>
              
              <div className="flex space-x-2 ml-4">
                <button className="btn-secondary p-2" title="View">
                  <EyeIcon className="h-4 w-4" />
                </button>
                <button className="btn-secondary p-2" title="Edit">
                  <PencilIcon className="h-4 w-4" />
                </button>
                <button className="btn-danger p-2" title="Delete">
                  <TrashIcon className="h-4 w-4" />
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {announcements.length === 0 && (
        <div className="text-center py-12">
          <MegaphoneIcon className="mx-auto h-12 w-12 text-gray-400" />
          <h3 className="mt-2 text-sm font-medium text-gray-900">No announcements</h3>
          <p className="mt-1 text-sm text-gray-500">
            Create your first announcement to get started.
          </p>
        </div>
      )}
    </div>
  );
};

export default Announcements;
