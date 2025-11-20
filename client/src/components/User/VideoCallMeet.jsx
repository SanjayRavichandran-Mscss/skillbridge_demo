import React, { useState, useRef, useEffect } from 'react';

const VideoCallMeet = () => {
  const [isInCall, setIsInCall] = useState(false);
  const [meetLink, setMeetLink] = useState('');
  const [roomId, setRoomId] = useState('');
  const [showCopySuccess, setShowCopySuccess] = useState(false);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);
  const localVideoRef = useRef(null);
  const [stream, setStream] = useState(null);
  const [isMuted, setIsMuted] = useState(false);
  const [isVideoOn, setIsVideoOn] = useState(true);
  const [participants, setParticipants] = useState([{ name: 'You', avatar: 'U', level: 7, video: true }]);

  // Gamified user stats
  const user = { name: 'Player', level: 7, xp: 1247 };

  useEffect(() => {
    if (isInCall && isVideoOn) {
      startLocalVideo();
    } else {
      stopLocalVideo();
    }
  }, [isInCall, isVideoOn]);

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const startLocalVideo = async () => {
    try {
      const mediaStream = await navigator.mediaDevices.getUserMedia({
        video: true,
        audio: true,
      });
      if (localVideoRef.current) {
        localVideoRef.current.srcObject = mediaStream;
      }
      setStream(mediaStream);
    } catch (err) {
      console.error('Error accessing media devices:', err);
      alert('Unable to access camera/microphone. Please check permissions.');
    }
  };

  const stopLocalVideo = () => {
    if (stream) {
      stream.getTracks().forEach(track => track.stop());
      setStream(null);
    }
    if (localVideoRef.current) {
      localVideoRef.current.srcObject = null;
    }
  };

  const generateRoomId = () => {
    return Math.random().toString(36).substring(2, 10);
  };

  const createMeetLink = () => {
    const id = generateRoomId();
    setRoomId(id);
    const link = `${window.location.origin}/meet/${id}`;
    setMeetLink(link);
    setIsInCall(true);
  };

  const joinMeet = (id) => {
    setRoomId(id);
    setMeetLink(`${window.location.origin}/meet/${id}`);
    setIsInCall(true);
    startLocalVideo();
  };

  const toggleMute = () => {
    if (stream) {
      const audioTrack = stream.getAudioTracks()[0];
      audioTrack.enabled = !audioTrack.enabled;
      setIsMuted(!isMuted);
    }
  };

  const toggleVideo = () => {
    if (stream) {
      const videoTrack = stream.getVideoTracks()[0];
      videoTrack.enabled = !videoTrack.enabled;
      setIsVideoOn(!isVideoOn);
    }
  };

  const endCall = () => {
    stopLocalVideo();
    setIsInCall(false);
    setMeetLink('');
    setRoomId('');
    setIsMuted(false);
    setIsVideoOn(true);
    setParticipants([{ name: 'You', avatar: 'U', level: 7, video: true }]);
    setIsSidebarOpen(false);
  };

  const copyLink = () => {
    navigator.clipboard.writeText(meetLink);
    setShowCopySuccess(true);
    setTimeout(() => setShowCopySuccess(false), 2000);
  };

  const SidebarContent = () => (
    <div className="flex flex-col h-full bg-white shadow-xl border-r border-gray-200 overflow-hidden">
      {/* Header */}
      <div className="p-2 md:p-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-b border-indigo-800">
        <div className="flex items-center justify-between">
          <div className="flex items-center">
            <div className="relative mr-2 md:mr-3">
              <div className="w-8 h-8 md:w-10 md:h-10 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full flex items-center justify-center text-white font-bold text-xs md:text-sm shadow-lg">
                {user.name[0]}
              </div>
              <div className="absolute -bottom-1 -right-1 w-4 h-4 md:w-5 md:h-5 bg-green-400 rounded-full flex items-center justify-center text-xs font-bold shadow-md border-2 border-white">
                Lv. {user.level}
              </div>
            </div>
            <div className="hidden sm:block">
              <h2 className="text-sm font-bold">{user.name}</h2>
              <p className="text-xs opacity-90">XP: {user.xp}</p>
            </div>
            <div className="sm:hidden">
              <h2 className="text-xs font-bold">{user.name}</h2>
            </div>
          </div>
          <div className="flex items-center space-x-1">
            <span className="text-xs">Session XP: +200</span>
          </div>
        </div>
      </div>

      {/* Participants List */}
      <div className="flex-1 overflow-y-auto p-2 md:p-4">
        <h3 className="text-xs md:text-sm font-semibold text-gray-900 mb-2 md:mb-3">
          Participants ({participants.length})
        </h3>
        <div className="space-y-2 md:space-y-3">
          {participants.map((participant, index) => (
            <div key={index} className="flex items-center space-x-2 md:space-x-3 p-2 md:p-3 bg-gray-50 rounded-lg">
              <div className="relative">
                <div className={`w-8 h-8 md:w-10 md:h-10 rounded-full flex items-center justify-center text-white font-bold text-xs shadow-md ${participant.video ? 'bg-gradient-to-r from-blue-500 to-indigo-600' : 'bg-gray-400'}`}>
                  {participant.avatar}
                </div>
                {!participant.video && <div className="absolute inset-0 bg-red-500 opacity-50 rounded-full flex items-center justify-center text-white text-xs">📹</div>}
              </div>
              <div className="flex-1 min-w-0">
                <p className="text-xs md:text-sm font-medium text-gray-900 truncate">{participant.name}</p>
                <p className="text-xs text-gray-500 hidden sm:block">Lv. {participant.level}</p>
              </div>
              <div className="text-xs text-green-500">🟢</div>
            </div>
          ))}
        </div>
      </div>

      {/* Quick Controls (Pre-Call) */}
      {!isInCall && (
        <div className="p-2 md:p-4 border-t border-gray-200 bg-gray-50">
          <button
            onClick={createMeetLink}
            className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-2 md:py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 flex items-center justify-center space-x-2 text-sm"
          >
            <span>🎥 Start Meet</span>
          </button>
          <div className="mt-2 md:mt-3">
            <input
              type="text"
              placeholder="Enter Room ID to Join"
              className="w-full px-2 md:px-3 py-2 bg-white border border-gray-300 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-indigo-500"
              onKeyPress={(e) => {
                if (e.key === 'Enter') {
                  joinMeet(e.target.value);
                }
              }}
            />
          </div>
        </div>
      )}
    </div>
  );

  return (
    <div className="flex h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-50 md:hidden bg-black/50" 
          onClick={() => setIsSidebarOpen(false)}
        >
          <div 
            className="absolute left-0 top-0 h-full w-80 bg-white shadow-xl border-r border-gray-200 overflow-hidden flex flex-col"
            onClick={(e) => e.stopPropagation()}
          >
            <SidebarContent />
          </div>
        </div>
      )}

      {/* Desktop Sidebar */}
      <div className="hidden md:flex w-80 flex-col">
        <SidebarContent />
      </div>

      {/* Main Video Call Area */}
      <div className="flex-1 flex flex-col bg-white relative">
        {/* Pre-Call Screen */}
        {!isInCall ? (
          <div className="flex-1 flex flex-col bg-gradient-to-b from-indigo-600 to-purple-600 text-white">
            {/* Mobile Header */}
            <div className="md:hidden p-4 flex items-center justify-between">
              <button 
                onClick={toggleSidebar}
                className="p-2 hover:bg-white/20 rounded-full transition-colors text-white"
              >
                ☰
              </button>
              <h1 className="text-xl font-bold mx-auto">Video Meet</h1>
            </div>
            {/* Content */}
            <div className="flex-1 flex items-center justify-center p-4 md:p-0">
              <div className="text-center space-y-4 md:space-y-6 max-w-md w-full">
                <div className="w-20 h-20 md:w-24 md:h-24 bg-white/20 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6">
                  <span className="text-3xl md:text-4xl">📹</span>
                </div>
                <h1 className="text-2xl md:text-3xl font-bold">Ready to Level Up?</h1>
                <p className="text-base md:text-lg opacity-90">Start a video meet to collaborate, share knowledge, and earn XP with your mentors!</p>
                <div className="flex flex-col sm:flex-row space-y-2 sm:space-y-0 sm:space-x-4 justify-center">
                  <button
                    onClick={createMeetLink}
                    className="bg-white text-indigo-600 px-6 py-2 md:px-8 md:py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-sm"
                  >
                    Create Meet Link
                  </button>
                  <button
                    onClick={toggleSidebar}
                    className="border-2 border-white text-white px-6 py-2 md:px-8 md:py-3 rounded-xl font-semibold hover:bg-white/20 transition-all duration-200 text-sm"
                  >
                    Join Meet
                  </button>
                </div>
              </div>
            </div>
          </div>
        ) : (
          <>
            {/* Mobile Header during Call */}
            <div className="md:hidden p-4 bg-gradient-to-b from-indigo-600 to-purple-600 text-white flex items-center justify-between border-b border-indigo-800 shadow-lg">
              <button 
                onClick={toggleSidebar}
                className="p-2 hover:bg-white/20 rounded-full transition-colors text-white"
              >
                ☰ Participants
              </button>
              <span className="text-sm font-semibold">Room: {roomId}</span>
            </div>

            {/* Video Feeds Grid */}
            <div className="flex-1 relative overflow-hidden md:rounded-lg md:shadow-2xl">
              {/* Simulate Remote Video (in real app, this would be remote stream) */}
              <video
                ref={localVideoRef}
                autoPlay
                muted
                playsInline
                className="absolute inset-0 w-full h-full object-cover"
                style={{ transform: 'scaleX(-1)' }} // Mirror local video
              />
              {/* Overlay for no video */}
              {!isVideoOn && (
                <div className="absolute inset-0 flex items-center justify-center bg-black/50">
                  <div className="text-white text-center space-y-2">
                    <span className="text-4xl md:text-6xl">📹</span>
                    <p className="text-base md:text-lg">Camera Off</p>
                  </div>
                </div>
              )}
              {/* Participant Indicators */}
              <div className="absolute top-2 left-2 md:top-4 md:left-4 space-y-1 md:space-y-2">
                {participants.slice(1).map((p, i) => (
                  <div key={i} className="bg-black/50 text-white px-2 py-1 md:px-3 md:py-1 rounded-full text-xs md:text-sm flex items-center space-x-1 md:space-x-2">
                    <span className="w-1.5 h-1.5 md:w-2 md:h-2 bg-green-500 rounded-full"></span>
                    <span>{p.name}</span>
                  </div>
                ))}
              </div>
            </div>

            {/* Meet Link Display */}
            {meetLink && (
              <div className="p-2 md:p-4 bg-white/80 backdrop-blur-sm border-b border-gray-200">
                <div className="flex items-center justify-between">
                  <div className="flex-1 pr-2">
                    <p className="text-xs md:text-sm text-gray-600">Share this link:</p>
                    <div className="flex items-center space-x-1 md:space-x-2">
                      <input
                        type="text"
                        value={meetLink}
                        readOnly
                        className="flex-1 px-2 md:px-3 py-1 bg-white border border-gray-300 rounded text-xs md:text-sm"
                      />
                      <button
                        onClick={copyLink}
                        className="bg-indigo-600 text-white px-3 md:px-4 py-1 rounded text-xs md:text-sm hover:bg-indigo-700 transition-colors"
                      >
                        Copy
                      </button>
                    </div>
                    {showCopySuccess && <p className="text-xs text-green-600 mt-1">Copied to clipboard! 📋</p>}
                  </div>
                  <button
                    onClick={() => setMeetLink('')}
                    className="text-gray-500 hover:text-gray-700 p-1"
                  >
                    ✕
                  </button>
                </div>
              </div>
            )}

            {/* Call Controls */}
            <div className="p-2 md:p-4 bg-white border-t border-gray-200 shadow-lg flex items-center justify-center space-x-2 md:space-x-4 flex-wrap gap-2">
              <button
                onClick={toggleMute}
                className={`p-2 md:p-3 rounded-full transition-all duration-200 shadow-lg ${
                  isMuted
                    ? 'bg-red-500 text-white hover:bg-red-600'
                    : 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                }`}
              >
                {isMuted ? '🔇' : '🔊'}
              </button>
              <button
                onClick={toggleVideo}
                className={`p-2 md:p-3 rounded-full transition-all duration-200 shadow-lg ${
                  isVideoOn
                    ? 'bg-gray-200 text-gray-700 hover:bg-gray-300'
                    : 'bg-red-500 text-white hover:bg-red-600'
                }`}
              >
                {isVideoOn ? '📹' : '📹'}
              </button>
              <button className="p-2 md:p-3 bg-blue-500 text-white rounded-full hover:bg-blue-600 transition-colors shadow-lg">
                🖥️
              </button>
              <button
                onClick={endCall}
                className="p-2 md:p-3 bg-red-500 text-white rounded-full hover:bg-red-600 transition-colors shadow-lg ml-auto"
              >
                📞
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default VideoCallMeet;