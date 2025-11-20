// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { ArrowLeft, User, Clock, Star, MessageCircle,GraduationCap } from 'lucide-react';
// import Header from '../../components/User/Header';
// import axios from 'axios';

// const MyLearners = () => {
//   const { userId } = useParams(); // From route /user/mylearners/:userId or fallback
//   const navigate = useNavigate();
//   const currentUserId = userId ? parseInt(userId) : 1;

//   const [learners, setLearners] = useState([]);
//   const [mentorInfo, setMentorInfo] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     const fetchMyLearners = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(`http://localhost:5000/profile/my-learners/${currentUserId}`);
        
//         if (response.data.success) {
//           setLearners(response.data.learners || []);
//           setMentorInfo(response.data.mentor);
//         } else {
//           setError(response.data.message || 'No learners found');
//         }
//       } catch (err) {
//         console.error("Error fetching my learners:", err);
//         setError('Failed to load learners. Please try again.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMyLearners();
//   }, [currentUserId]);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gray-50 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading your learners...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
//       <Header />
//       <div className="pt-20 pb-10 px-4 max-w-7xl mx-auto">
//         {/* Back Button */}
//         <button 
//           onClick={() => navigate(-1)}
//           className="flex items-center mb-6 text-blue-600 hover:text-blue-800 font-medium transition-colors"
//         >
//           <ArrowLeft className="w-5 h-5 mr-2" />
//           Back to Dashboard
//         </button>

//         {/* Header */}
//         <div className="text-center mb-10">
//           <h1 className="text-4xl font-bold text-gray-900 mb-3">My Learners</h1>
//           <p className="text-lg text-gray-600">
//             {learners.length > 0 
//               ? `You're mentoring ${learners.length} amazing ${learners.length === 1 ? 'student' : 'students'}!`
//               : "You haven't accepted any learners yet."}
//           </p>
//         </div>

//         {error && (
//           <div className="text-center text-red-600 bg-red-50 py-4 rounded-xl mb-8">
//             {error}
//           </div>
//         )}

//         {/* Mentor Info Card */}
//         {mentorInfo && (
//           <div className="bg-white/80 backdrop-blur-sm rounded-2xl shadow-lg p-6 mb-10 border border-blue-100">
//             <div className="flex items-center justify-between flex-wrap gap-4">
//               <div>
//                 <h3 className="text-xl font-bold text-gray-900">Your Mentoring Rate</h3>
//                 <p className="text-3xl font-extrabold text-blue-600 mt-2">
//                   {mentorInfo.required_credits === 0 ? (
//                     <span className="text-green-600">Free Mentoring</span>
//                   ) : (
//                     `${mentorInfo.required_credits} coins/session`
//                   )}
//                 </p>
//               </div>
//               <div className="text-right">
//                 <p className="text-sm text-gray-600">You want to learn:</p>
//                 <div className="flex flex-wrap gap-2 mt-2 justify-end">
//                   {mentorInfo.learn_skills?.map(skill => (
//                     <span key={skill.id} className="px-3 py-1 bg-purple-100 text-purple-800 text-xs font-medium rounded-full">
//                       {skill.skill_name}
//                     </span>
//                   ))}
//                 </div>
//               </div>
//             </div>
//           </div>
//         )}

//         {/* Learners Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {learners.length === 0 ? (
//             <div className="col-span-full text-center py-16">
//               <GraduationCap className="w-20 h-20 text-gray-300 mx-auto mb-4" />
//               <p className="text-xl text-gray-500">No learners yet. Share your knowledge!</p>
//             </div>
//           ) : (
//             learners.map((learner) => (
//               <div 
//                 key={learner.learner_id} 
//                 className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
//               >
//                 {/* Avatar */}
//                 <div className="bg-gradient-to-br from-green-400 to-blue-500 p-6 text-center">
//                   <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center mx-auto text-3xl font-bold text-white shadow-xl">
//                     {learner.full_name.charAt(0).toUpperCase()}
//                   </div>
//                 </div>

//                 {/* Content */}
//                 <div className="p-5">
//                   <h3 className="text-xl font-bold text-gray-900 truncate">{learner.full_name}</h3>
//                   <p className="text-sm text-gray-600 mt-1">{learner.email}</p>

//                   {learner.notes && (
//                     <p className="text-sm text-gray-700 mt-3 italic line-clamp-2">
//                       "{learner.notes}"
//                     </p>
//                   )}

//                   <div className="mt-4 flex items-center justify-between">
//                     <div className="flex items-center text-green-600 font-semibold">
//                       <Star className="w-5 h-5 mr-1" />
//                       <span>{learner.consumed_credits} coins paid</span>
//                     </div>
//                   </div>

//                   <div className="mt-4 flex items-center text-xs text-gray-500">
//                     <Clock className="w-4 h-4 mr-1" />
//                     Booked on {new Date(learner.booked_at).toLocaleDateString()}
//                   </div>

//                   <button className="mt-5 w-full bg-gradient-to-r from-blue-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-blue-700 hover:to-indigo-700 transition-all shadow-md flex items-center justify-center gap-2">
//                     <MessageCircle className="w-5 h-5" />
//                     Start Interact
//                   </button>
//                 </div>
//               </div>
//             ))
//           )}
//         </div>
//       </div>
//     </div>
//   );
// };

// export default MyLearners;













// MyLearners.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, GraduationCap, Clock, Star, MessageCircle } from 'lucide-react';
import Header from '../../components/User/Header';
import axios from 'axios';

const MyLearners = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const currentUserId = userId ? parseInt(userId) : 1;

  const [learners, setLearners] = useState([]);
  const [mentorInfo, setMentorInfo] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMyLearners = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/profile/my-learners/${currentUserId}`);
        if (response.data.success) {
          setLearners(response.data.learners || []);
          setMentorInfo(response.data.mentor);
        } else {
          setError(response.data.message || 'No learners found');
        }
      } catch (err) {
        console.error("Error:", err);
        setError('Failed to load learners.');
      } finally {
        setLoading(false);
      }
    };
    fetchMyLearners();
  }, [currentUserId]);

  const handleStartInteract = (learnerId) => {
    navigate(`/user/${currentUserId}/interaction/${learnerId}`);
  };

  // ... loading UI same as before ...

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100">
      <Header />
      <div className="pt-20 pb-10 px-4 max-w-7xl mx-auto">
        <button onClick={() => navigate(-1)} className="flex items-center mb-6 text-blue-600 hover:text-blue-800 font-medium">
          <ArrowLeft className="w-5 h-5 mr-2" /> Back to Dashboard
        </button>

        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">My Learners</h1>
          <p className="text-lg text-gray-600">
            {learners.length > 0 
              ? `Mentoring ${learners.length} brilliant ${learners.length === 1 ? 'student' : 'students'}`
              : "No learners yet — your knowledge awaits!"
            }
          </p>
        </div>

        {/* Mentor Info Card */}
        {mentorInfo && (
          <div className="bg-white/90 backdrop-blur rounded-2xl shadow-xl p-6 mb-10 border border-blue-200">
            <div className="flex flex-col md:flex-row justify-between items-center gap-6">
              <div>
                <h3 className="text-2xl font-bold">Your Session Rate</h3>
                <p className="text-4xl font-extrabold text-indigo-600 mt-2">
                  {mentorInfo.required_credits === 0 ? 'Free' : `${mentorInfo.required_credits} coins`}
                </p>
              </div>
              <div className="text-right">
                <p className="text-sm text-gray-600">You want to learn:</p>
                <div className="flex flex-wrap gap-2 justify-end mt-2">
                  {mentorInfo.learn_skills?.map(skill => (
                    <span key={skill.id} className="px-3 py-1 bg-purple-100 text-purple-800 rounded-full text-sm">
                      {skill.skill_name}
                    </span>
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {learners.length === 0 ? (
            <div className="col-span-full text-center py-20">
              <GraduationCap className="w-24 h-24 text-gray-300 mx-auto mb-4" />
              <p className="text-2xl text-gray-500">No learners yet. Keep sharing your expertise!</p>
            </div>
          ) : (
            learners.map((learner) => (
              <div key={learner.learner_id} className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden">
                <div className="bg-gradient-to-br from-emerald-400 to-blue-600 p-8 text-center">
                  <div className="w-24 h-24 rounded-full bg-white/30 backdrop-blur flex items-center justify-center mx-auto text-4xl font-bold text-white shadow-2xl">
                    {learner.full_name.charAt(0).toUpperCase()}
                  </div>
                </div>

                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">{learner.full_name}</h3>
                  <p className="text-sm text-gray-600">{learner.email}</p>

                  {learner.notes && (
                    <p className="text-sm italic text-gray-700 mt-3 line-clamp-2 bg-gray-50 p-3 rounded-lg">
                      "{learner.notes}"
                    </p>
                  )}

                  <div className="mt-5 flex items-center justify-between text-sm">
                    <div className="flex items-center text-emerald-600 font-bold">
                      <Star className="w-5 h-5 mr-1" />
                      {learner.consumed_credits} coins earned
                    </div>
                    <div className="text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {new Date(learner.booked_at).toLocaleDateString()}
                    </div>
                  </div>

                  <button
                    onClick={() => handleStartInteract(learner.learner_id)}
                    className="mt-6 w-full bg-gradient-to-r from-indigo-600 to-purple-600 text-white py-3.5 rounded-xl font-bold hover:from-indigo-700 hover:to-purple-700 transition-all shadow-lg flex items-center justify-center gap-3 transform hover:scale-105"
                  >
                    <MessageCircle className="w-6 h-6" />
                    Start Interaction
                  </button>
                </div>
              </div>
            ))
          )}
        </div>
      </div>
    </div>
  );
};

export default MyLearners;