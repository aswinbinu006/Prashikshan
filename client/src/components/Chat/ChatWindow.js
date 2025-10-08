import React, { useState, useEffect, useRef } from 'react';
import { 
  PaperAirplaneIcon, 
  PhoneIcon, 
  VideoCameraIcon,
  PaperClipIcon,
  FaceSmileIcon,
  XMarkIcon
} from '@heroicons/react/24/outline';

const ChatWindow = ({ 
  isOpen, 
  onClose, 
  recipient, 
  messages = [], 
  onSendMessage,
  onStartCall,
  onStartVideoCall 
}) => {
  const [message, setMessage] = useState('');
  const [isTyping, setIsTyping] = useState(false);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSendMessage = (e) => {
    e.preventDefault();
    if (message.trim()) {
      onSendMessage(message);
      setMessage('');
    }
  };

  const handleTyping = (e) => {
    setMessage(e.target.value);
    // Simulate typing indicator
    setIsTyping(true);
    setTimeout(() => setIsTyping(false), 1000);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">
      <div className="glass-card rounded-2xl shadow-2xl w-full max-w-4xl h-[600px] flex flex-col">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200 bg-gradient-to-r from-blue-50 to-indigo-50">
          <div className="flex items-center">
            <div className="w-12 h-12 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mr-4 shadow-lg">
              <span className="text-white font-bold text-lg">
                {recipient?.name?.charAt(0) || 'U'}
              </span>
            </div>
            <div>
              <h3 className="font-bold text-gray-900 gradient-text">{recipient?.name || 'User'}</h3>
              <p className="text-sm text-gray-500 font-medium">{recipient?.role || 'Student'}</p>
            </div>
          </div>
          
          <div className="flex items-center space-x-3">
            {/* Call Buttons */}
            <button
              onClick={() => onStartCall(recipient)}
              className="btn-success p-3 rounded-xl transition-all duration-200 hover:scale-105"
              title="Voice Call"
            >
              <PhoneIcon className="h-5 w-5" />
            </button>
            
            <button
              onClick={() => onStartVideoCall(recipient)}
              className="btn-primary p-3 rounded-xl transition-all duration-200 hover:scale-105"
              title="Video Call"
            >
              <VideoCameraIcon className="h-5 w-5" />
            </button>
            
            <button
              onClick={onClose}
              className="btn-secondary p-3 rounded-xl transition-all duration-200 hover:scale-105"
            >
              <XMarkIcon className="h-5 w-5" />
            </button>
          </div>
        </div>

        {/* Messages */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4">
          {messages.map((msg, index) => (
            <div
              key={index}
              className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
            >
              <div
                className={`max-w-xs lg:max-w-md px-4 py-3 rounded-2xl shadow-lg ${
                  msg.sender === 'me'
                    ? 'bg-gradient-to-r from-blue-500 to-indigo-500 text-white'
                    : 'glass-card text-gray-900'
                }`}
              >
                <p className="text-sm">{msg.content}</p>
                <p className={`text-xs mt-1 ${
                  msg.sender === 'me' ? 'text-blue-100' : 'text-gray-500'
                }`}>
                  {new Date(msg.timestamp).toLocaleTimeString()}
                </p>
              </div>
            </div>
          ))}
          
          {isTyping && (
            <div className="flex justify-start">
              <div className="bg-gray-100 text-gray-900 px-4 py-3 rounded-2xl">
                <div className="flex space-x-1">
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          )}
          
          <div ref={messagesEndRef} />
        </div>

        {/* Message Input */}
        <div className="p-6 border-t border-gray-200">
          <form onSubmit={handleSendMessage} className="flex items-center space-x-3">
            <button
              type="button"
              className="p-3 text-gray-400 hover:text-blue-500 hover:bg-blue-50 rounded-xl transition-all duration-200"
            >
              <PaperClipIcon className="h-5 w-5" />
            </button>
            
            <div className="flex-1 relative">
              <input
                type="text"
                value={message}
                onChange={handleTyping}
                placeholder="Type a message..."
                className="input-field w-full px-4 py-3 rounded-xl focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              />
              <button
                type="button"
                className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-blue-500 transition-colors"
              >
                <FaceSmileIcon className="h-5 w-5" />
              </button>
            </div>
            
            <button
              type="submit"
              disabled={!message.trim()}
              className="btn-primary p-3 rounded-xl disabled:opacity-50 disabled:cursor-not-allowed transition-all duration-200 hover:scale-105"
            >
              <PaperAirplaneIcon className="h-5 w-5" />
            </button>
          </form>
        </div>
      </div>
    </div>
  );
};

export default ChatWindow;
