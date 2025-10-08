import axios from 'axios';

const API_BASE_URL = process.env.REACT_APP_API_URL || 'http://localhost:5000/api';

// Create axios instance with default config
const api = axios.create({
  baseURL: API_BASE_URL,
  headers: {
    'Content-Type': 'application/json',
  },
});

// Add token to requests
api.interceptors.request.use((config) => {
  const token = localStorage.getItem('token');
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }
  return config;
});

// Communication Service
export const communicationService = {
  // Get all conversations
  getConversations: async () => {
    try {
      const response = await api.get('/communication/conversations');
      return response.data;
    } catch (error) {
      console.error('Error fetching conversations:', error);
      throw error;
    }
  },

  // Get messages between two users
  getMessages: async (userId) => {
    try {
      const response = await api.get(`/communication/messages/${userId}`);
      return response.data;
    } catch (error) {
      console.error('Error fetching messages:', error);
      throw error;
    }
  },

  // Send a message
  sendMessage: async (recipient, content, type = 'text') => {
    try {
      const response = await api.post('/communication/messages', {
        recipient,
        content,
        type
      });
      return response.data;
    } catch (error) {
      console.error('Error sending message:', error);
      throw error;
    }
  },

  // Start a voice call
  startVoiceCall: async (recipient) => {
    try {
      const response = await api.post('/communication/calls/voice', {
        recipient
      });
      return response.data;
    } catch (error) {
      console.error('Error starting voice call:', error);
      throw error;
    }
  },

  // Start a video call
  startVideoCall: async (recipient) => {
    try {
      const response = await api.post('/communication/calls/video', {
        recipient
      });
      return response.data;
    } catch (error) {
      console.error('Error starting video call:', error);
      throw error;
    }
  },

  // Start a meeting
  startMeeting: async (title, participants, type = 'interview') => {
    try {
      const response = await api.post('/communication/meetings', {
        title,
        participants,
        type
      });
      return response.data;
    } catch (error) {
      console.error('Error starting meeting:', error);
      throw error;
    }
  },

  // Get call history
  getCallHistory: async () => {
    try {
      const response = await api.get('/communication/calls/history');
      return response.data;
    } catch (error) {
      console.error('Error fetching call history:', error);
      throw error;
    }
  },

  // Get meeting history
  getMeetingHistory: async () => {
    try {
      const response = await api.get('/communication/meetings/history');
      return response.data;
    } catch (error) {
      console.error('Error fetching meeting history:', error);
      throw error;
    }
  },

  // Mark messages as read
  markMessagesAsRead: async (sender) => {
    try {
      const response = await api.put('/communication/messages/read', {
        sender
      });
      return response.data;
    } catch (error) {
      console.error('Error marking messages as read:', error);
      throw error;
    }
  },

  // Get online users
  getOnlineUsers: async () => {
    try {
      const response = await api.get('/communication/users/online');
      return response.data;
    } catch (error) {
      console.error('Error fetching online users:', error);
      throw error;
    }
  }
};

// WebSocket Service for real-time communication
export class WebSocketService {
  constructor() {
    this.socket = null;
    this.listeners = new Map();
  }

  connect() {
    if (this.socket) return;

    const token = localStorage.getItem('token');
    const wsUrl = process.env.REACT_APP_WS_URL || 'ws://localhost:5000';
    
    this.socket = new WebSocket(`${wsUrl}?token=${token}`);

    this.socket.onopen = () => {
      console.log('WebSocket connected');
      this.emit('connected');
    };

    this.socket.onmessage = (event) => {
      try {
        const data = JSON.parse(event.data);
        this.emit(data.type, data.payload);
      } catch (error) {
        console.error('Error parsing WebSocket message:', error);
      }
    };

    this.socket.onclose = () => {
      console.log('WebSocket disconnected');
      this.emit('disconnected');
      // Attempt to reconnect after 5 seconds
      setTimeout(() => this.connect(), 5000);
    };

    this.socket.onerror = (error) => {
      console.error('WebSocket error:', error);
      this.emit('error', error);
    };
  }

  disconnect() {
    if (this.socket) {
      this.socket.close();
      this.socket = null;
    }
  }

  send(type, payload) {
    if (this.socket && this.socket.readyState === WebSocket.OPEN) {
      this.socket.send(JSON.stringify({ type, payload }));
    }
  }

  on(event, callback) {
    if (!this.listeners.has(event)) {
      this.listeners.set(event, []);
    }
    this.listeners.get(event).push(callback);
  }

  off(event, callback) {
    if (this.listeners.has(event)) {
      const callbacks = this.listeners.get(event);
      const index = callbacks.indexOf(callback);
      if (index > -1) {
        callbacks.splice(index, 1);
      }
    }
  }

  emit(event, data) {
    if (this.listeners.has(event)) {
      this.listeners.get(event).forEach(callback => callback(data));
    }
  }

  // Call management
  initiateCall(recipient, type) {
    this.send('call_initiate', { recipient, type });
  }

  acceptCall(callId) {
    this.send('call_accept', { callId });
  }

  rejectCall(callId) {
    this.send('call_reject', { callId });
  }

  endCall(callId) {
    this.send('call_end', { callId });
  }

  // Meeting management
  joinMeeting(meetingId) {
    this.send('meeting_join', { meetingId });
  }

  leaveMeeting(meetingId) {
    this.send('meeting_leave', { meetingId });
  }

  // Message management
  sendMessage(recipient, content, type = 'text') {
    this.send('message_send', { recipient, content, type });
  }

  // Typing indicators
  startTyping(recipient) {
    this.send('typing_start', { recipient });
  }

  stopTyping(recipient) {
    this.send('typing_stop', { recipient });
  }
}

// Create singleton instance
export const wsService = new WebSocketService();

// Call and Meeting Management
export const callManager = {
  // Voice call functions
  startVoiceCall: async (recipient) => {
    try {
      const result = await communicationService.startVoiceCall(recipient);
      wsService.initiateCall(recipient, 'voice');
      return result;
    } catch (error) {
      console.error('Error starting voice call:', error);
      throw error;
    }
  },

  // Video call functions
  startVideoCall: async (recipient) => {
    try {
      const result = await communicationService.startVideoCall(recipient);
      wsService.initiateCall(recipient, 'video');
      return result;
    } catch (error) {
      console.error('Error starting video call:', error);
      throw error;
    }
  },

  // Meeting functions
  startMeeting: async (title, participants, type = 'interview') => {
    try {
      const result = await communicationService.startMeeting(title, participants, type);
      return result;
    } catch (error) {
      console.error('Error starting meeting:', error);
      throw error;
    }
  }
};

export default communicationService;
