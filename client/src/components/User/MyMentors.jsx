// // MyMentors.jsx
// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { ArrowLeft, User, Clock, Star, MessageCircle, BookOpen } from 'lucide-react';
// import Header from '../../components/User/Header';
// import axios from 'axios';

// const MyMentors = () => {
//   const { userId } = useParams();
//   const navigate = useNavigate();
//   const currentUserId = userId ? parseInt(userId) : 1;

//   const [mentors, setMentors] = useState([]);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');

//   useEffect(() => {
//     const fetchMyMentors = async () => {
//       try {
//         setLoading(true);
//         const response = await axios.get(`http://localhost:5000/profile/my-mentors/${currentUserId}`);

//         if (response.data.success) {
//           setMentors(response.data.mentors || []);
//         } else {
//           setError(response.data.message || 'No mentors found');
//         }
//       } catch (err) {
//         console.error("Error fetching my mentors:", err);
//         setError('Failed to load mentors. Please try again.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     fetchMyMentors();
//   }, [currentUserId]);

//   if (loading) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center">
//         <div className="text-center">
//           <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
//           <p className="mt-4 text-gray-600">Loading your mentors...</p>
//         </div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
//       <Header />
//       <div className="pt-20 pb-10 px-4 max-w-7xl mx-auto">
//         {/* Back Button */}
//         <button 
//           onClick={() => navigate(-1)}
//           className="flex items-center mb-6 text-purple-600 hover:text-purple-800 font-medium transition-colors"
//         >
//           <ArrowLeft className="w-5 h-5 mr-2" />
//           Back to Dashboard
//         </button>

//         {/* Header */}
//         <div className="text-center mb-10">
//           <h1 className="text-4xl font-bold text-gray-900 mb-3">My Mentors</h1>
//           <p className="text-lg text-gray-600">
//             {mentors.length > 0 
//               ? `You're learning from ${mentors.length} incredible ${mentors.length === 1 ? 'mentor' : 'mentors'}!`
//               : "You haven't booked any mentors yet."}
//           </p>
//         </div>

//         {error && (
//           <div className="text-center text-red-600 bg-red-50 py-4 rounded-xl mb-8 max-w-2xl mx-auto">
//             {error}
//           </div>
//         )}

//         {/* Mentors Grid */}
//         <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
//           {mentors.length === 0 ? (
//             <div className="col-span-full text-center py-16">
//               <BookOpen className="w-20 h-20 text-gray-300 mx-auto mb-4" />
//               <p className="text-xl text-gray-500">No mentors yet. Start learning today!</p>
//             </div>
//           ) : (
//             mentors.map((mentor) => (
//               <div 
//                 key={mentor.mentor_id} 
//                 className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition-all duration-300 transform hover:-translate-y-2 border border-gray-100"
//               >
//                 {/* Avatar */}
//                 <div className="bg-gradient-to-br from-purple-400 to-indigo-600 p-6 text-center">
//                   <div className="w-20 h-20 rounded-full bg-white/30 backdrop-blur-sm flex items-center justify-center mx-auto text-3xl font-bold text-white shadow-xl">
//                     {mentor.full_name.charAt(0).toUpperCase()}
//                   </div>
//                 </div>

//                 {/* Content */}
//                 <div className="p-5">
//                   <h3 className="text-xl font-bold text-gray-900 truncate">{mentor.full_name}</h3>
//                   <p className="text-sm text-gray-600 mt-1">{mentor.email}</p>

//                   {mentor.notes && (
//                     <p className="text-sm text-gray-700 mt-3 italic line-clamp-2">
//                       "{mentor.notes}"
//                     </p>
//                   )}

//                   {/* Mentor Profile Info */}
//                   {mentor.mentor_profile && (
//                     <div className="mt-4 space-y-3">
//                       <div className="flex items-center justify-between text-sm">
//                         <span className="text-gray-600">Session Cost:</span>
//                         <span className="font-bold text-purple-600">
//                           {mentor.mentor_profile.required_credits === 0 ? 'Free' : `${mentor.mentor_profile.required_credits} coins`}
//                         </span>
//                       </div>

//                       {mentor.mentor_profile.teach_skills?.length > 0 && (
//                         <div>
//                           <p className="text-xs text-gray-600 mb-1">Teaches:</p>
//                           <div className="flex flex-wrap gap-1">
//                             {mentor.mentor_profile.teach_skills.slice(0, 3).map(skill => (
//                               <span key={skill.id} className="px-2 py-1 bg-indigo-100 text-indigo-800 text-xs rounded-full">
//                                 {skill.skill_name}
//                               </span>
//                             ))}
//                             {mentor.mentor_profile.teach_skills.length > 3 && (
//                               <span className="text-xs text-gray-500">+{mentor.mentor_profile.teach_skills.length - 3} more</span>
//                             )}
//                           </div>
//                         </div>
//                       )}
//                     </div>
//                   )}

//                   <div className="mt-4 flex items-center justify-between text-sm">
//                     <div className="flex items-center text-green-600 font-semibold">
//                       <Star className="w-4 h-4 mr-1" />
//                       <span>{mentor.consumed_credits} coins spent</span>
//                     </div>
//                   </div>

//                   <div className="mt-3 text-xs text-gray-500 flex items-center">
//                     <Clock className="w-4 h-4 mr-1" />
//                     Booked on {new Date(mentor.booked_at).toLocaleDateString()}
//                   </div>

//                   <button className="mt-5 w-full bg-gradient-to-r from-purple-600 to-indigo-600 text-white py-3 rounded-xl font-semibold hover:from-purple-700 hover:to-indigo-700 transition-all shadow-md flex items-center justify-center gap-2">
//                     <MessageCircle className="w-5 h-5" />
//                     Start Interaction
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

// export default MyMentors;

















// MyMentors.jsx
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { ArrowLeft, BookOpen, Clock, Star, MessageCircle } from 'lucide-react';
import Header from '../../components/User/Header';
import axios from 'axios';

const MyMentors = () => {
  const { userId } = useParams();
  const navigate = useNavigate();
  const currentUserId = userId ? parseInt(userId) : 1;

  const [mentors, setMentors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');

  useEffect(() => {
    const fetchMyMentors = async () => {
      try {
        setLoading(true);
        const response = await axios.get(`http://localhost:5000/profile/my-mentors/${currentUserId}`);

        if (response.data.success) {
          setMentors(response.data.mentors || []);
        } else {
          setError(response.data.message || 'No mentors found');
        }
      } catch (err) {
        console.error("Error fetching my mentors:", err);
        setError('Failed to load mentors. Please try again.');
      } finally {
        setLoading(false);
      }
    };

    fetchMyMentors();
  }, [currentUserId]);

  // Navigate to Interaction page with this mentor
  const handleStartInteraction = (mentorId) => {
    navigate(`/user/${currentUserId}/interaction/${mentorId}`);
  };

  if (loading) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-purple-600 mx-auto"></div>
          <p className="mt-4 text-gray-600">Loading your mentors...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-purple-50 to-indigo-100">
      <Header />
      <div className="pt-20 pb-10 px-4 max-w-7xl mx-auto">
        {/* Back Button */}
        <button 
          onClick={() => navigate(-1)}
          className="flex items-center mb-6 text-purple-600 hover:text-purple-800 font-medium transition-colors"
        >
          <ArrowLeft className="w-5 h-5 mr-2" />
          Back to Dashboard
        </button>

        {/* Header */}
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold text-gray-900 mb-3">My Mentors</h1>
          <p className="text-lg text-gray-600">
            {mentors.length > 0 
              ? `You're learning from ${mentors.length} incredible ${mentors.length === 1 ? 'mentor' : 'mentors'}!`
              : "You haven't booked any mentors yet."}
          </p>
        </div>

        {error && (
          <div className="text-center text-red-600 bg-red-50 py-4 rounded-xl mb-8 max-w-2xl mx-auto">
            {error}
          </div>
        )}

        {/* Mentors Grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-8">
          {mentors.length === 0 ? (
            <div className="col-span-full text-center py-20">
              <BookOpen className="w-24 h-24 text-gray-300 mx-auto mb-4" />
              <p className="text-2xl text-gray-500">No mentors yet. Start your learning journey!</p>
            </div>
          ) : (
            mentors.map((mentor) => (
              <div 
                key={mentor.mentor_id} 
                className="bg-white rounded-2xl shadow-lg hover:shadow-2xl transition-all duration-300 border border-gray-100 overflow-hidden transform hover:-translate-y-2"
              >
                {/* Avatar */}
                <div className="bg-gradient-to-br from-purple-500 to-pink-600 p-8 text-center">
                  <div className="w-24 h-24 rounded-full bg-white/30 backdrop-blur flex items-center justify-center mx-auto text-4xl font-bold text-white shadow-2xl">
                    {mentor.full_name.charAt(0).toUpperCase()}
                  </div>
                </div>

                {/* Content */}
                <div className="p-6">
                  <h3 className="text-xl font-bold text-gray-900">{mentor.full_name}</h3>
                  <p className="text-sm text-gray-600">{mentor.email}</p>

                  {mentor.notes && (
                    <p className="text-sm italic text-gray-700 mt-3 line-clamp-2 bg-gray-50 p-3 rounded-lg">
                      "{mentor.notes}"
                    </p>
                  )}

                  {/* Mentor Profile Info */}
                  {mentor.mentor_profile && (
                    <div className="mt-5 space-y-3">
                      <div className="flex items-center justify-between text-sm">
                        <span className="text-gray-600">Session Cost:</span>
                        <span className="font-bold text-purple-600">
                          {mentor.mentor_profile.required_credits === 0 ? 'Free' : `${mentor.mentor_profile.required_credits} coins`}
                        </span>
                      </div>

                      {mentor.mentor_profile.teach_skills?.length > 0 && (
                        <div>
                          <p className="text-xs text-gray-600 mb-2">Teaches:</p>
                          <div className="flex flex-wrap gap-2">
                            {mentor.mentor_profile.teach_skills.slice(0, 4).map(skill => (
                              <span key={skill.id} className="px-3 py-1 bg-purple-100 text-purple-800 text-xs rounded-full font-medium">
                                {skill.skill_name}
                              </span>
                            ))}
                            {mentor.mentor_profile.teach_skills.length > 4 && (
                              <span className="text-xs text-gray-500">+{mentor.mentor_profile.teach_skills.length - 4}</span>
                            )}
                          </div>
                        </div>
                      )}
                    </div>
                  )}

                  <div className="mt-6 flex items-center justify-between text-sm">
                    <div className="flex items-center text-emerald-600 font-bold">
                      <Star className="w-5 h-5 mr-1" />
                      {mentor.consumed_credits} coins spent
                    </div>
                    <div className="text-gray-500 flex items-center">
                      <Clock className="w-4 h-4 mr-1" />
                      {new Date(mentor.booked_at).toLocaleDateString()}
                    </div>
                  </div>

                  {/* Start Interaction Button */}
                  <button
                    onClick={() => handleStartInteraction(mentor.mentor_id)}
                    className="mt-6 w-full bg-gradient-to-r from-purple-600 to-pink-600 text-white py-3.5 rounded-xl font-bold hover:from-purple-700 hover:to-pink-700 transition-all shadow-lg flex items-center justify-center gap-3 transform hover:scale-105"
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

export default MyMentors;