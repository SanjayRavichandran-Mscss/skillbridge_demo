import React, { useState } from 'react';
import { X, Sparkles, Trophy, User, Coins } from 'lucide-react';
import Header from '../../components/User/Header'; // Adjust path as needed
import LearnersProfile from '../../components/User/LearnersProfile'; // Adjust path as needed
import MentorsProfile from '../../components/User/MentorsProfile'; // Adjust path as needed
import ViewProfile from '../../components/profile/ViewProfile'; // Adjust path as needed
import MyCredits from '../../components/User/MyCredits'; // Adjust path as needed
import Notifications from '../../components/User/Notifications'; // Adjust path as needed

const leaderboardData = {
  learners: [
    { name: 'Alice Johnson', coins: 45, intro: 'Aspiring web developer eager to learn.' },
    { name: 'David Kim', coins: 40, intro: 'Mobile app learner focusing on React Native.' },
    { name: 'Jack Morales', coins: 38, intro: 'Project management student studying Agile.' },
  ],
  mentors: [
    { name: 'Lisa Garcia', coins: 90, intro: 'Machine learning engineer building AI apps.' },
    { name: 'David Brown', coins: 80, intro: 'DevOps engineer focusing on CI/CD pipelines.' },
    { name: 'Jane Smith', coins: 75, intro: 'Python expert specializing in data science.' },
  ],
};

const UserPage = () => {
  const [isPanelOpen, setIsPanelOpen] = useState(false);
  const [isCreditsOpen, setIsCreditsOpen] = useState(false);
  const [isNotificationsOpen, setIsNotificationsOpen] = useState(false);
  const [isLeaderboardOpen, setIsLeaderboardOpen] = useState(false);

  // Tab state for mobile
  const [selectedTab, setSelectedTab] = useState('learners');

  const handleUpdateProfile = () => setIsPanelOpen(true);
  const handleOpenCredits = () => setIsCreditsOpen(true);
  const handleOpenNotifications = () => setIsNotificationsOpen(true);
  const toggleLeaderboard = () => setIsLeaderboardOpen((v) => !v);

  const sampleProfileData = {
    skillsToTeach: 'JavaScript, React, Python',
    skillsToLearn: 'Machine Learning, UI/UX Design',
    availability: 'Weekdays: 9 AM - 5 PM; Weekends: Anytime',
    bio: 'Experienced developer with a passion for teaching and learning new technologies.',
  };

  // Gamified, professional match message
  const MatchBanner = () => (
    <div className="w-full flex justify-center mb-8 mt-4">
      <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-100 via-blue-50 to-green-100 shadow-md border border-blue-100 text-[#1b64a5] font-semibold mx-auto max-w-lg animate-fadeIn">
        <Sparkles className="w-6 h-6 text-yellow-500" />
        <span>
          AI-matched profiles selected to accelerate your growth and skill exchange
        </span>
      </div>
    </div>
  );

  // Leaderboard Panel component
  const Leaderboard = ({ isOpen, onClose }) => {
    return (
      <>
        {/* Overlay */}
        <div
          className={`fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 transition-opacity duration-300 ${isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'}`}
          onClick={onClose}
        ></div>

        <div
          className={`fixed z-50 left-0 w-full md:w-full h-full md:h-full bg-gradient-to-b from-indigo-50 via-blue-100 to-green-100 shadow-2xl rounded-t-3xl md:rounded-none transform transition-transform duration-500 ease-in-out
            ${isOpen ? 'translate-y-0' : 'translate-y-full'} md:${isOpen ? 'translate-y-0' : '-translate-y-full'}
          `}
          style={{ top: 0, bottom: 0, right: 0 }}
        >
          {/* Header */}
          <div className="flex justify-between items-center p-6 bg-gradient-to-r from-blue-600 to-blue-800 shadow-md rounded-t-3xl md:rounded-none text-white">
            <h3 className="text-2xl font-bold flex items-center space-x-3">
              <Trophy className="w-6 h-6 text-yellow-300" />
              <span>Leaderboard</span>
            </h3>
            <button
              onClick={onClose}
              className="hover:bg-white/25 rounded-full p-2 transition-colors"
              aria-label="Close leaderboard"
            >
              <X className="w-6 h-6" />
            </button>
          </div>

          {/* Content */}
          <div className="overflow-y-auto p-6 max-h-[calc(100%-80px)] space-y-10">
            {/* Top Learners */}
            <section>
              <h4 className="text-xl font-semibold text-[#1b64a5] mb-4 flex items-center gap-2">
                <Coins className="w-5 h-5 text-yellow-500" />
                Top Learners by Coins
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {leaderboardData.learners.map(({ name, coins, intro }, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-center text-center border border-yellow-300">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-400 text-white font-extrabold text-xl mb-3 shadow-md">
                      {name.charAt(0)}
                    </div>
                    <h5 className="font-semibold text-lg text-gray-900">{name}</h5>
                    <p className="text-sm text-gray-600 mb-2">{intro}</p>
                    <span className="inline-block bg-yellow-100 text-yellow-700 font-semibold px-3 py-1 rounded-full text-xs shadow-sm">
                      {coins} Coins
                    </span>
                  </div>
                ))}
              </div>
            </section>

            {/* Top Mentors */}
            <section>
              <h4 className="text-xl font-semibold text-green-700 mb-4 flex items-center gap-2">
                <User className="w-5 h-5 text-green-500" />
                Top Mentors by Coins
              </h4>
              <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                {leaderboardData.mentors.map(({ name, coins, intro }, i) => (
                  <div key={i} className="bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-center text-center border border-green-300">
                    <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-400 text-white font-extrabold text-xl mb-3 shadow-md">
                      {name.charAt(0)}
                    </div>
                    <h5 className="font-semibold text-lg text-gray-900">{name}</h5>
                    <p className="text-sm text-gray-600 mb-2">{intro}</p>
                    <span className="inline-block bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full text-xs shadow-sm">
                      {coins} Coins
                    </span>
                  </div>
                ))}
              </div>
            </section>
          </div>
        </div>
      </>
    );
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 to-blue-50">
      <Header
        onUpdateProfile={handleUpdateProfile}
        onOpenCredits={handleOpenCredits}
        onOpenNotifications={handleOpenNotifications}
      >
        {/* Insert Leaderboard button: Center for desktop, left for mobile*/}
        <button
          onClick={toggleLeaderboard}
          className="hidden lg:inline-block mx-auto px-6 py-3 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-yellow-900 rounded-full font-extrabold shadow-lg hover:from-yellow-500 hover:to-yellow-600 hover:text-yellow-100 transition-transform active:scale-95"
        >
          Leaderboard
        </button>

        {/* Mobile Leaderboard Button */}
        <button
          onClick={toggleLeaderboard}
          className="lg:hidden absolute left-4 top-4 px-4 py-2 bg-gradient-to-r from-yellow-400 via-yellow-300 to-yellow-500 text-yellow-900 rounded-full font-semibold shadow-md hover:from-yellow-500 hover:to-yellow-600 hover:text-yellow-100 transition-transform active:scale-95 z-50"
        >
          Leaderboard
        </button>
      </Header>

      {/* Mobile Tabs - Only visible below lg */}
      <div className="block lg:hidden w-full px-4 pt-4">
        <div className="flex space-x-2 justify-center">
          <button
            onClick={() => setSelectedTab('learners')}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              selectedTab === 'learners'
                ? 'bg-[#1b64a5] text-white'
                : 'bg-white border text-[#1b64a5]'
            }`}
          >
            Learners
          </button>
          <button
            onClick={() => setSelectedTab('mentors')}
            className={`px-4 py-2 rounded-full font-semibold transition ${
              selectedTab === 'mentors'
                ? 'bg-[#1b64a5] text-white'
                : 'bg-white border text-[#1b64a5]'
            }`}
          >
            Mentors
          </button>
        </div>
      </div>

      {/* Centered banner message for both panels, mobile and desktop */}
      <div className="w-full flex justify-center mb-8 mt-4">
        <div className="flex items-center gap-3 px-6 py-3 rounded-full bg-gradient-to-r from-yellow-100 via-blue-50 to-green-100 shadow-md border border-blue-100 text-[#1b64a5] font-semibold mx-auto max-w-lg animate-fadeIn">
          <Sparkles className="w-6 h-6 text-yellow-500" />
          <span>
            AI-matched profiles selected to accelerate your growth and skill exchange
          </span>
        </div>
      </div>

      <div className="flex flex-col lg:flex-row justify-center items-start gap-8 py-8 px-4 w-full">
        {/* Mobile: Only show selected tab panel.
            Desktop: Show both panels side by side.
        */}
        <div
          className={`w-full lg:w-1/2 flex-shrink-0 flex flex-col ${
            selectedTab === 'learners' ? 'block' : 'hidden'
          } lg:block`}
        >
          <div className="h-full bg-white rounded-2xl shadow-lg border border-blue-100 flex flex-col">
            <div className="px-6 py-4 bg-gradient-to-r from-green-100 via-blue-100 to-green-50 rounded-t-2xl border-b">
              <h2 className="text-2xl font-extrabold text-[#1b64a5] text-center drop-shadow-sm">
                Learners
              </h2>
            </div>
            <div className="flex-1 px-2 py-2">
              <LearnersProfile />
            </div>
          </div>
        </div>

        <div
          className={`w-full lg:w-1/2 flex-shrink-0 flex flex-col ${
            selectedTab === 'mentors' ? 'block' : 'hidden'
          } lg:block`}
        >
          <div className="h-full bg-white rounded-2xl shadow-lg border border-green-100 flex flex-col">
            <div className="px-6 py-4 bg-gradient-to-r from-blue-100 via-green-100 to-blue-50 rounded-t-2xl border-b">
              <h2 className="text-2xl font-extrabold text-green-700 text-center drop-shadow-sm">
                Mentors
              </h2>
            </div>
            <div className="flex-1 px-2 py-2">
              <MentorsProfile />
            </div>
          </div>
        </div>
      </div>

      {/* Profile Side Panel */}
      {isPanelOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-opacity-50 backdrop-blur-sm"
            onClick={() => setIsPanelOpen(false)}
          ></div>
          <div
            className={`fixed right-0 top-0 h-full w-full md:w-[60%] bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
              isPanelOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Your Profile</h2>
              <button
                onClick={() => setIsPanelOpen(false)}
                className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto h-[calc(100%-64px)]">
              <ViewProfile
                profileData={sampleProfileData}
                onEdit={() => console.log('Edit clicked')}
              />
            </div>
          </div>
        </div>
      )}

      {/* Credits Modal */}
      {isCreditsOpen && (
        <div className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto">
          <div
            className="absolute inset-0 bg-opacity-50 backdrop-blur-sm"
            onClick={() => setIsCreditsOpen(false)}
          ></div>
          <div className="relative w-full max-w-2xl mx-4 bg-white rounded-lg shadow-xl transform transition-all duration-300 scale-100">
            <div className="flex justify-between items-center p-4 border-b border-gray-200 rounded-t-lg">
              <h2 className="text-xl font-bold text-gray-900">My Credits</h2>
              <button
                onClick={() => setIsCreditsOpen(false)}
                className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-0 overflow-y-auto max-h-[80vh]">
              <MyCredits />
            </div>
          </div>
        </div>
      )}

      {/* Notifications Side Panel */}
      {isNotificationsOpen && (
        <div className="fixed inset-0 z-50 overflow-hidden">
          <div
            className="absolute inset-0 bg-opacity-50 backdrop-blur-sm"
            onClick={() => setIsNotificationsOpen(false)}
          ></div>
          <div
            className={`fixed right-0 top-0 h-full w-full md:w-[60%] bg-white shadow-lg transform transition-transform duration-300 ease-in-out ${
              isNotificationsOpen ? 'translate-x-0' : 'translate-x-full'
            }`}
          >
            <div className="flex justify-between items-center p-4 border-b border-gray-200">
              <h2 className="text-xl font-bold text-gray-900">Notifications</h2>
              <button
                onClick={() => setIsNotificationsOpen(false)}
                className="text-gray-500 hover:text-gray-700 p-1 rounded-full hover:bg-gray-100"
              >
                <X className="w-6 h-6" />
              </button>
            </div>
            <div className="p-4 overflow-y-auto h-[calc(100%-64px)]">
              <Notifications />
            </div>
          </div>
        </div>
      )}

      {/* Leaderboard Panel */}
      <Leaderboard isOpen={isLeaderboardOpen} onClose={() => setIsLeaderboardOpen(false)} />
    </div>
  );
};

// Leaderboard component can also be moved to a separate file if desired
const Leaderboard = ({ isOpen, onClose }) => {
  const leaderboardData = {
    learners: [
      {
        name: 'Alice Johnson',
        coins: 45,
        intro: 'Aspiring web developer eager to learn.',
      },
      {
        name: 'David Kim',
        coins: 40,
        intro: 'Mobile app learner focusing on React Native.',
      },
      {
        name: 'Jack Morales',
        coins: 38,
        intro: 'Project management student studying Agile.',
      },
    ],
    mentors: [
      {
        name: 'Lisa Garcia',
        coins: 90,
        intro: 'Machine learning engineer building AI apps.',
      },
      {
        name: 'David Brown',
        coins: 80,
        intro: 'DevOps engineer focusing on CI/CD pipelines.',
      },
      {
        name: 'Jane Smith',
        coins: 75,
        intro: 'Python expert specializing in data science.',
      },
    ],
  };

  return (
    <>
      {/* Overlay */}
      <div
        className={`fixed inset-0 bg-black bg-opacity-40 backdrop-blur-sm z-50 transition-opacity duration-300 ${
          isOpen ? 'opacity-100 pointer-events-auto' : 'opacity-0 pointer-events-none'
        }`}
        onClick={onClose}
      ></div>

      <div
        className={`fixed z-50 left-0 right-0 bg-gradient-to-b from-indigo-50 via-blue-100 to-green-100 shadow-2xl rounded-t-3xl transform transition-transform duration-500 ease-in-out
          ${isOpen ? 'translate-y-0' : 'translate-y-full'}
          md:rounded-none md:top-0 md:h-full md:w-full md:rounded-none md:translate-y-0 md:scale-y-100 md:origin-top
        `}
        style={{ top: 0, bottom: 0, right: 0 }}
      >
        {/* Header */}
        <div className="flex justify-between items-center p-6 bg-gradient-to-r from-blue-600 to-blue-800 shadow-md rounded-t-3xl md:rounded-none text-white">
          <h3 className="text-2xl font-bold flex items-center space-x-3">
            <Trophy className="w-6 h-6 text-yellow-300" />
            <span>Leaderboard</span>
          </h3>
          <button
            onClick={onClose}
            className="hover:bg-white/25 rounded-full p-2 transition-colors"
            aria-label="Close leaderboard"
          >
            <X className="w-6 h-6" />
          </button>
        </div>

        {/* Content */}
        <div className="overflow-y-auto p-6 max-h-[calc(100%-80px)] space-y-10">
          {/* Top Learners */}
          <section>
            <h4 className="text-xl font-semibold text-[#1b64a5] mb-4 flex items-center gap-2">
              <Coins className="w-5 h-5 text-yellow-500" />
              Top Learners by Coins
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {leaderboardData.learners.map(({ name, coins, intro }, i) => (
                <div
                  key={i}
                  className="bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-center text-center border border-yellow-300"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-yellow-400 text-white font-extrabold text-xl mb-3 shadow-md">
                    {name.charAt(0)}
                  </div>
                  <h5 className="font-semibold text-lg text-gray-900">{name}</h5>
                  <p className="text-sm text-gray-600 mb-2">{intro}</p>
                  <span className="inline-block bg-yellow-100 text-yellow-700 font-semibold px-3 py-1 rounded-full text-xs shadow-sm">
                    {coins} Coins
                  </span>
                </div>
              ))}
            </div>
          </section>

          {/* Top Mentors */}
          <section>
            <h4 className="text-xl font-semibold text-green-700 mb-4 flex items-center gap-2">
              <User className="w-5 h-5 text-green-500" />
              Top Mentors by Coins
            </h4>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {leaderboardData.mentors.map(({ name, coins, intro }, i) => (
                <div
                  key={i}
                  className="bg-white p-4 rounded-xl shadow-lg flex flex-col items-center justify-center text-center border border-green-300"
                >
                  <div className="inline-flex items-center justify-center w-16 h-16 rounded-full bg-green-400 text-white font-extrabold text-xl mb-3 shadow-md">
                    {name.charAt(0)}
                  </div>
                  <h5 className="font-semibold text-lg text-gray-900">{name}</h5>
                  <p className="text-sm text-gray-600 mb-2">{intro}</p>
                  <span className="inline-block bg-green-100 text-green-700 font-semibold px-3 py-1 rounded-full text-xs shadow-sm">
                    {coins} Coins
                  </span>
                </div>
              ))}
            </div>
          </section>
        </div>
      </div>
    </>
  );
};
export default UserPage;













