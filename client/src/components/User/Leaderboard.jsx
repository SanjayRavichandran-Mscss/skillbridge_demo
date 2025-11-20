import React, { useState } from 'react';
import Header from './Header'; // Adjust the import path as needed

const leaderboardData = [
  {
    id: 1,
    name: 'Alice Johnson',
    role: 'Learner',
    avatar: 'A',
    coins: 980,
    learnedCourses: 24,
    rating: 4.9,
    level: 12,
  },
  {
    id: 2,
    name: 'Bob Smith',
    role: 'Mentor',
    avatar: 'B',
    coins: 870,
    learnedCourses: 18,
    rating: 4.8,
    level: 10,
  },
  {
    id: 3,
    name: 'Clara Davis',
    role: 'Learner',
    avatar: 'C',
    coins: 1120,
    learnedCourses: 30,
    rating: 4.7,
    level: 15,
  },
  {
    id: 4,
    name: 'David Lee',
    role: 'Mentor',
    avatar: 'D',
    coins: 750,
    learnedCourses: 22,
    rating: 4.95,
    level: 11,
  },
  {
    id: 5,
    name: 'Eva Wilson',
    role: 'Learner',
    avatar: 'E',
    coins: 650,
    learnedCourses: 15,
    rating: 4.6,
    level: 8,
  },
];

const getRankBadge = (rank) => {
  switch (rank) {
    case 1:
      return { emoji: '🥇', bg: 'from-yellow-400 to-orange-500', text: 'text-yellow-900' };
    case 2:
      return { emoji: '🥈', bg: 'from-gray-400 to-gray-600', text: 'text-gray-900' };
    case 3:
      return { emoji: '🥉', bg: 'from-amber-500 to-red-500', text: 'text-amber-900' };
    default:
      return { emoji: `#${rank}`, bg: 'from-gray-200 to-gray-300', text: 'text-gray-700' };
  }
};

const Leaderboard = () => {
  const [activeTab, setActiveTab] = useState('coins');

  // User data for header
  const user = { name: 'Your Name', avatar: 'Y', level: 7, xp: 1247 };

  // Sort data based on tab
  const getSortedData = () => {
    const data = [...leaderboardData];
    switch (activeTab) {
      case 'coins':
        return data.sort((a, b) => b.coins - a.coins);
      case 'courses':
        return data.filter(user => user.role === 'Learner').sort((a, b) => b.learnedCourses - a.learnedCourses);
      case 'rating':
        return data.sort((a, b) => b.rating - a.rating);
      default:
        return data;
    }
  };

  const sortedData = getSortedData();
  const maxValue = activeTab === 'rating' ? 5 : Math.max(...sortedData.map(d => activeTab === 'coins' ? d.coins : d.learnedCourses));

  const tabs = [
    { id: 'coins', label: 'High Earned Coins 🪙' },
    { id: 'courses', label: 'Most Learned Learners 📚' },
    { id: 'rating', label: 'Top Rated ⭐' },
  ];

  const getMetricValue = (user) => {
    switch (activeTab) {
      case 'coins': return user.coins;
      case 'courses': return user.learnedCourses;
      case 'rating': return user.rating;
      default: return 0;
    }
  };

  const getMetricLabel = (value) => {
    switch (activeTab) {
      case 'coins': return `${value} 🪙`;
      case 'courses': return `${value} Courses`;
      case 'rating': return `${value.toFixed(1)} / 5`;
      default: return value;
    }
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-blue-50 to-purple-100">
      {/* Header */}
      <Header 
        title="🎮 Global Leaderboard" 
        subtitle="Compete, Climb, Conquer! Earn badges and level up your profile." 
        user={user} 
      />

      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Tabs */}
        <div className="flex flex-wrap justify-center mb-8 bg-white rounded-xl shadow-lg p-1 border border-gray-200">
          {tabs.map((tab) => (
            <button
              key={tab.id}
              onClick={() => setActiveTab(tab.id)}
              className={`px-4 py-2 rounded-lg font-semibold text-sm transition-all duration-300 flex items-center space-x-2 ${
                activeTab === tab.id
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-md transform scale-105'
                  : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'
              }`}
            >
              <span>{tab.label}</span>
            </button>
          ))}
        </div>

        {/* Leaderboard Cards */}
        <div className="space-y-6">
          {sortedData.slice(0, 10).map((user, index) => {
            const rank = index + 1;
            const badge = getRankBadge(rank);
            const value = getMetricValue(user);
            const progressPercent = activeTab === 'rating' ? (value / 5) * 100 : (value / maxValue) * 100;

            return (
              <div
                key={user.id}
                className={`bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 border border-gray-100 overflow-hidden transform hover:-translate-y-1 ${
                  rank <= 3 ? 'ring-4 ring-indigo-100' : ''
                }`}
              >
                <div className="p-6 flex items-center space-x-4">
                  {/* Rank Badge */}
                  <div className={`w-12 h-12 rounded-full flex items-center justify-center shadow-lg ${badge.bg} ${badge.text} font-bold text-lg`}>
                    {badge.emoji}
                  </div>

                  {/* User Info */}
                  <div className="flex-1 min-w-0">
                    <div className="flex items-center space-x-3">
                      <div className="w-10 h-10 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-sm shadow-md">
                        {user.avatar}
                      </div>
                      <div>
                        <h3 className="text-lg font-bold text-gray-900 truncate">{user.name}</h3>
                        <p className="text-sm text-gray-500 flex items-center space-x-1">
                          <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                            user.role === 'Learner' ? 'bg-green-100 text-green-800' : 'bg-purple-100 text-purple-800'
                          }`}>
                            {user.role}
                          </span>
                          <span>• Lv. {user.level}</span>
                        </p>
                      </div>
                    </div>
                  </div>

                  {/* Metric Value */}
                  <div className="text-right">
                    <div className="text-2xl font-bold bg-gradient-to-r from-indigo-600 to-purple-600 bg-clip-text text-transparent">
                      {getMetricLabel(value)}
                    </div>
                    <p className="text-sm text-gray-500">{activeTab === 'rating' ? 'Rating' : activeTab === 'coins' ? 'Coins' : 'Courses'}</p>
                  </div>

                  {/* Progress Bar */}
                  <div className="w-24">
                    <div className="flex items-center space-x-2 text-xs text-gray-600 mb-1">
                      <span>{Math.round(progressPercent)}%</span>
                      <span className="flex-1 bg-gray-200 rounded-full h-1.5">
                        <div
                          className="bg-gradient-to-r from-indigo-500 to-purple-600 h-1.5 rounded-full transition-all duration-700 ease-out"
                          style={{ width: `${progressPercent}%` }}
                        />
                      </span>
                    </div>
                  </div>
                </div>

                {/* Gamified Footer */}
                {rank <= 3 && (
                  <div className="bg-gradient-to-r from-indigo-50 to-purple-50 px-6 py-3 border-t border-gray-100">
                    <p className="text-xs text-gray-600 flex items-center justify-center space-x-2">
                      <span>🏆</span>
                      <span>Top {rank} Badge Unlocked! +{rank * 50} Bonus XP</span>
                      <span>✨</span>
                    </p>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* Empty State if no data */}
        {sortedData.length === 0 && (
          <div className="text-center py-12">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <span className="text-3xl">🏆</span>
            </div>
            <h3 className="text-xl font-semibold text-gray-900 mb-2">No Leaders Yet!</h3>
            <p className="text-gray-600">Be the first to climb the ranks. Start earning today!</p>
          </div>
        )}

        {/* Footer Motivation */}
        <div className="text-center mt-12 p-6 bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-2xl shadow-lg">
          <h3 className="text-lg font-bold mb-2">Ready to Join the Elite?</h3>
          <p className="text-sm opacity-90 mb-4">Climb the leaderboard and unlock exclusive rewards!</p>
          <button className="bg-white text-indigo-600 px-6 py-2 rounded-full font-semibold hover:bg-gray-100 transition-colors shadow-lg">
            Start Quest 🚀
          </button>
        </div>
      </div>
    </div>
  );
};

export default Leaderboard;