import React, { useState, useEffect, useRef } from 'react';
import { 
  PhoneIcon, 
  VideoCameraIcon, 
  MicrophoneIcon, 
  SpeakerWaveIcon,
  XMarkIcon,
  UserIcon,
  UsersIcon,
  ChatBubbleLeftRightIcon,
  ShareIcon
} from '@heroicons/react/24/outline';

const MeetingRoom = ({ 
  isOpen, 
  onClose, 
  meetingTitle = 'Interview Meeting',
  participants = [],
  onEndMeeting 
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [meetingDuration, setMeetingDuration] = useState(0);
  const [isConnecting, setIsConnecting] = useState(true);
  const [showChat, setShowChat] = useState(false);
  const [showParticipants, setShowParticipants] = useState(false);
  
  const meetingTimerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Simulate meeting connection
      setTimeout(() => {
        setIsConnecting(false);
        startMeetingTimer();
      }, 2000);
    }

    return () => {
      if (meetingTimerRef.current) {
        clearInterval(meetingTimerRef.current);
      }
    };
  }, [isOpen]);

  const startMeetingTimer = () => {
    meetingTimerRef.current = setInterval(() => {
      setMeetingDuration(prev => prev + 1);
    }, 1000);
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndMeeting = () => {
    if (meetingTimerRef.current) {
      clearInterval(meetingTimerRef.current);
    }
    onEndMeeting();
    onClose();
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleVideo = () => {
    setIsVideoOff(!isVideoOff);
  };

  const toggleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-gray-900 via-blue-900 to-indigo-900">
      <div className="relative w-full h-full flex">
        {/* Main Video Area */}
        <div className="flex-1 relative bg-gradient-to-br from-gray-800 to-gray-900">
          {/* Meeting Header */}
          <div className="absolute top-4 left-4 right-4 z-10 flex items-center justify-between">
            <div className="glass-card bg-black/50 backdrop-blur-sm rounded-xl px-4 py-2 text-white shadow-lg">
              <h3 className="font-bold gradient-text">{meetingTitle}</h3>
              <p className="text-sm text-gray-300">
                {formatDuration(meetingDuration)} • {participants.length} participants
              </p>
            </div>
            
            <div className="flex items-center space-x-2">
              <button
                onClick={() => setShowParticipants(!showParticipants)}
                className="p-2 glass-card bg-black/50 backdrop-blur-sm text-white rounded-lg hover:bg-blue-500/20 transition-all duration-200 hover:scale-105"
              >
                <UsersIcon className="h-5 w-5" />
              </button>
              
              <button
                onClick={() => setShowChat(!showChat)}
                className="p-2 glass-card bg-black/50 backdrop-blur-sm text-white rounded-lg hover:bg-green-500/20 transition-all duration-200 hover:scale-105"
              >
                <ChatBubbleLeftRightIcon className="h-5 w-5" />
              </button>
              
              <button
                className="p-2 glass-card bg-black/50 backdrop-blur-sm text-white rounded-lg hover:bg-purple-500/20 transition-all duration-200 hover:scale-105"
              >
                <ShareIcon className="h-5 w-5" />
              </button>
            </div>
          </div>

          {/* Main Video Display */}
          <div className="flex items-center justify-center h-full">
            {isConnecting ? (
              <div className="text-center text-white">
                <div className="w-24 h-24 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-6">
                  <UserIcon className="h-12 w-12 text-blue-600" />
                </div>
                <h3 className="text-2xl font-bold mb-2">Joining Meeting...</h3>
                <div className="flex justify-center space-x-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-2 gap-4 w-full h-full p-4">
                {/* Your Video */}
                <div className="bg-gray-700 rounded-xl flex items-center justify-center">
                  {isVideoOff ? (
                    <div className="text-center">
                      <VideoCameraIcon className="h-12 w-12 text-gray-400 mx-auto mb-2" />
                      <p className="text-gray-400">Your video is off</p>
                    </div>
                  ) : (
                    <div className="w-full h-full bg-gradient-to-br from-blue-100 to-indigo-100 rounded-xl flex items-center justify-center">
                      <span className="text-blue-600 font-semibold text-2xl">You</span>
                    </div>
                  )}
                </div>

                {/* Other Participants */}
                {participants.map((participant, index) => (
                  <div key={index} className="bg-gray-700 rounded-xl flex items-center justify-center">
                    <div className="text-center text-white">
                      <div className="w-16 h-16 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center mx-auto mb-2">
                        <span className="text-blue-600 font-semibold text-xl">
                          {participant.name?.charAt(0) || 'U'}
                        </span>
                      </div>
                      <p className="text-sm">{participant.name}</p>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Meeting Controls */}
          <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
            <div className="flex items-center space-x-4 bg-black/50 backdrop-blur-sm rounded-2xl px-6 py-4">
              {/* Mute Button */}
              <button
                onClick={toggleMute}
                className={`p-4 rounded-full transition-all ${
                  isMuted 
                    ? 'bg-red-500 text-white' 
                    : 'bg-gray-600 text-white hover:bg-gray-500'
                }`}
              >
                <MicrophoneIcon className="h-6 w-6" />
              </button>

              {/* Video Toggle */}
              <button
                onClick={toggleVideo}
                className={`p-4 rounded-full transition-all ${
                  isVideoOff 
                    ? 'bg-red-500 text-white' 
                    : 'bg-gray-600 text-white hover:bg-gray-500'
                }`}
              >
                <VideoCameraIcon className="h-6 w-6" />
              </button>

              {/* Speaker Toggle */}
              <button
                onClick={toggleSpeaker}
                className={`p-4 rounded-full transition-all ${
                  isSpeakerOn 
                    ? 'bg-blue-500 text-white' 
                    : 'bg-gray-600 text-white hover:bg-gray-500'
                }`}
              >
                <SpeakerWaveIcon className="h-6 w-6" />
              </button>

              {/* End Meeting */}
              <button
                onClick={handleEndMeeting}
                className="p-4 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all"
              >
                <PhoneIcon className="h-6 w-6 rotate-45" />
              </button>
            </div>
          </div>
        </div>

        {/* Sidebar for Chat and Participants */}
        {(showChat || showParticipants) && (
          <div className="w-80 bg-white border-l border-gray-200 flex flex-col">
            {/* Sidebar Header */}
            <div className="p-4 border-b border-gray-200">
              <div className="flex items-center justify-between">
                <h3 className="font-semibold text-gray-900">
                  {showChat ? 'Chat' : 'Participants'}
                </h3>
                <button
                  onClick={() => {
                    setShowChat(false);
                    setShowParticipants(false);
                  }}
                  className="p-1 text-gray-400 hover:text-gray-600"
                >
                  <XMarkIcon className="h-5 w-5" />
                </button>
              </div>
            </div>

            {/* Sidebar Content */}
            <div className="flex-1 overflow-y-auto p-4">
              {showChat && (
                <div className="space-y-4">
                  <div className="text-center text-gray-500 text-sm">
                    Chat feature coming soon...
                  </div>
                </div>
              )}

              {showParticipants && (
                <div className="space-y-3">
                  {participants.map((participant, index) => (
                    <div key={index} className="flex items-center space-x-3">
                      <div className="w-8 h-8 bg-gradient-to-br from-blue-100 to-indigo-100 rounded-full flex items-center justify-center">
                        <span className="text-blue-600 font-semibold text-sm">
                          {participant.name?.charAt(0) || 'U'}
                        </span>
                      </div>
                      <div>
                        <p className="font-medium text-gray-900">{participant.name}</p>
                        <p className="text-sm text-gray-500">{participant.role}</p>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export default MeetingRoom;
