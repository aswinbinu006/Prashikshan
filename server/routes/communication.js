const express = require('express');
const router = express.Router();

// Get all conversations for a user
router.get('/conversations', (req, res) => {
  try {
    // Mock data for demonstration
    const conversations = [
      {
        id: 1,
        contact: 'Dr. Sarah Wilson',
        role: 'Faculty Supervisor',
        lastMessage: 'Great progress on your project!',
        timestamp: '2024-01-15 10:30',
        unreadCount: 2,
        status: 'online'
      },
      {
        id: 2,
        contact: 'TechCorp HR',
        role: 'Company Representative',
        lastMessage: 'We would like to schedule an interview.',
        timestamp: '2024-01-15 09:15',
        unreadCount: 0,
        status: 'offline'
      }
    ];
    
    res.json({ success: true, conversations });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Get messages for a conversation
router.get('/messages/:conversationId', (req, res) => {
  try {
    const { conversationId } = req.params;
    
    // Mock data for demonstration
    const messages = [
      {
        id: 1,
        sender: 'student',
        content: 'Hello! I have a question about my internship project.',
        timestamp: '2024-01-15 10:30',
        type: 'text'
      },
      {
        id: 2,
        sender: 'faculty',
        content: 'Hi! I\'m here to help. What would you like to know?',
        timestamp: '2024-01-15 10:32',
        type: 'text'
      }
    ];
    
    res.json({ success: true, messages });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

// Send a message
router.post('/send', (req, res) => {
  try {
    const { conversationId, content, sender } = req.body;
    
    // Mock response
    const message = {
      id: Date.now(),
      sender: sender || 'user',
      content,
      timestamp: new Date().toISOString(),
      type: 'text'
    };
    
    res.json({ success: true, message });
  } catch (error) {
    res.status(500).json({ success: false, message: 'Server error' });
  }
});

module.exports = router;