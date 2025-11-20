// import React, { useState, useEffect } from 'react';
// import { useNavigate, useParams } from 'react-router-dom';
// import { Coins, User, X, Edit, GraduationCap, Users, Bell, Crown, Trophy, Clock } from 'lucide-react';
// import Swal from 'sweetalert2';
// import axios from 'axios';

// const Header = ({ onUpdateProfile, onOpenCredits, onOpenNotifications, onOpenLeaderboard }) => {
//   const navigate = useNavigate();
//   const { userId: currentUserId } = useParams();
//   const userId = currentUserId ? parseInt(currentUserId) : 1;

//   const [isDropdownOpen, setIsDropdownOpen] = useState(false);
//   const [isPanelOpen, setIsPanelOpen] = useState(false);
//   const [notificationCount, setNotificationCount] = useState(0);
//   const [userProfile, setUserProfile] = useState({ full_name: 'User', email: 'user@example.com' });

//   // Fetch user profile + pending notification count
//   useEffect(() => {
//     const fetchData = async () => {
//       try {
//         const [profileRes, mentorRes, learnerRes] = await Promise.all([
//           axios.get(`http://localhost:5000/profile/user/${userId}`).catch(() => ({ data: { success: false } })),
//           axios.get(`http://localhost:5000/profile/mentor/invites/received/${userId}`).catch(() => ({ data: { success: false } })),
//           axios.get(`http://localhost:5000/profile/learner/invites/received/${userId}`).catch(() => ({ data: { success: false } }))
//         ]);

//         // Set user full name & email
//         if (profileRes.data.success && profileRes.data.profile) {
//           setUserProfile({
//             full_name: profileRes.data.profile.user_full_name || 'User',
//             email: profileRes.data.profile.user_email || 'user@example.com'
//           });
//         }

//         // Count only PENDING invites (is_accept = null)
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
//         console.error("Header data fetch failed:", err);
//       }
//     };

//     fetchData();
//   }, [userId]);

//   const toggleDropdown = () => setIsDropdownOpen(prev => !prev);

//   const handleLogout = async () => {
//     setIsDropdownOpen(false);
//     await Swal.fire({
//       title: 'Logged Out!',
//       text: 'You have been successfully logged out.',
//       icon: 'success',
//       timer: 2000,
//       timerProgressBar: true,
//       showConfirmButton: false,
//     });
//     localStorage.removeItem('token');
//     navigate('/');
//   };

//   const handleUpdateProfileClick = () => {
//     setIsDropdownOpen(false);
//     if (onUpdateProfile) onUpdateProfile();
//     else setIsPanelOpen(true);
//   };

//   const handleCreditsClick = () => onOpenCredits?.();
//   const handleMyLearnersClick = () => navigate('/user/mylearners');
//   const handleMyMentorsClick = () => navigate('/user/mymentors');
//   const handleNotificationsClick = () => onOpenNotifications?.();
//   const handleLeaderboardClick = () => onOpenLeaderboard?.();

//   const sampleProfileData = {
//     skillsToTeach: 'JavaScript, React, Python',
//     skillsToLearn: 'Machine Learning, UI/UX Design',
//     availability: 'Weekdays: 9 AM - 5 PM; Weekends: Anytime',
//     bio: 'Experienced developer with a passion for teaching and learning new technologies.',
//   };

//   return (
//     <>
//       <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-100 p-4 flex items-center justify-between sticky top-0 z-40">
//         {/* Mobile Leaderboard */}
//         <div className="lg:hidden flex items-center">
//           <button 
//             onClick={handleLeaderboardClick}
//             className="flex items-center justify-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white rounded-xl hover:from-amber-600 hover:via-orange-600 hover:to-red-600 transition-all duration-300 shadow-xl hover:shadow-2xl active:scale-95 font-semibold text-sm relative overflow-hidden group"
//           >
//             <Crown className="w-4 h-4 group-hover:rotate-12 transition-transform duration-300" />
//             <span>Leaderboard</span>
//             <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/20 to-transparent -skew-x-12 transform -translate-x-full group-hover:translate-x-full transition-transform duration-1000 ease-out"></div>
//           </button>
//         </div>

//         {/* Desktop Buttons */}
//         <div className="hidden lg:flex items-center space-x-4">
//           <button onClick={handleCreditsClick} className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-blue-600 to-blue-700 text-white rounded-xl hover:from-blue-700 hover:to-blue-800 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 font-medium">
//             <Coins className="w-4 h-4" />
//             <span className="hidden sm:inline">My Credits</span>
//           </button>
//           <button onClick={handleMyLearnersClick} className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 font-medium">
//             <GraduationCap className="w-4 h-4" />
//             <span className="hidden sm:inline">My Learners</span>
//           </button>
//           <button onClick={handleMyMentorsClick} className="flex items-center space-x-2 px-4 py-2.5 bg-gradient-to-r from-purple-600 to-purple-700 text-white rounded-xl hover:from-purple-700 hover:to-purple-800 transition-all duration-200 shadow-md hover:shadow-lg active:scale-95 font-medium">
//             <Users className="w-4 h-4" />
//             <span className="hidden sm:inline">My Mentors</span>
//           </button>
//         </div>

//         {/* Desktop Leaderboard */}
//         <div className="hidden lg:block flex-1 text-center ml-[280px]">
//           <button onClick={handleLeaderboardClick} className="flex items-center justify-center space-x-3 px-8 py-3 bg-gradient-to-r from-amber-500 via-orange-500 to-red-500 text-white rounded-2xl hover:from-amber-600 hover:via-orange-600 hover:to-red-600 transition-all duration-300 shadow-2xl hover:shadow-3xl active:scale-95 font-bold text-lg relative overflow-hidden group">
//             <Trophy className="w-5 h-5 group-hover:rotate-12 transition-transform duration-300" />
//             <span>Leaderboard</span>
//             <div className="absolute -inset-1 bg-gradient-to-r from-transparent via-white/30 to-transparent -skew-x-12 -z-10 group-hover:animate-shimmer transition-transform duration-1000 ease-out"></div>
//           </button>
//         </div>

//         {/* Right: Notifications + Profile */}
//         <div className="flex items-center space-x-2">
//           <button 
//             onClick={handleNotificationsClick}
//             className="relative p-2.5 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
//           >
//             <Bell className="w-5 h-5 text-gray-700" />
//             {notificationCount > 0 && (
//               <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold shadow-lg animate-pulse">
//                 {notificationCount}
//               </span>
//             )}
//           </button>

//           <div className="relative">
//             <button
//               onClick={toggleDropdown}
//               className="flex items-center space-x-2 p-2.5 rounded-xl bg-gradient-to-r from-gray-100 to-gray-200 hover:from-gray-200 hover:to-gray-300 transition-all duration-200 shadow-sm hover:shadow-md active:scale-95"
//             >
//               <div className="w-9 h-9 bg-gradient-to-r from-blue-600 to-purple-600 rounded-xl flex items-center justify-center text-white font-bold text-sm shadow-lg">
//                 {userProfile.full_name.charAt(0).toUpperCase()}
//               </div>
//             </button>

//             {isDropdownOpen && (
//               <div className="absolute right-0 mt-2 w-64 bg-white/95 backdrop-blur-md rounded-2xl shadow-xl border border-gray-100 z-50 py-4 px-5">
//                 <div className="mb-4">
//                   <p className="font-bold text-gray-900 text-lg">{userProfile.full_name}</p>
//                   <p className="text-sm text-gray-600">{userProfile.email}</p>
//                 </div>
//                 <div className="border-t border-gray-200 pt-3">
//                   <button onClick={handleUpdateProfileClick} className="flex items-center w-full text-left px-2 py-3 text-sm text-gray-700 hover:bg-blue-50 hover:text-blue-600 transition-all duration-150 rounded-lg">
//                     <Edit className="w-4 h-4 mr-3" />
//                     Update Profile
//                   </button>
//                   <button onClick={handleLogout} className="flex items-center w-full text-left px-2 py-3 text-sm text-gray-700 hover:bg-red-50 hover:text-red-600 transition-all duration-150 rounded-lg">
//                     <X className="w-4 h-4 mr-3" />
//                     Logout
//                   </button>
//                 </div>
//               </div>
//             )}
//           </div>
//         </div>
//       </header>

//       {/* Mobile Bottom Nav */}
//       <div className="lg:hidden fixed bottom-0 left-0 right-0 bg-white/95 backdrop-blur-md border-t border-gray-100 shadow-lg z-30">
//         <div className="flex items-center justify-around py-2 px-4">
//           <button onClick={handleCreditsClick} className="flex flex-col items-center space-y-1 p-2 rounded-xl hover:bg-blue-50 transition-all duration-200 active:scale-95">
//             <Coins className="w-5 h-5 text-blue-600" />
//             <span className="text-xs font-medium text-gray-700">My Credits</span>
//           </button>
//           <button onClick={handleMyLearnersClick} className="flex flex-col items-center space-y-1 p-2 rounded-xl hover:bg-green-50 transition-all duration-200 active:scale-95">
//             <GraduationCap className="w-5 h-5 text-green-600" />
//             <span className="text-xs font-medium text-gray-700">My Learners</span>
//           </button>
//           <button onClick={handleMyMentorsClick} className="flex flex-col items-center space-y-1 p-2 rounded-xl hover:bg-purple-50 transition-all duration-200 active:scale-95">
//             <Users className="w-5 h-5 text-purple-600" />
//             <span className="text-xs font-medium text-gray-700">My Mentors</span>
//           </button>
//         </div>
//       </div>

//       {/* Profile Panel */}
//       {isPanelOpen && (
//         <div className="fixed inset-0 z-50 overflow-hidden">
//           <div className="absolute inset-0 bg-black bg-opacity-50 backdrop-blur-sm" onClick={() => setIsPanelOpen(false)}></div>
//           <div className={`fixed right-0 top-0 h-full w-full md:w-96 bg-white/95 backdrop-blur-md shadow-2xl transform transition-transform duration-300 ease-in-out ${isPanelOpen ? 'translate-x-0' : 'translate-x-full'}`}>
//             <div className="flex justify-between items-center p-6 border-b border-gray-100 bg-gradient-to-r from-gray-50 to-blue-50">
//               <h2 className="text-2xl font-bold text-gray-900">Your Profile</h2>
//               <button onClick={() => setIsPanelOpen(false)} className="text-gray-500 hover:text-gray-700 p-2 rounded-xl hover:bg-gray-100 transition-colors">
//                 <X className="w-6 h-6" />
//               </button>
//             </div>
//             <div className="p-6 overflow-y-auto h-[calc(100%-100px)]">
//               <ViewProfile profileData={sampleProfileData} onEdit={() => console.log('Edit clicked')} />
//             </div>
//           </div>
//         </div>
//       )}
//     </>
//   );
// };

// const ViewProfile = ({ profileData, onEdit }) => {
//   return (
//     <div className="max-w-2xl mx-auto space-y-6">
//       <div className="flex justify-between items-center mb-6 bg-gradient-to-r from-blue-50 to-purple-50 p-4 rounded-xl">
//         <h1 className="text-2xl font-bold text-gray-900">Your Profile</h1>
//         <button className="px-6 py-2.5 border border-blue-300 rounded-xl text-sm font-semibold text-blue-700 bg-white hover:bg-blue-50 hover:border-blue-400 transition-all duration-200 shadow-sm flex items-center space-x-2" onClick={onEdit}>
//           <Edit className="w-4 h-4" />
//           <span>Edit Profile</span>
//         </button>
//       </div>

//       <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
//         <div className="px-6 py-4 bg-gradient-to-r from-green-50 to-blue-50 border-b border-gray-100">
//           <h3 className="text-lg font-semibold text-gray-800 flex items-center">
//             <GraduationCap className="w-4 h-4 mr-2 text-green-600" />
//             Skills You Can Teach
//           </h3>
//         </div>
//         <div className="p-6 bg-gray-50">
//           <p className="text-gray-700 leading-relaxed">{profileData.skillsToTeach || 'Not specified'}</p>
//         </div>
//       </div>

//       <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
//         <div className="px-6 py-4 bg-gradient-to-r from-purple-50 to-pink-50 border-b border-gray-100">
//           <h3 className="text-lg font-semibold text-gray-800 flex items-center">
//             <Users className="w-4 h-4 mr-2 text-purple-600" />
//             Skills You Want to Learn
//           </h3>
//         </div>
//         <div className="p-6 bg-gray-50">
//           <p className="text-gray-700 leading-relaxed">{profileData.skillsToLearn || 'Not specified'}</p>
//         </div>
//       </div>

//       <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
//         <div className="px-6 py-4 bg-gradient-to-r from-blue-50 to-indigo-50 border-b border-gray-100">
//           <h3 className="text-lg font-semibold text-gray-800 flex items-center">
//             <Clock className="w-4 h-4 mr-2 text-blue-600" />
//             Availability
//           </h3>
//         </div>
//         <div className="p-6 bg-gray-50">
//           <p className="text-gray-700 leading-relaxed">{profileData.availability || 'Not specified'}</p>
//         </div>
//       </div>

//       <div className="bg-white rounded-xl border border-gray-200 shadow-sm overflow-hidden">
//         <div className="px-6 py-4 bg-gradient-to-r from-gray-50 to-gray-100 border-b border-gray-100">
//           <h3 className="text-lg font-semibold text-gray-800 flex items-center">
//             <User className="w-4 h-4 mr-2 text-gray-600" />
//             Short Bio / Experience
//           </h3>
//         </div>
//         <div className="p-6 bg-gray-50">
//           <p className="text-gray-700 leading-relaxed">{profileData.bio || 'Not specified'}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Header;













// Header.jsx
import React, { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import { Coins, User, X, Edit, GraduationCap, Users, Bell, Crown, Trophy } from 'lucide-react';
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

  // Critical: Preserve :userId in all navigation
  const handleCreditsClick = () => onOpenCredits?.();
  const handleMyLearnersClick = () => navigate(`/user/${userId}/mylearners`);
  const handleMyMentorsClick = () => navigate(`/user/${userId}/mymentors`);
  const handleNotificationsClick = () => onOpenNotifications?.();
  const handleLeaderboardClick = () => {
    onOpenLeaderboard?.() || navigate(`/user/${userId}/leaderboard`);
  };

  return (
    <>
      <header className="bg-white/80 backdrop-blur-md shadow-lg border-b border-gray-100 p-4 flex items-center justify-between sticky top-0 z-50">
        {/* Mobile Leaderboard */}
        <div className="lg:hidden">
          <button onClick={handleLeaderboardClick} className="flex items-center gap-2 px-4 py-2.5 bg-gradient-to-r from-amber-500 to-red-500 text-white rounded-xl font-bold shadow-lg hover:shadow-xl active:scale-95">
            <Crown className="w-5 h-5" />
            <span>Leaderboard</span>
          </button>
        </div>

        {/* Desktop Nav Buttons */}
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

        {/* Right Side: Notifications + Profile */}
        <div className="flex items-center gap-3">
          <button onClick={handleNotificationsClick} className="relative p-3 rounded-xl bg-gray-100 hover:bg-gray-200 transition">
            <Bell className="w-5 h-5 text-gray-700" />
            {notificationCount > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center font-bold animate-pulse">
                {notificationCount}
              </span>
            )}
          </button>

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