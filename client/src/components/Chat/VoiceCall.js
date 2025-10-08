import React, { useState, useEffect, useRef } from 'react';
import { 
  PhoneIcon, 
  MicrophoneIcon, 
  SpeakerWaveIcon,
  XMarkIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const VoiceCall = ({ 
  isOpen, 
  onClose, 
  recipient, 
  onEndCall 
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isConnecting, setIsConnecting] = useState(true);
  const [isRinging, setIsRinging] = useState(false);
  
  const callTimerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Simulate call connection
      setIsRinging(true);
      setTimeout(() => {
        setIsRinging(false);
        setIsConnecting(false);
        startCallTimer();
      }, 3000);
    }

    return () => {
      if (callTimerRef.current) {
        clearInterval(callTimerRef.current);
      }
    };
  }, [isOpen]);

  const startCallTimer = () => {
    callTimerRef.current = setInterval(() => {
      setCallDuration(prev => prev + 1);
    }, 1000);
  };

  const formatDuration = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins.toString().padStart(2, '0')}:${secs.toString().padStart(2, '0')}`;
  };

  const handleEndCall = () => {
    if (callTimerRef.current) {
      clearInterval(callTimerRef.current);
    }
    onEndCall();
    onClose();
  };

  const toggleMute = () => {
    setIsMuted(!isMuted);
  };

  const toggleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-gradient-to-br from-blue-900 via-indigo-900 to-purple-900">
      <div className="flex items-center justify-center h-full">
        <div className="text-center text-white">
          {/* Avatar */}
          <div className="relative mb-8">
            <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
              <span className="text-white font-bold text-4xl">
                {recipient?.name?.charAt(0) || 'U'}
              </span>
            </div>
            
            {/* Ringing Animation */}
            {isRinging && (
              <div className="absolute inset-0 rounded-full border-4 border-white animate-ping"></div>
            )}
          </div>

          {/* Call Status */}
          {isConnecting ? (
            <div>
              <h2 className="text-3xl font-bold mb-2 gradient-text">
                {isRinging ? 'Ringing...' : 'Connecting...'}
              </h2>
              <p className="text-gray-300 text-lg">
                Calling {recipient?.name || 'User'}
              </p>
            </div>
          ) : (
            <div>
              <h2 className="text-3xl font-bold mb-2 gradient-text">
                {recipient?.name || 'User'}
              </h2>
              <p className="text-gray-300 mb-4 text-lg">
                {recipient?.role || 'Student'}
              </p>
              <p className="text-xl font-bold text-green-400 bg-green-400/20 px-4 py-2 rounded-xl">
                {formatDuration(callDuration)}
              </p>
            </div>
          )}

          {/* Call Controls */}
          <div className="mt-12 flex justify-center space-x-6">
            {/* Mute Button */}
            <button
              onClick={toggleMute}
              className={`p-4 rounded-full transition-all duration-200 hover:scale-110 shadow-lg ${
                isMuted 
                  ? 'bg-red-500 text-white shadow-red-500/50' 
                  : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
              }`}
            >
              <MicrophoneIcon className="h-6 w-6" />
            </button>

            {/* Speaker Button */}
            <button
              onClick={toggleSpeaker}
              className={`p-4 rounded-full transition-all duration-200 hover:scale-110 shadow-lg ${
                isSpeakerOn 
                  ? 'bg-blue-500 text-white shadow-blue-500/50' 
                  : 'bg-white/20 text-white hover:bg-white/30 backdrop-blur-sm'
              }`}
            >
              <SpeakerWaveIcon className="h-6 w-6" />
            </button>

            {/* End Call */}
            <button
              onClick={handleEndCall}
              className="p-4 bg-red-500 text-white rounded-full hover:bg-red-600 transition-all duration-200 hover:scale-110 shadow-lg shadow-red-500/50"
            >
              <PhoneIcon className="h-6 w-6 rotate-45" />
            </button>
          </div>

          {/* Call Quality Indicator */}
          {!isConnecting && (
            <div className="mt-8 flex justify-center space-x-1">
              <div className="w-2 h-8 bg-green-400 rounded-full"></div>
              <div className="w-2 h-6 bg-green-400 rounded-full"></div>
              <div className="w-2 h-4 bg-green-400 rounded-full"></div>
              <div className="w-2 h-6 bg-green-400 rounded-full"></div>
              <div className="w-2 h-8 bg-green-400 rounded-full"></div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default VoiceCall;
