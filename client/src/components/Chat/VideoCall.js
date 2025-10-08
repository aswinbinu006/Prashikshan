import React, { useState, useEffect, useRef } from 'react';
import { 
  PhoneIcon, 
  VideoCameraIcon, 
  MicrophoneIcon, 
  SpeakerWaveIcon,
  XMarkIcon,
  UserIcon
} from '@heroicons/react/24/outline';

const VideoCall = ({ 
  isOpen, 
  onClose, 
  recipient, 
  onEndCall 
}) => {
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOff, setIsVideoOff] = useState(false);
  const [isSpeakerOn, setIsSpeakerOn] = useState(false);
  const [callDuration, setCallDuration] = useState(0);
  const [isConnecting, setIsConnecting] = useState(true);
  
  const localVideoRef = useRef(null);
  const remoteVideoRef = useRef(null);
  const callTimerRef = useRef(null);

  useEffect(() => {
    if (isOpen) {
      // Simulate call connection
      setTimeout(() => {
        setIsConnecting(false);
        startCallTimer();
      }, 2000);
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

  const toggleVideo = () => {
    setIsVideoOff(!isVideoOff);
  };

  const toggleSpeaker = () => {
    setIsSpeakerOn(!isSpeakerOn);
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 bg-black">
      <div className="relative w-full h-full">
        {/* Remote Video */}
        <div className="absolute inset-0 bg-gradient-to-br from-gray-800 to-gray-900">
          {isConnecting ? (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="w-20 h-20 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-4 shadow-2xl">
                  <span className="text-white font-bold text-2xl">
                    {recipient?.name?.charAt(0) || 'U'}
                  </span>
                </div>
                <h3 className="text-3xl font-bold text-white mb-2 gradient-text">
                  Connecting to {recipient?.name || 'User'}...
                </h3>
                <div className="flex justify-center space-x-1">
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce"></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.1s'}}></div>
                  <div className="w-2 h-2 bg-white rounded-full animate-bounce" style={{animationDelay: '0.2s'}}></div>
                </div>
              </div>
            </div>
          ) : (
            <div className="flex items-center justify-center h-full">
              <div className="text-center">
                <div className="w-32 h-32 bg-gradient-to-br from-blue-500 to-indigo-500 rounded-full flex items-center justify-center mx-auto mb-6 shadow-2xl">
                  <UserIcon className="h-16 w-16 text-white" />
                </div>
                <h3 className="text-4xl font-bold text-white mb-2 gradient-text">
                  {recipient?.name || 'User'}
                </h3>
                <p className="text-gray-300 text-xl">
                  {recipient?.role || 'Student'}
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Local Video (Picture-in-Picture) */}
        <div className="absolute top-4 right-4 w-48 h-36 bg-gray-800 rounded-xl overflow-hidden shadow-2xl border-2 border-white/20">
          {isVideoOff ? (
            <div className="w-full h-full bg-gray-700 flex items-center justify-center">
              <VideoCameraIcon className="h-8 w-8 text-gray-400" />
            </div>
          ) : (
            <div className="w-full h-full bg-gradient-to-br from-blue-500 to-indigo-500 flex items-center justify-center">
              <span className="text-white font-bold text-2xl">You</span>
            </div>
          )}
        </div>

        {/* Call Info */}
        <div className="absolute top-4 left-4 text-white">
          <div className="glass-card bg-black/50 backdrop-blur-sm rounded-xl px-4 py-2 shadow-lg">
            <p className="text-sm text-gray-300">Call Duration</p>
            <p className="text-lg font-bold text-green-400">{formatDuration(callDuration)}</p>
          </div>
        </div>

        {/* Call Controls */}
        <div className="absolute bottom-8 left-1/2 transform -translate-x-1/2">
          <div className="flex items-center space-x-4 glass-card bg-black/50 backdrop-blur-sm rounded-2xl px-6 py-4 shadow-2xl">
            {/* Mute Button */}
            <button
              onClick={toggleMute}
              className={`p-4 rounded-full transition-all duration-200 hover:scale-110 shadow-lg ${
                isMuted 
                  ? 'bg-red-500 text-white shadow-red-500/50' 
                  : 'bg-gray-600 text-white hover:bg-gray-500'
              }`}
            >
              <MicrophoneIcon className="h-6 w-6" />
            </button>

            {/* Video Toggle */}
            <button
              onClick={toggleVideo}
              className={`p-4 rounded-full transition-all duration-200 hover:scale-110 shadow-lg ${
                isVideoOff 
                  ? 'bg-red-500 text-white shadow-red-500/50' 
                  : 'bg-gray-600 text-white hover:bg-gray-500'
              }`}
            >
              <VideoCameraIcon className="h-6 w-6" />
            </button>

            {/* Speaker Toggle */}
            <button
              onClick={toggleSpeaker}
              className={`p-4 rounded-full transition-all duration-200 hover:scale-110 shadow-lg ${
                isSpeakerOn 
                  ? 'bg-blue-500 text-white shadow-blue-500/50' 
                  : 'bg-gray-600 text-white hover:bg-gray-500'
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
        </div>

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 bg-black/50 backdrop-blur-sm text-white rounded-full hover:bg-black/70 transition-all"
        >
          <XMarkIcon className="h-6 w-6" />
        </button>
      </div>
    </div>
  );
};

export default VideoCall;
