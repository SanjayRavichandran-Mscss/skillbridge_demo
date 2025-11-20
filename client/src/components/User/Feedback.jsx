import React, { useState } from 'react';

const Feedback = () => {
  const [rating, setRating] = useState(0);
  const [comment, setComment] = useState('');
  const [submitted, setSubmitted] = useState(false);
  const [hoveredStar, setHoveredStar] = useState(0);
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  // Gamified user stats
  const user = { name: 'Player', level: 7, xp: 1247 };

  const stars = [1, 2, 3, 4, 5];

  const toggleSidebar = () => {
    setIsSidebarOpen(!isSidebarOpen);
  };

  const handleRating = (star) => {
    setRating(star);
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (rating > 0 && comment.trim()) {
      // Simulate submission
      alert(`Thank you for your feedback! You've earned +50 XP for sharing your thoughts. 🌟`);
      setSubmitted(true);
      setRating(0);
      setComment('');
    } else {
      alert('Please provide a rating and comment.');
    }
  };

  const handleCopyReview = () => {
    navigator.clipboard.writeText(`Rated ${rating} stars: ${comment}`);
    alert('Review copied to clipboard! Share your wisdom with the community. 📋');
  };

  if (submitted) {
    return (
      <div className="flex h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
        <div className="flex-1 flex items-center justify-center p-3 md:p-6">
          <div className="bg-white rounded-2xl shadow-xl p-6 md:p-8 text-center max-w-md w-full border border-gray-200">
            <div className="w-16 h-16 md:w-20 md:h-20 bg-gradient-to-r from-green-500 to-teal-600 rounded-full flex items-center justify-center mx-auto mb-4 md:mb-6 text-white text-2xl md:text-3xl shadow-lg">
              🎉
            </div>
            <h2 className="text-xl md:text-2xl font-bold text-gray-900 mb-2">Feedback Submitted!</h2>
            <p className="text-gray-600 mb-3 md:mb-4 text-sm">Your voice helps us level up the platform. +50 XP earned!</p>
            <div className="flex justify-center space-x-1 md:space-x-2 mb-4 md:mb-6">
              {[1, 2, 3, 4, 5].map((star) => (
                <span key={star} className={`text-xl md:text-2xl ${star <= rating ? 'text-yellow-400' : 'text-gray-300'}`}>
                  ⭐
                </span>
              ))}
            </div>
            <button
              onClick={() => setSubmitted(false)}
              className="w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 text-sm"
            >
              Submit Another Feedback
            </button>
          </div>
        </div>
      </div>
    );
  }

  const SidebarContent = () => (
    <>
      {/* Header with User Profile */}
      <div className="p-3 md:p-4 bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-b border-indigo-800">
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
            <span className="text-xs">Feedback XP: +50</span>
            <div className="w-12 h-1 md:w-16 md:h-1 bg-white/30 rounded-full overflow-hidden">
              <div className="h-full bg-yellow-300 rounded-full w-2/3 transition-all duration-300"></div>
            </div>
          </div>
        </div>
      </div>

      {/* Feedback Categories */}
      <div className="p-2 md:p-3 bg-gray-50 border-b border-gray-200">
        <h3 className="text-xs md:text-sm font-semibold text-gray-900 mb-2 md:mb-3">Rate Your Experience</h3>
        <div className="space-y-2 text-xs">
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" name="category" className="hidden" />
            <span className="w-3 h-3 bg-indigo-500 rounded-full"></span>
            <span>Mentor Session</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" name="category" className="hidden" />
            <span className="w-3 h-3 bg-indigo-500 rounded-full"></span>
            <span>Platform Features</span>
          </label>
          <label className="flex items-center space-x-2 cursor-pointer">
            <input type="radio" name="category" className="hidden" />
            <span className="w-3 h-3 bg-indigo-500 rounded-full"></span>
            <span>Video Call</span>
          </label>
        </div>
      </div>

      {/* Past Feedback Stats */}
      <div className="overflow-y-auto flex-1 md:h-[calc(100vh-200px)] p-2 md:p-4">
        <h3 className="text-xs md:text-sm font-semibold text-gray-900 mb-2 md:mb-3">Your Feedback History</h3>
        <div className="space-y-2 md:space-y-3">
          {[...Array(3)].map((_, index) => (
            <div key={index} className="flex items-center justify-between p-2 md:p-3 bg-gray-50 rounded-lg text-xs">
              <div className="flex items-center space-x-2 flex-1 min-w-0">
                <span className="text-yellow-500 truncate">⭐⭐⭐⭐⭐</span>
                <span className="truncate ml-1">"Great session!"</span>
              </div>
              <span className="text-green-500">+50 XP</span>
            </div>
          ))}
        </div>
      </div>
    </>
  );

  return (
    <div className="flex h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="fixed inset-0 z-50 md:hidden bg-black/50" 
          onClick={toggleSidebar}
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
      <div className="hidden md:flex w-80 bg-white shadow-xl border-r border-gray-200 overflow-hidden flex flex-col">
        <SidebarContent />
      </div>

      {/* Main Feedback Form */}
      <div className="flex-1 flex flex-col bg-white">
        {/* Header */}
        <div className="relative p-2 md:p-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white border-b border-indigo-800 shadow-lg">
          <button 
            onClick={toggleSidebar}
            className="md:hidden absolute left-2 top-2 p-2 hover:bg-white/20 rounded-full transition-colors text-white z-10"
          >
            ☰
          </button>
          <div className="md:pl-0 pl-12 md:max-w-2xl mx-auto">
            <h1 className="text-xl md:text-2xl font-bold mb-1 md:mb-2">Share Your Feedback</h1>
            <p className="text-xs md:text-sm opacity-90">Your insights power our growth. Earn XP for every review! 🌟</p>
          </div>
        </div>

        {/* Form Area */}
        <div className="flex-1 overflow-y-auto p-3 md:p-6 space-y-4 md:space-y-8 bg-gradient-to-b from-white to-indigo-50">
          <form onSubmit={handleSubmit} className="max-w-2xl mx-auto w-full space-y-4 md:space-y-6">
            {/* Star Rating */}
            <div className="bg-white p-4 md:p-6 rounded-2xl shadow-lg border border-gray-200">
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">How was your experience?</h3>
              <div className="flex items-center justify-center space-x-1 mb-3 md:mb-4">
                {stars.map((star) => (
                  <button
                    key={star}
                    type="button"
                    onClick={() => handleRating(star)}
                    onMouseEnter={() => setHoveredStar(star)}
                    onMouseLeave={() => setHoveredStar(0)}
                    className="text-2xl md:text-3xl transition-all duration-200"
                  >
                    <span className={`${
                      star <= (hoveredStar || rating) ? 'text-yellow-400' : 'text-gray-300'
                    } hover:text-yellow-400 transform hover:scale-110`}>
                      ⭐
                    </span>
                  </button>
                ))}
              </div>
              <p className="text-center text-xs md:text-sm text-gray-500">
                {rating > 0 ? `You rated ${rating} star${rating > 1 ? 's' : ''}.` : 'Select your rating above.'}
              </p>
            </div>

            {/* Comment Section */}
            <div className="bg-white p-4 md:p-6 rounded-2xl shadow-lg border border-gray-200">
              <h3 className="text-base md:text-lg font-semibold text-gray-900 mb-3 md:mb-4">Tell us more...</h3>
              <textarea
                value={comment}
                onChange={(e) => setComment(e.target.value)}
                placeholder="Share your thoughts, suggestions, or epic wins! What can we do to make your next level even better? 🚀"
                rows={4}
                className="w-full px-3 md:px-4 py-3 bg-gray-50 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:border-transparent resize-none text-sm"
              />
              <p className="text-xs text-gray-500 mt-2">
                Be detailed for bonus XP! (Max 500 characters)
              </p>
            </div>

            {/* Gamified Rewards Preview */}
            <div className="bg-gradient-to-r from-green-50 to-teal-50 p-4 md:p-6 rounded-2xl border border-green-200">
              <h3 className="text-base md:text-lg font-semibold text-green-800 mb-3 md:mb-4">Rewards Await!</h3>
              <div className="grid grid-cols-2 gap-3 md:gap-4 text-xs md:text-sm">
                <div className="text-center p-2 md:p-3 bg-white rounded-xl shadow-sm">
                  <div className="text-xl md:text-2xl mb-1">⭐</div>
                  <p className="text-gray-600">Public Badge</p>
                </div>
                <div className="text-center p-2 md:p-3 bg-white rounded-xl shadow-sm">
                  <div className="text-xl md:text-2xl mb-1">+50</div>
                  <p className="text-gray-600">XP Boost</p>
                </div>
              </div>
              <p className="text-xs text-green-700 mt-2 md:mt-3 text-center italic">
                "Feedback is the breakfast of champions." – Ken Blanchard
              </p>
            </div>
          </form>
        </div>

        {/* Footer: Submit Button */}
        <div className="p-3 md:p-6 bg-white border-t border-gray-200 shadow-lg">
          <div className="max-w-2xl mx-auto flex flex-col md:flex-row space-y-2 md:space-y-0 md:space-x-3">
            <button
              type="button"
              onClick={handleCopyReview}
              disabled={rating === 0}
              className="w-full md:flex-1 bg-gray-100 text-gray-700 py-3 rounded-xl font-semibold border border-gray-300 disabled:opacity-50 disabled:cursor-not-allowed hover:bg-gray-200 transition-colors text-sm"
            >
              Copy Draft Review
            </button>
            <button
              type="submit"
              onClick={handleSubmit}
              disabled={rating === 0 || !comment.trim()}
              className="w-full md:flex-1 bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3 rounded-xl font-semibold shadow-lg hover:shadow-xl transform hover:scale-105 transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center space-x-2 text-sm"
            >
              <span>Submit Feedback</span>
              <span>🌟</span>
            </button>
          </div>
          <p className="text-xs text-gray-500 mt-2 text-center">
            Anonymous option available | Data protected & premium secure
          </p>
        </div>
      </div>
    </div>
  );
};

export default Feedback;