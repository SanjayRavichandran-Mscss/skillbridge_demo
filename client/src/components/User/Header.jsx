// // Header.jsx
// import React, { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { Coins, User, X, Edit, GraduationCap, Users, Bell, Crown, Trophy } from 'lucide-react';
// import Swal from 'sweetalert2';
// import axios from 'axios';

// const Header = ({ onUpdateProfile, onOpenCredits, onOpenNotifications, onOpenLeaderboard }) => {
//   const navigate = useNavigate();
//   const { userId: paramUserId } = useParams();
//   const userId = paramUserId ? parseInt(paramUserId) : 1;

//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [notificationCount, setNotificationCount] = useState(0);
//   const [userProfile, setUserProfile] = useState({ full_name: 'User', email: 'user@example.com' });

//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [profileRes, mentorRes, learnerRes] = await Promise.all([
//           axios.get(`http://localhost:5000/profile/user/${userId}`),
//           axios.get(`http://localhost:5000/profile/mentor/invites/received/${userId}`).catch(() => ({ data: {} })),
//           axios.get(`http://localhost:5000/profile/learner/invites/received/${userId}`).catch(() => ({ data: {} }))
//         ]);

//         if (profileRes.data.success && profileRes.data.profile) {
//           setUserProfile({
//             full_name: profileRes.data.profile.user_full_name || 'User',
//             email: profileRes.data.profile.user_email || 'user@example.com'
//           });
//         }

//         let count = 0;
//         if (mentorRes.data.success) {
//           const pending = (mentorRes.data.receivedInvitesFromLearners || []).filter(i => i.is_accept === null);
//           count += pending.length;
//         }
//         if (learnerRes.data.success) {
//           const pending = (learnerRes.data.receivedInvitesFromMEntors || learnerRes.data.receivedInvites || []).filter(i => i.is_accept === null);
//           count += pending.length;
//         }
//         setNotificationCount(count);
//       } catch (err) {
//         console.error("Header fetch error:", err);
//       }
//     };

//     if (userId) fetchData();
//   }, [userId]);

//   const toggleDropdown = () => setIsDropdownOpen(prev => !prev);

//   const handleLogout = async () => {
//     setIsDropdownOpen(false);
//     await Swal.fire({
//       title: 'Logged Out!',
//       text: 'See you soon!',
//       icon: 'success',
//       timer: 2000,
//       showConfirmButton: false
//     });
//     localStorage.removeItem('token');
//     navigate('/');
//   };

//   const handleUpdateProfileClick = () => {
//     setIsDropdownOpen(false);
//     onUpdateProfile?.();
//   };

//   // Critical: Preserve :userId in all navigation
//   const handleCreditsClick = () => onOpenCredits?.();
//   const handleMyLearnersClick = () => navigate(`/user/${userId}/mylearners`);
//   const handleMyMentorsClick = () => navigate(`/user/${userId}/mymentors`);
//   const handleNotificationsClick = () => onOpenNotifications?.();
//   const handleLeaderboardClick = () => {
//     onOpenLeaderboard?.() || navigate(`/user/${userId}/leaderboard`);
//   };

//   return (
//     <>
//       <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-100 p-4 flex items-center justify-between sticky top-0 z-50">
//         {/* Mobile Leaderboard */}
//         <div className="lg:hidden">
//           <button onClick={handleLeaderboardClick} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-red-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl active:scale-95">
//             <Crown className="w-5 h-5" />
//             <span>Leaderboard</span>
//           </button>
//         </div>

//         {/* Desktop Nav Buttons */}
//         <div className="hidden lg:flex items-center gap-4">
//           <button onClick={handleCreditsClick} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium shadow-md active:scale-95 transition">
//             <Coins className="w-5 h-5" />
//             My Credits
//           </button>
//           <button onClick={handleMyLearnersClick} className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 font-medium shadow-md active:scale-95 transition">
//             <GraduationCap className="w-5 h-5" />
//             My Learners
//           </button>
//           <button onClick={handleMyMentorsClick} className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 text-white rounded-xl hover:bg-purple-700 font-medium shadow-md active:scale-95 transition">
//             <Users className="w-5 h-5" />
//             My Mentors
//           </button>
//         </div>

//         {/* Desktop Leaderboard (Center) */}
//         <div className="hidden lg:block flex-1 text-center">
//           <button onClick={handleLeaderboardClick} className="inline-flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl active:scale-95 transition">
//             <Trophy className="w-6 h-6" />
//             Leaderboard
//           </button>
//         </div>

//         {/* Right Side: Notifications + Profile */}
//         <div className="flex items-center gap-3">
//           <button onClick={handleNotificationsClick} className="relative p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition">
//             <Bell className="w-5 h-5 text-gray-700" />
//             {notificationCount > 0 && (
//               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse">
//                 {notificationCount}
//               </span>
//             )}
//           </button>

//           <div className="relative">
//             <button onClick={toggleDropdown} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 transition">
//               <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
//                 {userProfile.full_name.charAt(0).toUpperCase()}
//               </div>
//             </button>

//             {isDropdownOpen && (
//               <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
//                 <div className="p-5 border-b border-gray-100">
//                   <p className="font-bold text-lg">{userProfile.full_name}</p>
//                   <p className="text-sm text-gray-600">{userProfile.email}</p>
//                 </div>
//                 <div className="p-3">
//                   <button onClick={handleUpdateProfileClick} className="w-full text-left px-4 py-3 hover:bg-blue-50 rounded-lg flex items-center gap-3 text-gray-700 hover:text-blue-600 transition">
//                     <Edit className="w-4 h-4" />
//                     Update Profile
//                   </button>
//                   <button onClick={handleLogout} className="w-full text-left px-4 py-3 hover:bg-red-50 rounded-lg flex items-center gap-3 text-gray-700 hover:text-red-600 transition">
//                     <X className="w-4 h-4" />
//                     Logout
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </header>

//       {/* Mobile Bottom Navigation */}
//       <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-2xl z-50">
//         <div className="flex justify-around py-3">
//           <button onClick={handleCreditsClick} className="flex flex-col items-center gap-1 text-blue-600">
//             <Coins className="w-6 h-6" />
//             <span className="text-xs font-medium">Credits</span>
//           </button>
//           <button onClick={handleMyLearnersClick} className="flex flex-col items-center gap-1 text-green-600">
//             <GraduationCap className="w-6 h-6" />
//             <span className="text-xs font-medium">Learners</span>
//           </button>
//           <button onClick={handleMyMentorsClick} className="flex flex-col items-center gap-1 text-purple-600">
//             <Users className="w-6 h-6" />
//             <span className="text-xs font-medium">Mentors</span>
//           </button>
//         </div>
//       </div>
//     </>
//   );
// };

// export default Header;










// Header.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Coins, User, X, Edit, GraduationCap, Users, Bell, Crown, Trophy, Home } from 'lucide-react';
import Swal from 'sweetalert2';
import axios from 'axios';

const Header = ({ onUpdateProfile, onOpenCredits, onOpenNotifications, onOpenLeaderboard }) => {
  const navigate = useNavigate();
  const { userId: paramUserId } = useParams();
  const userId = paramUserId ? parseInt(paramUserId) : 1;

  const [isDropdownOpen, setIsDropdownOpen] = useState(false);
  const [notificationCount, setNotificationCount] = useState(0);
  const [userProfile, setUserProfile] = useState({ full_name: 'User', email: 'user@example.com' });

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [profileRes, mentorRes, learnerRes] = await Promise.all([
          axios.get(`http://localhost:5000/profile/user/${userId}`),
          axios.get(`http://localhost:5000/profile/mentor/invites/received/${userId}`).catch(() => ({ data: {} })),
          axios.get(`http://localhost:5000/profile/learner/invites/received/${userId}`).catch(() => ({ data: {} }))
        ]);

        if (profileRes.data.success && profileRes.data.profile) {
          setUserProfile({
            full_name: profileRes.data.profile.user_full_name || 'User',
            email: profileRes.data.profile.user_email || 'user@example.com'
          });
        }

        let count = 0;
        if (mentorRes.data.success) {
          const pending = (mentorRes.data.receivedInvitesFromLearners || []).filter(i => i.is_accept === null);
          count += pending.length;
        }
        if (learnerRes.data.success) {
          const pending = (learnerRes.data.receivedInvitesFromMEntors || learnerRes.data.receivedInvites || []).filter(i => i.is_accept === null);
          count += pending.length;
        }
        setNotificationCount(count);
      } catch (err) {
        console.error("Header fetch error:", err);
      }
    };

    if (userId) fetchData();
  }, [userId]);

  const toggleDropdown = () => setIsDropdownOpen(prev => !prev);

  const handleLogout = async () => {
    setIsDropdownOpen(false);
    await Swal.fire({
      title: 'Logged Out!',
      text: 'See you soon!',
      icon: 'success',
      timer: 2000,
      showConfirmButton: false
    });
    localStorage.removeItem('token');
    navigate('/');
  };

  const handleUpdateProfileClick = () => {
    setIsDropdownOpen(false);
    onUpdateProfile?.();
  };

  const handleCreditsClick = () => onOpenCredits?.();
  const handleMyLearnersClick = () => navigate(`/user/${userId}/mylearners`);
  const handleMyMentorsClick = () => navigate(`/user/${userId}/mymentors`);
  const handleNotificationsClick = () => onOpenNotifications?.();
  const handleLeaderboardClick = () => {
    onOpenLeaderboard?.() || navigate(`/user/${userId}/leaderboard`);
  };

  // Navigate to user's home/dashboard
  const handleHomeClick = () => {
    navigate(`/user/${userId}`);
  };

  return (
    <>
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-100 p-4 flex items-center justify-between sticky top-0 z-50">
        {/* Mobile Leaderboard (Left) */}
        <div className="lg:hidden">
          <button onClick={handleLeaderboardClick} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-red-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl active:scale-95">
            <Crown className="w-5 h-5" />
            <span>Leaderboard</span>
          </button>
        </div>

        {/* Desktop Nav Buttons (Left) */}
        <div className="hidden lg:flex items-center gap-4">
          <button onClick={handleCreditsClick} className="flex items-center gap-2 px-5 py-2.5 bg-blue-600 text-white rounded-xl hover:bg-blue-700 font-medium shadow-md active:scale-95 transition">
            <Coins className="w-5 h-5" />
            My Credits
          </button>
          <button onClick={handleMyLearnersClick} className="flex items-center gap-2 px-5 py-2.5 bg-green-600 text-white rounded-xl hover:bg-green-700 font-medium shadow-md active:scale-95 transition">
            <GraduationCap className="w-5 h-5" />
            My Learners
          </button>
          <button onClick={handleMyMentorsClick} className="flex items-center gap-2 px-5 py-2.5 bg-purple-600 text-white rounded-xl hover:bg-purple-700 font-medium shadow-md active:scale-95 transition">
            <Users className="w-5 h-5" />
            My Mentors
          </button>
        </div>

        {/* Desktop Leaderboard (Center) */}
        <div className="hidden lg:block flex-1 text-center">
          <button onClick={handleLeaderboardClick} className="inline-flex items-center gap-3 px-8 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white rounded-2xl font-bold text-lg shadow-2xl hover:shadow-3xl active:scale-95 transition">
            <Trophy className="w-6 h-6" />
            Leaderboard
          </button>
        </div>

        {/* Right Side: Home → Notifications → Profile */}
        <div className="flex items-center gap-3">
          {/* Home Icon - Now right before Notification */}
          <button
            onClick={handleHomeClick}
            className="p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition shadow-md active:scale-95"
            title="Home"
          >
            <Home className="w-5 h-5 text-gray-700" />
          </button>

          {/* Notifications */}
          <button onClick={handleNotificationsClick} className="relative p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition">
            <Bell className="w-5 h-5 text-gray-700" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse">
                {notificationCount}
              </span>
            )}
          </button>

          {/* Profile Dropdown */}
          <div className="relative">
            <button onClick={toggleDropdown} className="flex items-center gap-3 p-2 rounded-xl hover:bg-gray-100 transition">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-lg shadow-lg">
                {userProfile.full_name.charAt(0).toUpperCase()}
              </div>
            </button>

            {isDropdownOpen && (
              <div className="absolute right-0 mt-2 w-64 bg-white rounded-2xl shadow-2xl border border-gray-200 z-50 overflow-hidden">
                <div className="p-5 border-b border-gray-100">
                  <p className="font-bold text-lg">{userProfile.full_name}</p>
                  <p className="text-sm text-gray-600">{userProfile.email}</p>
                </div>
                <div className="p-3">
                  <button onClick={handleUpdateProfileClick} className="w-full text-left px-4 py-3 hover:bg-blue-50 rounded-lg flex items-center gap-3 text-gray-700 hover:text-blue-600 transition">
                    <Edit className="w-4 h-4" />
                    Update Profile
                  </button>
                  <button onClick={handleLogout} className="w-full text-left px-4 py-3 hover:bg-red-50 rounded-lg flex items-center gap-3 text-gray-700 hover:text-red-600 transition">
                    <X className="w-4 h-4" />
                    Logout
                  </button>
                </div>
              </div>
            )}
          </div>
        </div>
      </header>

      {/* Mobile Bottom Navigation */}
      <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-2xl z-50">
        <div className="flex justify-around py-3">
          <button onClick={handleCreditsClick} className="flex flex-col items-center gap-1 text-blue-600">
            <Coins className="w-6 h-6" />
            <span className="text-xs font-medium">Credits</span>
          </button>
          <button onClick={handleMyLearnersClick} className="flex flex-col items-center gap-1 text-green-600">
            <GraduationCap className="w-6 h-6" />
            <span className="text-xs font-medium">Learners</span>
          </button>
          <button onClick={handleMyMentorsClick} className="flex flex-col items-center gap-1 text-purple-600">
            <Users className="w-6 h-6" />
            <span className="text-xs font-medium">Mentors</span>
          </button>
        </div>
      </div>
    </>
  );
};

export default Header;