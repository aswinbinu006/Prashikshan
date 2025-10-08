import React, { useState, useEffect } from 'react';
import { 
  ChatBubbleLeftRightIcon, 
  UserIcon,
  PaperAirplaneIcon,
  PhoneIcon,
  VideoCameraIcon,
  ClockIcon,
  CheckCircleIcon,
  ExclamationTriangleIcon,
  XCircleIcon
} from '@heroicons/react/24/outline';

const Messages = () => {
  const [selectedConversation, setSelectedConversation] = useState(null);
  const [newMessage, setNewMessage] = useState('');
  const [showOfflineNotification, setShowOfflineNotification] = useState(false);
  const [showCallNotification, setShowCallNotification] = useState(false);
  const [callNotificationMessage, setCallNotificationMessage] = useState('');
  const [isCalling, setIsCalling] = useState(false);
  const [callType, setCallType] = useState('');
  // Initialize conversations from localStorage or default data
  const [conversations, setConversations] = useState(() => {
    const savedConversations = localStorage.getItem('companyConversations');
    if (savedConversations) {
      return JSON.parse(savedConversations);
    }
    // Default conversations if none saved
    return [
      {
        id: 1,
        candidate: 'John Doe',
        position: 'Frontend Developer Intern',
        lastMessage: 'Thank you for the interview opportunity!',
        timestamp: '2024-01-15 10:30',
        unreadCount: 2,
        status: 'online'
      },
      {
        id: 2,
        candidate: 'Jane Smith',
        position: 'Backend Developer Intern',
        lastMessage: 'I have a question about the project requirements.',
        timestamp: '2024-01-15 09:15',
        unreadCount: 0,
        status: 'offline'
      },
      {
        id: 3,
        candidate: 'Alex Brown',
        position: 'Data Science Intern',
        lastMessage: 'Looking forward to starting the internship!',
        timestamp: '2024-01-14 16:45',
        unreadCount: 1,
        status: 'online'
      }
    ];
  });

  // Save conversations to localStorage whenever they change
  useEffect(() => {
    localStorage.setItem('companyConversations', JSON.stringify(conversations));
  }, [conversations]);

  // Clear all unread counts when Messages tab is visited
  useEffect(() => {
    // Clear all unread counts when component mounts (when visiting Messages tab)
    const hasUnreadMessages = conversations.some(conv => conv.unreadCount > 0);
    if (hasUnreadMessages) {
      setConversations(prev => 
        prev.map(conv => ({ ...conv, unreadCount: 0 }))
      );
      console.log('Messages tab visited - all unread counts cleared automatically.');
    }
  }, []); // Empty dependency array means this runs only once when component mounts

  // State to hold messages for each conversation
  const [allMessages, setAllMessages] = useState({
    1: [
      {
        id: 1,
        sender: 'candidate',
        content: 'Hello! I wanted to follow up on my application.',
        timestamp: '2024-01-15 10:30',
        type: 'text'
      },
      {
        id: 2,
        sender: 'company',
        content: 'Hi John! Thanks for reaching out. We\'re reviewing your application and will get back to you soon.',
        timestamp: '2024-01-15 10:32',
        type: 'text'
      },
      {
        id: 3,
        sender: 'candidate',
        content: 'Thank you for the interview opportunity!',
        timestamp: '2024-01-15 10:35',
        type: 'text'
      }
    ],
    2: [
      {
        id: 1,
        sender: 'candidate',
        content: 'Hello! I have a question about the project requirements.',
        timestamp: '2024-01-15 09:10',
        type: 'text'
      },
      {
        id: 2,
        sender: 'company',
        content: 'I have a question about the project requirements.',
        timestamp: '2024-01-15 09:15',
        type: 'text'
      },
      {
        id: 3,
        sender: 'candidate',
        content: 'That sounds great! When would be a good time?',
        timestamp: '2024-01-15 09:20',
        type: 'text'
      }
    ],
    3: [
      {
        id: 1,
        sender: 'candidate',
        content: 'Hi! Looking forward to starting the internship!',
        timestamp: '2024-01-14 16:40',
        type: 'text'
      },
      {
        id: 2,
        sender: 'company',
        content: 'Looking forward to starting the internship!',
        timestamp: '2024-01-14 16:45',
        type: 'text'
      },
      {
        id: 3,
        sender: 'candidate',
        content: 'I appreciate your guidance!',
        timestamp: '2024-01-14 16:50',
        type: 'text'
      }
    ]
  });

  const handleConversationSelect = (conversation) => {
    setSelectedConversation(conversation);
    // Clear unread count when conversation is selected
    if (conversation.unreadCount > 0) {
      setConversations(prev => 
        prev.map(conv => 
          conv.id === conversation.id 
            ? { ...conv, unreadCount: 0 }
            : conv
        )
      );
      console.log(`Cleared unread count for ${conversation.candidate}. Status saved to localStorage.`);
    }
  };

  // Clear all unread counts when Messages tab is visited
  const clearAllUnreadCounts = () => {
    setConversations(prev => 
      prev.map(conv => ({ ...conv, unreadCount: 0 }))
    );
    console.log('All unread counts cleared. Status saved to localStorage.');
  };

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (newMessage.trim()) {
      // Check if the person is online
      if (selectedConversation?.status === 'offline') {
        setShowOfflineNotification(true);
        setTimeout(() => setShowOfflineNotification(false), 5000); // Hide after 5 seconds
        return;
      }
      
      // Add new message to the current conversation's history
      const newMsg = {
        id: allMessages[selectedConversation.id].length + 1,
        sender: 'company',
        content: newMessage.trim(),
        timestamp: new Date().toLocaleString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit', 
          year: 'numeric', 
          month: '2-digit', 
          day: '2-digit' 
        }),
        type: 'text'
      };

      setAllMessages(prevMessages => ({
        ...prevMessages,
        [selectedConversation.id]: [...prevMessages[selectedConversation.id], newMsg]
      }));

      console.log('Sending message:', newMessage);
      setNewMessage('');
    }
  };

  const handleCall = (type) => {
    if (!selectedConversation) return;

    if (selectedConversation.status === 'offline') {
      // Show notification for offline user
      setCallNotificationMessage(`A ${type} call notification has been sent to ${selectedConversation.candidate}. They will respond when they come online.`);
      setShowCallNotification(true);
      setTimeout(() => setShowCallNotification(false), 5000);
    } else {
      // Start call animation for online user
      setIsCalling(true);
      setCallType(type);
      console.log(`Initiating ${type} call with ${selectedConversation.candidate}`);
      
      // Add call message to chat
      const callMsg = {
        id: allMessages[selectedConversation.id].length + 1,
        sender: 'company',
        content: `You initiated a ${type} call with ${selectedConversation.candidate}`,
        timestamp: new Date().toLocaleString('en-US', { 
          hour: '2-digit', 
          minute: '2-digit', 
          year: 'numeric', 
          month: '2-digit', 
          day: '2-digit' 
        }),
        type: 'call'
      };

      setAllMessages(prevMessages => ({
        ...prevMessages,
        [selectedConversation.id]: [...prevMessages[selectedConversation.id], callMsg]
      }));
      
      // Simulate call duration (4 seconds)
      setTimeout(() => {
        setIsCalling(false);
        setCallType('');
      }, 4000);
    }
  };

  return (
    <div className="space-y-6">
      {/* Header */}
      <div>
        <h1 className="text-2xl font-bold text-gray-900">Messages</h1>
        <p className="text-gray-600">Communicate with candidates and manage conversations</p>
      </div>

      {/* Offline Message Notification */}
      {showOfflineNotification && (
        <div className="bg-yellow-50 border border-yellow-200 rounded-lg p-4 flex items-center space-x-3">
          <ExclamationTriangleIcon className="h-5 w-5 text-yellow-600" />
          <div>
            <p className="text-sm font-medium text-yellow-800">
              {selectedConversation?.candidate} is not online
            </p>
            <p className="text-sm text-yellow-700">
              A message notification has been sent. They will reply when they come online.
            </p>
          </div>
          <button 
            onClick={() => setShowOfflineNotification(false)}
            className="text-yellow-600 hover:text-yellow-800"
          >
            <XCircleIcon className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Call Notification */}
      {showCallNotification && (
        <div className="bg-blue-50 border border-blue-200 rounded-lg p-4 flex items-center space-x-3">
          <PhoneIcon className="h-5 w-5 text-blue-600" />
          <div>
            <p className="text-sm font-medium text-blue-800">
              {callNotificationMessage}
            </p>
          </div>
          <button 
            onClick={() => setShowCallNotification(false)}
            className="text-blue-600 hover:text-blue-800"
          >
            <XCircleIcon className="h-5 w-5" />
          </button>
        </div>
      )}

      {/* Enhanced Call Animation */}
      {isCalling && (
        <div className="bg-gradient-to-r from-green-50 to-blue-50 border-2 border-green-300 rounded-xl p-6 flex items-center space-x-4 shadow-lg">
          <div className="relative">
            <div className="absolute inset-0 animate-ping">
              {callType === 'voice' ? (
                <PhoneIcon className="h-8 w-8 text-green-500 opacity-75" />
              ) : (
                <VideoCameraIcon className="h-8 w-8 text-green-500 opacity-75" />
              )}
            </div>
            <div className="relative animate-bounce">
              {callType === 'voice' ? (
                <PhoneIcon className="h-8 w-8 text-green-600" />
              ) : (
                <VideoCameraIcon className="h-8 w-8 text-green-600" />
              )}
            </div>
          </div>
          <div className="flex-1">
            <div className="flex items-center space-x-2">
              <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse"></div>
              <p className="text-lg font-bold text-green-800">
                {callType === 'voice' ? 'Voice' : 'Video'} Call in Progress
              </p>
            </div>
            <p className="text-sm text-green-700 mt-1">
              Connecting with {selectedConversation?.candidate}...
            </p>
            <div className="flex space-x-1 mt-2">
              <div className="w-1 h-4 bg-green-400 rounded animate-pulse"></div>
              <div className="w-1 h-4 bg-green-400 rounded animate-pulse" style={{animationDelay: '0.1s'}}></div>
              <div className="w-1 h-4 bg-green-400 rounded animate-pulse" style={{animationDelay: '0.2s'}}></div>
              <div className="w-1 h-4 bg-green-400 rounded animate-pulse" style={{animationDelay: '0.3s'}}></div>
            </div>
          </div>
        </div>
      )}

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        {/* Conversations List */}
        <div className="lg:col-span-1">
          <div className="card">
            <h2 className="text-lg font-semibold text-gray-900 mb-4">Conversations</h2>
            <div className="space-y-3">
              {conversations.map((conversation) => (
                <div
                  key={conversation.id}
                  onClick={() => handleConversationSelect(conversation)}
                  className={`p-3 rounded-lg cursor-pointer transition-colors ${
                    selectedConversation?.id === conversation.id
                      ? 'bg-blue-50 border border-blue-200'
                      : 'hover:bg-gray-50'
                  }`}
                >
                  <div className="flex items-center space-x-3">
                    <div className="relative">
                      <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                        <UserIcon className="h-5 w-5 text-white" />
                      </div>
                      <div className={`absolute -bottom-1 -right-1 w-3 h-3 rounded-full ${
                        conversation.status === 'online' ? 'bg-green-500' : 'bg-gray-400'
                      }`}></div>
                    </div>
                    <div className="flex-1 min-w-0">
                      <div className="flex items-center justify-between">
                        <h3 className="text-sm font-medium text-gray-900 truncate">
                          {conversation.candidate}
                        </h3>
                        {conversation.unreadCount > 0 && (
                          <span className="bg-blue-500 text-white text-xs rounded-full px-2 py-1">
                            {conversation.unreadCount}
                          </span>
                        )}
                      </div>
                      <p className="text-xs text-gray-600 truncate">{conversation.position}</p>
                      <p className="text-xs text-gray-500 truncate">{conversation.lastMessage}</p>
                      <p className="text-xs text-gray-400">{conversation.timestamp}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Chat Window */}
        <div className="lg:col-span-2">
          {selectedConversation ? (
            <div className="card h-96 flex flex-col">
              {/* Chat Header */}
              <div className="flex items-center justify-between p-4 border-b border-gray-200">
                <div className="flex items-center space-x-3">
                  <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center">
                    <UserIcon className="h-5 w-5 text-white" />
                  </div>
                  <div>
                    <h3 className="font-semibold text-gray-900">{selectedConversation.candidate}</h3>
                    <p className="text-sm text-gray-600">{selectedConversation.position}</p>
                  </div>
                </div>
                <div className="flex space-x-3">
                  <button 
                    onClick={() => handleCall('voice')}
                    disabled={selectedConversation.status === 'offline'}
                    className={`p-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                      selectedConversation.status === 'online'
                        ? 'bg-gradient-to-r from-blue-500 to-blue-600 text-white hover:from-blue-600 hover:to-blue-700 shadow-lg hover:shadow-xl animate-pulse'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    title={selectedConversation.status === 'online' ? 'Voice Call' : 'User Offline'}
                  >
                    <PhoneIcon className="h-6 w-6" />
                  </button>
                  <button 
                    onClick={() => handleCall('video')}
                    disabled={selectedConversation.status === 'offline'}
                    className={`p-3 rounded-xl transition-all duration-300 transform hover:scale-105 ${
                      selectedConversation.status === 'online'
                        ? 'bg-gradient-to-r from-green-500 to-green-600 text-white hover:from-green-600 hover:to-green-700 shadow-lg hover:shadow-xl animate-pulse'
                        : 'bg-gray-300 text-gray-500 cursor-not-allowed'
                    }`}
                    title={selectedConversation.status === 'online' ? 'Video Call' : 'User Offline'}
                  >
                    <VideoCameraIcon className="h-6 w-6" />
                  </button>
                </div>
              </div>

              {/* Messages */}
              <div className="flex-1 overflow-y-auto p-4 space-y-4">
                {allMessages[selectedConversation.id]?.map((message) => (
                  <div
                    key={message.id}
                    className={`flex ${message.sender === 'company' ? 'justify-end' : 'justify-start'}`}
                  >
                    {message.type === 'call' ? (
                      <div className="w-full flex justify-center">
                        <div className="bg-gradient-to-r from-blue-100 to-green-100 border border-blue-200 rounded-lg px-4 py-3 max-w-md">
                          <div className="flex items-center space-x-2 justify-center">
                            {message.content.includes('voice') ? (
                              <PhoneIcon className="h-5 w-5 text-blue-600" />
                            ) : (
                              <VideoCameraIcon className="h-5 w-5 text-green-600" />
                            )}
                            <span className="text-sm font-medium text-gray-800">
                              {message.content}
                            </span>
                          </div>
                          <p className="text-xs text-gray-500 text-center mt-1">
                            {message.timestamp}
                          </p>
                        </div>
                      </div>
                    ) : (
                      <div
                        className={`max-w-xs px-4 py-2 rounded-lg ${
                          message.sender === 'company'
                            ? 'bg-blue-500 text-white'
                            : 'bg-gray-100 text-gray-900'
                        }`}
                      >
                        <p className="text-sm">{message.content}</p>
                        <p className={`text-xs mt-1 ${
                          message.sender === 'company' ? 'text-blue-100' : 'text-gray-500'
                        }`}>
                          {message.timestamp}
                        </p>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Message Input */}
              <div className="p-4 border-t border-gray-200">
                <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
                  <input
                    type="text"
                    value={newMessage}
                    onChange={(e) => setNewMessage(e.target.value)}
                    placeholder="Type a message..."
                    className="input-field flex-1"
                  />
                  <button
                    type="submit"
                    disabled={!newMessage.trim()}
                    className="btn-primary p-2 disabled:opacity-50 disabled:cursor-not-allowed"
                  >
                    <PaperAirplaneIcon className="h-5 w-5" />
                  </button>
                </form>
              </div>
            </div>
          ) : (
            <div className="card h-96 flex items-center justify-center">
              <div className="text-center">
                <ChatBubbleLeftRightIcon className="mx-auto h-12 w-12 text-gray-400" />
                <h3 className="mt-2 text-sm font-medium text-gray-900">Select a conversation</h3>
                <p className="mt-1 text-sm text-gray-500">
                  Choose a conversation from the list to start messaging.
                </p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default Messages;