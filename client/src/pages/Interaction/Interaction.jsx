// import React, { useState } from 'react';
// import { MessageCircle, BookHeadphones, Video, Star } from 'lucide-react';
// import Chat from '../../components/User/Chat';
// import BookSession from '../../components/User/BookSession';
// import VideoCallMeet from '../../components/User/VideoCallMeet';
// import Feedback from '../../components/User/Feedback';

// const Interaction = () => {
//   const [activeTab, setActiveTab] = useState('chat');

//   const tabs = [
//     { id: 'chat', label: 'Chat', Icon: MessageCircle },
//     { id: 'book', label: 'Book Session', Icon: BookHeadphones },
//     { id: 'video', label: 'Video Call', Icon: Video },
//     { id: 'feedback', label: 'Feedback', Icon: Star },
//   ];

//   const renderComponent = () => {
//     switch (activeTab) {
//       case 'chat':
//         return <Chat />;
//       case 'book':
//         return <BookSession />;
//       case 'video':
//         return <VideoCallMeet />;
//       case 'feedback':
//         return <Feedback />;
//       default:
//         return <Chat />;
//     }
//   };

//   return (
//     <div className="flex flex-col h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
//       {/* Tab Bar */}
//       <div className="bg-white shadow-lg border-b border-gray-200 sticky top-0 z-10">
//         <div className="max-w-full sm:max-w-6xl mx-auto px-2 sm:px-4">
//           <div className="flex space-x-1 py-2 sm:py-4">
//             {tabs.map((tab) => (
//               <button
//                 key={tab.id}
//                 onClick={() => setActiveTab(tab.id)}
//                 className={`flex-1 py-2 sm:py-3 px-2 sm:px-4 rounded-lg font-semibold text-xs sm:text-sm transition-all duration-200 flex items-center justify-center space-x-1 sm:space-x-2 ${
//                   activeTab === tab.id
//                     ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg transform scale-105'
//                     : 'text-gray-600 hover:text-indigo-600 hover:bg-indigo-50'
//                 }`}
//               >
//                 <tab.Icon className={`h-4 w-4 sm:h-5 sm:w-5 flex-shrink-0 ${activeTab === tab.id ? 'text-white' : 'text-current'}`} />
//                 <span className="hidden sm:inline">{tab.label}</span>
//               </button>
//             ))}
//           </div>
//         </div>
//       </div>

//       {/* Content Area */}
//       <div className="flex-1 overflow-hidden w-full">
//         <div className="h-full w-full">
//           {renderComponent()}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default Interaction;





// pages/Interaction/Interaction.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { MessageCircle, BookOpen, Video, Star, ArrowLeft } from 'lucide-react';
import Chat from '../../components/User/Chat';
import BookSession from '../../components/User/BookSession';
import VideoCallMeet from '../../components/User/VideoCallMeet';
import Feedback from '../../components/User/Feedback';
import axios from 'axios';

const Interaction = () => {
  const { userId, learnerId } = useParams();
  const navigate = useNavigate();
  const currentUserId = parseInt(userId);
  const partnerId = parseInt(learnerId);

  const [partnerName, setPartnerName] = useState('');
  const [isMentor, setIsMentor] = useState(false);
  const [loading, setLoading] = useState(true);

  const [activeTab, setActiveTab] = useState('chat');

  const tabs = [
    { id: 'chat', label: 'Chat', Icon: MessageCircle },
    { id: 'book', label: 'Book Session', Icon: BookOpen },
    { id: 'video', label: 'Video Call', Icon: Video },
    { id: 'feedback', label: 'Feedback', Icon: Star },
  ];

  useEffect(() => {
    const load = async () => {
      try {
        const partnerRes = await axios.get(`http://localhost:5000/profile/user/${partnerId}`);
        if (partnerRes.data.success) {
          setPartnerName(partnerRes.data.profile.user_full_name || 'User');
        }

        // Determine if current user is the mentor
        const learnersRes = await axios.get(`http://localhost:5000/profile/my-learners/${currentUserId}`).catch(() => ({ data: {} }));
        const isMyLearner = learnersRes.data.learners?.some(l => l.learner_id === partnerId);
        setIsMentor(isMyLearner);
      } catch (err) {
        console.error(err);
        setPartnerName('User');
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [currentUserId, partnerId]);

  const renderTab = () => {
    const props = { currentUserId, partnerId, isMentor };
    switch (activeTab) {
      case 'chat': return <Chat {...props} />;
      case 'book': return <BookSession {...props} />;
      case 'video': return <VideoCallMeet {...props} />;
      case 'feedback': return <Feedback {...props} />;
      default: return <Chat {...props} />;
    }
  };

  if (loading) {
    return (
      <div className="h-screen flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div>
          <p className="mt-4 text-xl text-gray-700">Loading interaction...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-screen bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Header */}
      <div className="bg-white shadow-xl border-b border-gray-200">
        <div className="max-w-6xl mx-auto px-6 py-5">
          <div className="flex items-center justify-between mb-4">
            <button onClick={() => navigate(-1)} className="text-indigo-600 hover:text-indigo-800">
              <ArrowLeft className="w-6 h-6" />
            </button>

            <div className="text-center">
              <h2 className="text-2xl font-bold text-gray-900">
                {isMentor ? 'Your Learner' : 'Your Mentor'}
              </h2>
              <p className="text-xl font-bold text-indigo-700 mt-1">{partnerName}</p>
            </div>

            <div className="w-10" />
          </div>

          <div className="flex justify-center gap-4">
            {tabs.map(tab => (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-3 px-8 py-3 rounded-xl font-semibold transition-all ${
                  activeTab === tab.id
                    ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-xl scale-105'
                    : 'bg-gray-100 text-gray-700 hover:bg-gray-200'
                }`}
              >
                <tab.Icon className="w-5 h-5" />
                {tab.label}
              </button>
            ))}
          </div>
        </div>
      </div>

      {/* Content */}
      <div className="flex-1 overflow-hidden">
        {renderTab()}
      </div>
    </div>
  );
};

export default Interaction;