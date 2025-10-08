import React, { useState, useEffect } from 'react';
import { 
  ChatBubbleLeftRightIcon,
  PhoneIcon,
  VideoCameraIcon,
  UserGroupIcon,
  XMarkIcon,
  MagnifyingGlassIcon,
  PlusIcon
} from '@heroicons/react/24/outline';
import { useAuth } from '../../contexts/AuthContext';
import ChatWindow from './ChatWindow';
import VoiceCall from './VoiceCall';
import VideoCall from './VideoCall';
import MeetingRoom from './MeetingRoom';

const CommunicationHub = ({ isOpen, onClose }) => {
  const { role } = useAuth();
  const [activeTab, setActiveTab] = useState('chat');
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedContact, setSelectedContact] = useState(null);
  const [showChatWindow, setShowChatWindow] = useState(false);
  const [showVoiceCall, setShowVoiceCall] = useState(false);
  const [showVideoCall, setShowVideoCall] = useState(false);
  const [showMeetingRoom, setShowMeetingRoom] = useState(false);
  const [messages, setMessages] = useState([]);

  // Role-specific contacts data
  const getRoleSpecificContacts = () => {
    const roleContacts = {
      student: [
        {
          id: 1,
          name: 'Dr. Sarah Wilson',
          role: 'Faculty Mentor',
          company: 'IIT Delhi',
          avatar: 'SW',
          lastMessage: 'Your internship progress looks excellent!',
          lastMessageTime: '2 min ago',
          unreadCount: 2,
          isOnline: true
        },
        {
          id: 2,
          name: 'TechCorp HR',
          role: 'Company Representative',
          company: 'TechCorp Solutions',
          avatar: 'TH',
          lastMessage: 'Interview scheduled for tomorrow at 2 PM',
          lastMessageTime: '1 hour ago',
          unreadCount: 0,
          isOnline: false
        },
        {
          id: 3,
          name: 'Prof. Mike Johnson',
          role: 'Academic Supervisor',
          company: 'University of Delhi',
          avatar: 'MJ',
          lastMessage: 'Please submit your weekly report',
          lastMessageTime: '3 hours ago',
          unreadCount: 1,
          isOnline: true
        }
      ],
      company: [
        {
          id: 1,
          name: 'John Doe',
          role: 'Student',
          company: 'IIT Delhi',
          avatar: 'JD',
          lastMessage: 'Thank you for the interview opportunity!',
          lastMessageTime: '2 min ago',
          unreadCount: 2,
          isOnline: true
        },
        {
          id: 2,
          name: 'Jane Smith',
          role: 'Student',
          company: 'University of Delhi',
          avatar: 'JS',
          lastMessage: 'I have a question about the project requirements.',
          lastMessageTime: '1 hour ago',
          unreadCount: 0,
          isOnline: false
        },
        {
          id: 3,
          name: 'Dr. Lisa Chen',
          role: 'Faculty Coordinator',
          company: 'IIT Delhi',
          avatar: 'LC',
          lastMessage: 'Student performance review meeting scheduled',
          lastMessageTime: '3 hours ago',
          unreadCount: 1,
          isOnline: true
        }
      ],
      faculty: [
        {
          id: 1,
          name: 'John Doe',
          role: 'Student',
          company: 'IIT Delhi',
          avatar: 'JD',
          lastMessage: 'I have a question about my internship project.',
          lastMessageTime: '2 min ago',
          unreadCount: 2,
          isOnline: true
        },
        {
          id: 2,
          name: 'TechCorp HR',
          role: 'Company Representative',
          company: 'TechCorp Solutions',
          avatar: 'TH',
          lastMessage: 'We would like to schedule a meeting.',
          lastMessageTime: '1 hour ago',
          unreadCount: 0,
          isOnline: false
        },
        {
          id: 3,
          name: 'Dr. Sarah Wilson',
          role: 'Faculty Colleague',
          company: 'IIT Delhi',
          avatar: 'SW',
          lastMessage: 'Let\'s discuss the new curriculum.',
          lastMessageTime: '3 hours ago',
          unreadCount: 1,
          isOnline: true
        }
      ],
      admin: [
        {
          id: 1,
          name: 'System Alert',
          role: 'Platform Notification',
          company: 'Prashikshan Platform',
          avatar: 'SA',
          lastMessage: 'New company registration requires approval',
          lastMessageTime: '2 min ago',
          unreadCount: 2,
          isOnline: true
        },
        {
          id: 2,
          name: 'Fraud Report',
          role: 'Security Alert',
          company: 'Platform Security',
          avatar: 'FR',
          lastMessage: 'Suspicious activity detected in user account',
          lastMessageTime: '1 hour ago',
          unreadCount: 0,
          isOnline: false
        },
        {
          id: 3,
          name: 'Platform Update',
          role: 'System Notification',
          company: 'Prashikshan Platform',
          avatar: 'PU',
          lastMessage: 'Scheduled maintenance window tonight',
          lastMessageTime: '3 hours ago',
          unreadCount: 1,
          isOnline: true
        }
      ]
    };
    return roleContacts[role] || roleContacts.student;
  };

  // State for contacts with role-specific data
  const [contacts, setContacts] = useState(() => {
    const storageKey = `communicationHubContacts_${role}`;
    const savedContacts = localStorage.getItem(storageKey);
    if (savedContacts) {
      return JSON.parse(savedContacts);
    }
    // Return role-specific default contacts
    return getRoleSpecificContacts();
  });

  // Save contacts to localStorage whenever they change (role-specific)
  useEffect(() => {
    const storageKey = `communicationHubContacts_${role}`;
    localStorage.setItem(storageKey, JSON.stringify(contacts));
  }, [contacts, role]);

  // Clear all unread counts when Communication Hub is opened
  useEffect(() => {
    if (isOpen) {
      const hasUnreadMessages = contacts.some(contact => contact.unreadCount > 0);
      if (hasUnreadMessages) {
        setContacts(prevContacts => 
          prevContacts.map(contact => ({ ...contact, unreadCount: 0 }))
        );
        console.log('Communication Hub opened - all unread counts cleared automatically.');
      }
    }
  }, [isOpen]); // Run when modal opens

  const filteredContacts = contacts.filter(contact =>
    contact.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.role.toLowerCase().includes(searchQuery.toLowerCase()) ||
    contact.company.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const handleStartChat = (contact) => {
    setSelectedContact(contact);
    setShowChatWindow(true);
    
    // Clear unread count for this contact
    if (contact.unreadCount > 0) {
      setContacts(prevContacts => 
        prevContacts.map(c => 
          c.id === contact.id 
            ? { ...c, unreadCount: 0 }
            : c
        )
      );
      console.log(`Cleared unread count for ${contact.name}`);
    }
    
    // Load messages for this contact
    setMessages([
      {
        id: 1,
        content: 'Hello! I\'m interested in the internship opportunity.',
        sender: 'me',
        timestamp: new Date(Date.now() - 3600000)
      },
      {
        id: 2,
        content: 'Thanks for your interest! Could you tell me about your background?',
        sender: contact.id.toString(),
        timestamp: new Date(Date.now() - 3500000)
      },
      {
        id: 3,
        content: 'I\'m a computer science student with experience in React and Node.js.',
        sender: 'me',
        timestamp: new Date(Date.now() - 3400000)
      }
    ]);
  };

  const handleStartCall = (contact) => {
    setSelectedContact(contact);
    setShowVoiceCall(true);
  };

  const handleStartVideoCall = (contact) => {
    setSelectedContact(contact);
    setShowVideoCall(true);
  };

  const handleStartMeeting = () => {
    setShowMeetingRoom(true);
  };

  const handleSendMessage = (message) => {
    const newMessage = {
      id: messages.length + 1,
      content: message,
      sender: 'me',
      timestamp: new Date()
    };
    setMessages([...messages, newMessage]);
  };

  const handleEndCall = () => {
    console.log('Call ended');
  };

  const handleEndMeeting = () => {
    console.log('Meeting ended');
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-md animate-fadeIn p-4">
      <div className="glass-card rounded-3xl shadow-2xl w-full max-w-5xl h-[90vh] max-h-[700px] flex flex-col lg:flex-row overflow-hidden animate-slideUp">
        {/* Sidebar */}
        <div className="w-full lg:w-1/3 border-r-0 lg:border-r border-gray-200/50 flex flex-col bg-gradient-to-b from-white to-gray-50/30">
          {/* Header */}
          <div className="p-4 border-b border-gray-200/50 bg-gradient-to-r from-blue-50/50 to-indigo-50/50">
            <div className="flex items-center justify-between mb-4">
              <div className="flex items-center space-x-3">
                <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-600 rounded-xl flex items-center justify-center shadow-lg">
                  <ChatBubbleLeftRightIcon className="h-6 w-6 text-white" />
                </div>
                <div>
                  <h2 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                    Communication Hub
                  </h2>
                  <p className="text-xs text-gray-500">Connect with your team</p>
                </div>
              </div>
              <button
                onClick={onClose}
                className="p-2 text-gray-400 hover:text-red-500 rounded-xl hover:bg-red-50 transition-all duration-300 hover:scale-110"
              >
                <XMarkIcon className="h-5 w-5" />
              </button>
            </div>
            
            {/* Search */}
            <div className="relative group">
              <MagnifyingGlassIcon className="absolute left-4 top-1/2 transform -translate-y-1/2 h-5 w-5 text-gray-400 group-focus-within:text-blue-500 transition-colors" />
              <input
                type="text"
                placeholder="Search contacts..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 rounded-xl border-2 border-gray-200 bg-white/80 backdrop-blur-sm focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all duration-300 placeholder-gray-400 text-sm"
              />
            </div>
          </div>

          {/* Tabs */}
          <div className="px-4 py-3 border-b border-gray-200/50">
            <div className="flex space-x-1 bg-gray-100/50 p-1 rounded-xl">
              <button
                onClick={() => setActiveTab('chat')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center justify-center space-x-1 ${
                  activeTab === 'chat'
                    ? 'bg-white text-blue-600 shadow-lg transform scale-105'
                    : 'text-gray-500 hover:text-blue-600 hover:bg-white/50'
                }`}
              >
                <ChatBubbleLeftRightIcon className="h-4 w-4" />
                <span>Chat</span>
              </button>
              <button
                onClick={() => setActiveTab('calls')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center justify-center space-x-1 ${
                  activeTab === 'calls'
                    ? 'bg-white text-blue-600 shadow-lg transform scale-105'
                    : 'text-gray-500 hover:text-blue-600 hover:bg-white/50'
                }`}
              >
                <PhoneIcon className="h-4 w-4" />
                <span>Calls</span>
              </button>
              <button
                onClick={() => setActiveTab('meetings')}
                className={`flex-1 px-3 py-2 rounded-lg text-sm font-semibold transition-all duration-300 flex items-center justify-center space-x-1 ${
                  activeTab === 'meetings'
                    ? 'bg-white text-blue-600 shadow-lg transform scale-105'
                    : 'text-gray-500 hover:text-blue-600 hover:bg-white/50'
                }`}
              >
                <UserGroupIcon className="h-4 w-4" />
                <span>Meetings</span>
              </button>
            </div>
          </div>

          {/* Contacts List */}
          <div className="flex-1 overflow-y-auto scrollbar-thin scrollbar-thumb-gray-300 scrollbar-track-gray-100">
            {activeTab === 'chat' && (
              <div className="p-3 space-y-2">
                {filteredContacts.map((contact, index) => (
                  <div
                    key={contact.id}
                    onClick={() => handleStartChat(contact)}
                    className="group p-3 rounded-xl hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 border border-transparent hover:border-blue-200/50"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center space-x-3">
                      <div className="relative">
                        <div className="w-12 h-12 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 rounded-xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                          <span className="text-white font-bold text-sm">
                            {contact.avatar}
                          </span>
                        </div>
                        {contact.isOnline && (
                          <div className="absolute -bottom-0.5 -right-0.5 w-4 h-4 bg-green-400 border-2 border-white rounded-full shadow-lg animate-pulse">
                            <div className="w-full h-full bg-green-300 rounded-full animate-ping"></div>
                          </div>
                        )}
                      </div>
                      
                      <div className="flex-1 min-w-0">
                        <div className="flex items-center justify-between mb-1">
                          <h3 className="font-bold text-gray-900 truncate text-base group-hover:text-blue-600 transition-colors">
                            {contact.name}
                          </h3>
                          {contact.unreadCount > 0 && (
                            <span className="bg-gradient-to-r from-blue-500 to-indigo-500 text-white text-xs font-bold rounded-full px-2 py-1 shadow-lg animate-bounce">
                              {contact.unreadCount}
                            </span>
                          )}
                        </div>
                        <p className="text-xs text-gray-600 truncate font-medium">
                          {contact.role} • {contact.company}
                        </p>
                        <p className="text-xs text-gray-500 truncate mt-1">
                          {contact.lastMessage}
                        </p>
                        <p className="text-xs text-gray-400 mt-1 font-medium">
                          {contact.lastMessageTime}
                        </p>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'calls' && (
              <div className="p-4 space-y-3">
                {filteredContacts.map((contact, index) => (
                  <div
                    key={contact.id}
                    className="group p-4 rounded-2xl hover:bg-gradient-to-r hover:from-green-50 hover:to-blue-50 cursor-pointer transition-all duration-300 hover:shadow-lg hover:scale-105 border border-transparent hover:border-green-200/50"
                    style={{ animationDelay: `${index * 100}ms` }}
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex items-center space-x-4">
                        <div className="relative">
                          <div className="w-14 h-14 bg-gradient-to-br from-green-100 to-blue-100 rounded-2xl flex items-center justify-center shadow-lg group-hover:shadow-xl transition-all duration-300">
                            <span className="text-blue-600 font-bold text-lg">
                              {contact.avatar}
                            </span>
                          </div>
                          {contact.isOnline && (
                            <div className="absolute -bottom-1 -right-1 w-5 h-5 bg-green-400 border-3 border-white rounded-full shadow-lg animate-pulse">
                              <div className="w-full h-full bg-green-300 rounded-full animate-ping"></div>
                            </div>
                          )}
                        </div>
                        <div>
                          <h3 className="font-bold text-gray-900 text-lg group-hover:text-green-600 transition-colors">
                            {contact.name}
                          </h3>
                          <p className="text-sm text-gray-600 font-medium">
                            {contact.role} • {contact.company}
                          </p>
                        </div>
                      </div>
                      
                      <div className="flex space-x-3">
                        <button
                          onClick={() => handleStartCall(contact)}
                          className="group/btn p-3 bg-gradient-to-r from-green-500 to-emerald-500 text-white rounded-2xl transition-all duration-300 hover:scale-110 hover:shadow-lg hover:from-green-600 hover:to-emerald-600"
                        >
                          <PhoneIcon className="h-5 w-5 group-hover/btn:animate-pulse" />
                        </button>
                        <button
                          onClick={() => handleStartVideoCall(contact)}
                          className="group/btn p-3 bg-gradient-to-r from-blue-500 to-indigo-500 text-white rounded-2xl transition-all duration-300 hover:scale-110 hover:shadow-lg hover:from-blue-600 hover:to-indigo-600"
                        >
                          <VideoCameraIcon className="h-5 w-5 group-hover/btn:animate-pulse" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}

            {activeTab === 'meetings' && (
              <div className="p-4 space-y-4">
                <button
                  onClick={handleStartMeeting}
                  className="group w-full p-6 border-2 border-dashed border-gray-300 rounded-2xl hover:border-blue-400 hover:bg-gradient-to-r hover:from-blue-50 hover:to-indigo-50 transition-all duration-300 flex items-center justify-center space-x-3 hover:scale-105 hover:shadow-lg"
                >
                  <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-2xl flex items-center justify-center group-hover:scale-110 transition-transform duration-300">
                    <PlusIcon className="h-6 w-6 text-white" />
                  </div>
                  <div className="text-left">
                    <span className="text-gray-700 font-bold text-lg group-hover:text-blue-600 transition-colors">Start New Meeting</span>
                    <p className="text-sm text-gray-500">Create a new meeting room</p>
                  </div>
                </button>
                
                <div className="space-y-3">
                  <h4 className="text-sm font-semibold text-gray-600 uppercase tracking-wide">Recent Meetings</h4>
                  <div className="space-y-2">
                    <div className="p-3 rounded-xl bg-gray-50 hover:bg-gray-100 transition-colors cursor-pointer">
                      <div className="flex items-center space-x-3">
                        <div className="w-10 h-10 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl flex items-center justify-center">
                          <UserGroupIcon className="h-5 w-5 text-white" />
                        </div>
                        <div className="flex-1">
                          <p className="font-medium text-gray-900">Interview Meeting</p>
                          <p className="text-sm text-gray-500">2 participants • 1 hour ago</p>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>
        </div>

        {/* Main Content Area */}
        <div className="flex-1 hidden lg:flex items-center justify-center bg-gradient-to-br from-gray-50 via-blue-50/30 to-indigo-50/30 relative overflow-hidden">
          {/* Background Pattern */}
          <div className="absolute inset-0 opacity-5">
            <div className="absolute top-10 left-10 w-32 h-32 bg-blue-500 rounded-full blur-3xl"></div>
            <div className="absolute bottom-10 right-10 w-40 h-40 bg-indigo-500 rounded-full blur-3xl"></div>
            <div className="absolute top-1/2 left-1/2 transform -translate-x-1/2 -translate-y-1/2 w-24 h-24 bg-purple-500 rounded-full blur-2xl"></div>
          </div>
          
          <div className="text-center relative z-10 animate-fadeIn">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 via-indigo-500 to-purple-500 rounded-3xl flex items-center justify-center mx-auto mb-6 shadow-2xl animate-pulse">
              <ChatBubbleLeftRightIcon className="h-16 w-16 text-white" />
            </div>
            <h3 className="text-3xl font-bold bg-gradient-to-r from-blue-600 via-indigo-600 to-purple-600 bg-clip-text text-transparent mb-4">
              Select a contact to start communicating
            </h3>
            <p className="text-gray-600 text-xl max-w-md mx-auto leading-relaxed">
              Choose from your contacts to start a chat, call, or video meeting
            </p>
            
            <div className="mt-8 flex justify-center space-x-6">
              <div className="flex items-center space-x-2 text-gray-500">
                <div className="w-2 h-2 bg-blue-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Chat</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-500">
                <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Calls</span>
              </div>
              <div className="flex items-center space-x-2 text-gray-500">
                <div className="w-2 h-2 bg-purple-500 rounded-full animate-pulse"></div>
                <span className="text-sm font-medium">Meetings</span>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* Chat Window */}
      <ChatWindow
        isOpen={showChatWindow}
        onClose={() => setShowChatWindow(false)}
        recipient={selectedContact}
        messages={messages}
        onSendMessage={handleSendMessage}
        onStartCall={handleStartCall}
        onStartVideoCall={handleStartVideoCall}
      />

      {/* Voice Call */}
      <VoiceCall
        isOpen={showVoiceCall}
        onClose={() => setShowVoiceCall(false)}
        recipient={selectedContact}
        onEndCall={handleEndCall}
      />

      {/* Video Call */}
      <VideoCall
        isOpen={showVideoCall}
        onClose={() => setShowVideoCall(false)}
        recipient={selectedContact}
        onEndCall={handleEndCall}
      />

      {/* Meeting Room */}
      <MeetingRoom
        isOpen={showMeetingRoom}
        onClose={() => setShowMeetingRoom(false)}
        meetingTitle="Interview Meeting"
        participants={[
          { name: 'John Smith', role: 'HR Manager' },
          { name: 'Sarah Johnson', role: 'Student' }
        ]}
        onEndMeeting={handleEndMeeting}
      />
    </div>
  );
};

export default CommunicationHub;
