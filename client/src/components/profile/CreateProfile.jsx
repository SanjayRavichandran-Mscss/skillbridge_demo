// import React, { useState, useEffect } from 'react';
// import { useParams, useNavigate } from 'react-router-dom';
// import { User, Clock, BookOpen, Star, ArrowRight, AlertCircle, X, Plus } from 'lucide-react';

// const CreateProfile = () => {
//   const { userId } = useParams(); // Get userId from URL params
//   const navigate = useNavigate();

//   const [skills, setSkills] = useState([]); // Fetched from DB
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [message, setMessage] = useState('');

//   const [formData, setFormData] = useState({
//     teach_skills: [], // Array of skill IDs
//     learn_skills: [], // Array of skill IDs
//     availability: '',
//     about_me: '', // Maps to bio
//   });

//   const [searchTeach, setSearchTeach] = useState('');
//   const [searchLearn, setSearchLearn] = useState('');

//   // Fetch skills on mount
//   useEffect(() => {
//     const fetchSkills = async () => {
//       try {
//         setLoading(true);
//         const response = await fetch("http://localhost:5000/profile/skills");
//         const result = await response.json();

//         if (response.ok) {
//           setSkills(result.skills);
//         } else {
//           setError(result.message || 'Failed to fetch skills');
//         }
//       } catch (err) {
//         console.error("Frontend API Error in fetchSkills:", err);
//         setError('Server error. Try again.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (userId) {
//       fetchSkills();
//     } else {
//       setError('User ID not found');
//       setLoading(false);
//     }
//   }, [userId]);

//   // Calculate progress for gamification
//   const getProgress = () => {
//     const totalFields = 4;
//     const filledFields = [
//       formData.teach_skills.length > 0,
//       formData.learn_skills.length > 0,
//       formData.availability.trim() !== '',
//       formData.about_me.trim() !== ''
//     ].filter(Boolean).length;
//     return (filledFields / totalFields) * 100;
//   };

//   // Add/remove skills
//   const addTeachSkill = (skillId) => {
//     if (!formData.teach_skills.includes(skillId)) {
//       setFormData({
//         ...formData,
//         teach_skills: [...formData.teach_skills, skillId],
//       });
//       setSearchTeach('');
//     }
//   };

//   const removeTeachSkill = (skillId) => {
//     setFormData({
//       ...formData,
//       teach_skills: formData.teach_skills.filter(id => id !== skillId),
//     });
//   };

//   const addLearnSkill = (skillId) => {
//     if (!formData.learn_skills.includes(skillId)) {
//       setFormData({
//         ...formData,
//         learn_skills: [...formData.learn_skills, skillId],
//       });
//       setSearchLearn('');
//     }
//   };

//   const removeLearnSkill = (skillId) => {
//     setFormData({
//       ...formData,
//       learn_skills: formData.learn_skills.filter(id => id !== skillId),
//     });
//   };

//   // Filtered skills for suggestions
//   const filteredTeachSkills = skills.filter(skill =>
//     skill.skill_name.toLowerCase().includes(searchTeach.toLowerCase()) &&
//     !formData.teach_skills.includes(skill.id)
//   );

//   const filteredLearnSkills = skills.filter(skill =>
//     skill.skill_name.toLowerCase().includes(searchLearn.toLowerCase()) &&
//     !formData.learn_skills.includes(skill.id)
//   );

//   const handleAvailabilityChange = (e) => {
//     setFormData({
//       ...formData,
//       availability: e.target.value,
//     });
//   };

//   const handleBioChange = (e) => {
//     setFormData({
//       ...formData,
//       about_me: e.target.value,
//     });
//   };

//   const handleSubmit = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     setMessage('');

//     const userSkillData = {
//       user_id: parseInt(userId, 10),
//       teach_skills: formData.teach_skills, // Array of IDs
//       learn_skills: formData.learn_skills, // Array of IDs
//       availability: formData.availability,
//       about_me: formData.about_me,
//     };

//     try {
//       const response = await fetch("http://localhost:5000/profile/user-skill", {
//         method: "POST",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(userSkillData),
//       });

//       const result = await response.json();

//       if (response.ok) {
//         setMessage("Profile created successfully! 🎉 Redirecting to dashboard...");
//         // Auto-redirect to /user after 2s
//         setTimeout(() => {
//           navigate(`/user/${userId}`);
//         }, 2000);
//       } else {
//         setError(result.message || "Profile creation failed");
//       }
//     } catch (err) {
//       console.error("Frontend API Error in createUserSkill:", err);
//       setError("Server error. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   const progress = getProgress();

//   if (loading && !skills.length) {
//     return (
//       <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
//         <div className="text-center">Loading skills...</div>
//       </div>
//     );
//   }

//   return (
//     <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
//       <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg">
//         {/* Header with Gamified Title */}
//         <div className="text-center mb-8">
//           <div className="flex items-center justify-center mb-4">
//             <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
//               <User className="w-8 h-8 text-white" />
//             </div>
//             <div>
//               <h2 className="text-2xl font-bold text-gray-900">Set Up Your Profile</h2>
//               <p className="text-sm text-gray-600 flex items-center justify-center">
//                 <BookOpen className="w-4 h-4 mr-1" />
//                 Unlock your learning journey and connect with mentors worldwide!
//               </p>
//             </div>
//           </div>
          
//           {/* Progress Bar */}
//           <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
//             <div 
//               className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300 shadow-inner" 
//               style={{ width: `${progress}%` }}
//             ></div>
//           </div>
//           <p className="text-sm text-gray-600">{progress.toFixed(0)}% Complete – Earn 100 coins when done!</p>
//         </div>

//         {error && (
//           <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center">
//             <AlertCircle className="w-4 h-4 mr-2 text-red-600" />
//             <span className="text-red-700 text-sm">{error}</span>
//           </div>
//         )}

//         {message && (
//           <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center">
//             <Star className="w-4 h-4 mr-2 text-green-600" />
//             <span className="text-green-700 text-sm font-semibold">{message}</span>
//           </div>
//         )}

//         <form onSubmit={handleSubmit} className="space-y-6">
//           {/* Skills You Can Teach Section - Multi-select with search */}
//           <div className="p-4 border border-gray-200 rounded-lg bg-blue-50">
//             <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
//               <Star className="w-4 h-4 mr-2 text-blue-600" />
//               Skills You Can Teach (Share Your Expertise)
//             </label>
//             <div className="mb-3">
//               {formData.teach_skills.map((skillId) => {
//                 const skill = skills.find(s => s.id === skillId);
//                 return (
//                   <span key={skillId} className="inline-flex items-center px-3 py-1 mr-2 mb-2 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
//                     {skill?.skill_name}
//                     <button type="button" onClick={() => removeTeachSkill(skillId)} className="ml-1 text-blue-600 hover:text-blue-800">
//                       <X className="w-3 h-3" />
//                     </button>
//                   </span>
//                 );
//               })}
//             </div>
//             <input
//               type="text"
//               value={searchTeach}
//               onChange={(e) => setSearchTeach(e.target.value)}
//               placeholder="Search and add skills to teach... (Enter to add)"
//               className="w-full px-4 py-3 border border-blue-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
//               onKeyDown={(e) => {
//                 if (e.key === 'Enter' && searchTeach) {
//                   const skill = skills.find(s => s.skill_name.toLowerCase().includes(searchTeach.toLowerCase()));
//                   if (skill && !formData.teach_skills.includes(skill.id)) {
//                     addTeachSkill(skill.id);
//                   }
//                 }
//               }}
//             />
//             {searchTeach && (
//               <ul className="max-h-32 overflow-auto border rounded-lg">
//                 {filteredTeachSkills.map((skill) => (
//                   <li
//                     key={skill.id}
//                     className="px-4 py-2 hover:bg-blue-50 cursor-pointer flex items-center"
//                     onClick={() => addTeachSkill(skill.id)}
//                   >
//                     <Plus className="w-4 h-4 mr-2 text-blue-600" />
//                     {skill.skill_name}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           {/* Skills You Want to Learn Section - Multi-select */}
//           <div className="p-4 border border-gray-200 rounded-lg bg-green-50">
//             <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
//               <BookOpen className="w-4 h-4 mr-2 text-green-600" />
//               Skills You Want to Learn (Quest for Knowledge)
//             </label>
//             <div className="mb-3">
//               {formData.learn_skills.map((skillId) => {
//                 const skill = skills.find(s => s.id === skillId);
//                 return (
//                   <span key={skillId} className="inline-flex items-center px-3 py-1 mr-2 mb-2 bg-green-100 text-green-800 text-sm font-medium rounded-full">
//                     {skill?.skill_name}
//                     <button type="button" onClick={() => removeLearnSkill(skillId)} className="ml-1 text-green-600 hover:text-green-800">
//                       <X className="w-3 h-3" />
//                     </button>
//                   </span>
//                 );
//               })}
//             </div>
//             <input
//               type="text"
//               value={searchLearn}
//               onChange={(e) => setSearchLearn(e.target.value)}
//               placeholder="Search and add skills to learn... (Enter to add)"
//               className="w-full px-4 py-3 border border-green-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
//               onKeyDown={(e) => {
//                 if (e.key === 'Enter' && searchLearn) {
//                   const skill = skills.find(s => s.skill_name.toLowerCase().includes(searchLearn.toLowerCase()));
//                   if (skill && !formData.learn_skills.includes(skill.id)) {
//                     addLearnSkill(skill.id);
//                   }
//                 }
//               }}
//             />
//             {searchLearn && (
//               <ul className="max-h-32 overflow-auto border rounded-lg">
//                 {filteredLearnSkills.map((skill) => (
//                   <li
//                     key={skill.id}
//                     className="px-4 py-2 hover:bg-green-50 cursor-pointer flex items-center"
//                     onClick={() => addLearnSkill(skill.id)}
//                   >
//                     <Plus className="w-4 h-4 mr-2 text-green-600" />
//                     {skill.skill_name}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           {/* Availability Section */}
//           <div className="p-4 border border-gray-200 rounded-lg bg-yellow-50">
//             <label htmlFor="availability" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
//               <Clock className="w-4 h-4 mr-2 text-yellow-600" />
//               Availability (Schedule Your Adventures)
//             </label>
//             <textarea
//               id="availability"
//               value={formData.availability}
//               onChange={handleAvailabilityChange}
//               placeholder="e.g., Weekdays: 9 AM - 5 PM; Weekends: Flexible – Mark your calendar!"
//               disabled={loading}
//               className="w-full px-4 py-3 border border-yellow-300 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all resize-none disabled:opacity-50"
//               rows={3}
//             />
//           </div>

//           {/* Bio Section */}
//           <div className="p-4 border border-gray-200 rounded-lg bg-purple-50">
//             <label htmlFor="about_me" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
//               <User className="w-4 h-4 mr-2 text-purple-600" />
//               Your Story (Craft Your Legend)
//             </label>
//             <textarea
//               id="about_me"
//               value={formData.about_me}
//               onChange={handleBioChange}
//               placeholder="Share your background, passions, and what drives you – Inspire others!"
//               disabled={loading}
//               className="w-full px-4 py-3 border border-purple-300 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all resize-none disabled:opacity-50"
//               rows={4}
//             />
//           </div>

//           {/* Action Buttons */}
//           <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-4">
//             <button
//               type="button"
//               onClick={() => navigate('/user')}
//               disabled={loading}
//               className="flex-1 sm:flex-none px-6 py-3 border border-gray-300 text-gray-700 bg-white rounded-lg hover:bg-gray-50 font-semibold transition-all shadow-md disabled:opacity-50"
//             >
//               Back to Dashboard
//             </button>
//             <button
//               type="submit"
//               disabled={loading || formData.teach_skills.length === 0 || formData.learn_skills.length === 0}
//               className="flex-1 sm:flex-none flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 font-semibold transition-all shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
//             >
//               <Star className="w-5 h-5 mr-2" />
//               {loading ? 'Creating...' : 'Launch My Journey'} <ArrowRight className="w-5 h-5 ml-2" />
//             </button>
//           </div>
//         </form>
//       </div>
//     </div>
//   );
// };

// export default CreateProfile;








import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { User, Clock, BookOpen, Star, ArrowRight, AlertCircle, X, Plus } from 'lucide-react';

const CreateProfile = () => {
  const { userId } = useParams(); // Get userId from URL params
  const navigate = useNavigate();

  const [skills, setSkills] = useState([]); // Fetched from DB
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [message, setMessage] = useState('');

  const [formData, setFormData] = useState({
    teach_skills: [], // Array of skill IDs
    learn_skills: [], // Array of skill IDs
    availability: '',
    about_me: '', // Maps to bio
    required_credits: 0, // ← NEW FIELD ADDED
  });

  const [searchTeach, setSearchTeach] = useState('');
  const [searchLearn, setSearchLearn] = useState('');

  // Fetch skills on mount
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        setLoading(true);
        const response = await fetch("http://localhost:5000/profile/skills");
        const result = await response.json();

        if (response.ok) {
          setSkills(result.skills);
        } else {
          setError(result.message || 'Failed to fetch skills');
        }
      } catch (err) {
        console.error("Frontend API Error in fetchSkills:", err);
        setError('Server error. Try again.');
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchSkills();
    } else {
      setError('User ID not found');
      setLoading(false);
    }
  }, [userId]);

  // Calculate progress for gamification
  const getProgress = () => {
    const totalFields = 5; // ← Updated to 5 because of new field
    const filledFields = [
      formData.teach_skills.length > 0,
      formData.learn_skills.length > 0,
      formData.availability.trim() !== '',
      formData.about_me.trim() !== '',
      formData.required_credits >= 0 // counts as filled even if 0
    ].filter(Boolean).length;
    return (filledFields / totalFields) * 100;
  };

  // Add/remove skills
  const addTeachSkill = (skillId) => {
    if (!formData.teach_skills.includes(skillId)) {
      setFormData({
        ...formData,
        teach_skills: [...formData.teach_skills, skillId],
      });
      setSearchTeach('');
    }
  };

  const removeTeachSkill = (skillId) => {
    setFormData({
      ...formData,
      teach_skills: formData.teach_skills.filter(id => id !== skillId),
    });
  };

  const addLearnSkill = (skillId) => {
    if (!formData.learn_skills.includes(skillId)) {
      setFormData({
        ...formData,
        learn_skills: [...formData.learn_skills, skillId],
      });
      setSearchLearn('');
    }
  };

  const removeLearnSkill = (skillId) => {
    setFormData({
      ...formData,
      learn_skills: formData.learn_skills.filter(id => id !== skillId),
    });
  };

  // Filtered skills for suggestions
  const filteredTeachSkills = skills.filter(skill =>
    skill.skill_name.toLowerCase().includes(searchTeach.toLowerCase()) &&
    !formData.teach_skills.includes(skill.id)
  );

  const filteredLearnSkills = skills.filter(skill =>
    skill.skill_name.toLowerCase().includes(searchLearn.toLowerCase()) &&
    !formData.learn_skills.includes(skill.id)
  );

  const handleAvailabilityChange = (e) => {
    setFormData({
      ...formData,
      availability: e.target.value,
    });
  };

  const handleBioChange = (e) => {
    setFormData({
      ...formData,
      about_me: e.target.value,
    });
  };

  // ← NEW HANDLER FOR REQUIRED CREDITS
  const handleRequiredCreditsChange = (e) => {
    const value = e.target.value === '' ? '' : Number(e.target.value);
    setFormData({
      ...formData,
      required_credits: value,
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    // Client-side validation (mirrors backend)
    if (formData.required_credits < 0 || formData.required_credits > 1000) {
      setError('Required credits must be between 0 and 1000');
      setLoading(false);
      return;
    }

    const userSkillData = {
      user_id: parseInt(userId, 10),
      teach_skills: formData.teach_skills,
      learn_skills: formData.learn_skills,
      availability: formData.availability,
      about_me: formData.about_me,
      required_credits: formData.required_credits || 0, // ← SEND THIS
    };

    try {
      const response = await fetch("http://localhost:5000/profile/user-skill", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userSkillData),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage("Profile created successfully! 🎉 Redirecting to dashboard...");
        setTimeout(() => {
          navigate(`/user/${userId}`);
        }, 2000);
      } else {
        setError(result.message || "Profile creation failed");
      }
    } catch (err) {
      console.error("Frontend API Error in createUserSkill:", err);
      setError("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  const progress = getProgress();

  if (loading && !skills.length) {
    return (
      <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
        <div className="text-center">Loading skills...</div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8">
      <div className="max-w-2xl mx-auto p-6 bg-white rounded-xl shadow-lg">
        {/* Header with Gamified Title */}
        <div className="text-center mb-8">
          <div className="flex items-center justify-center mb-4">
            <div className="w-16 h-16 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-4 shadow-lg">
              <User className="w-8 h-8 text-white" />
            </div>
            <div>
              <h2 className="text-2xl font-bold text-gray-900">Set Up Your Profile</h2>
              <p className="text-sm text-gray-600 flex items-center justify-center">
                <BookOpen className="w-4 h-4 mr-1" />
                Unlock your learning journey and connect with mentors worldwide!
              </p>
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className="w-full bg-gray-200 rounded-full h-2 mb-2">
            <div 
              className="bg-gradient-to-r from-blue-500 to-purple-600 h-2 rounded-full transition-all duration-300 shadow-inner" 
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <p className="text-sm text-gray-600">{progress.toFixed(0)}% Complete – Earn 100 coins when done!</p>
        </div>

        {error && (
          <div className="mb-4 p-3 bg-red-50 border border-red-200 rounded-lg flex items-center">
            <AlertCircle className="w-4 h-4 mr-2 text-red-600" />
            <span className="text-red-700 text-sm">{error}</span>
          </div>
        )}

        {message && (
          <div className="mb-4 p-3 bg-green-50 border border-green-200 rounded-lg flex items-center">
            <Star className="w-4 h-4 mr-2 text-green-600" />
            <span className="text-green-700 text-sm font-semibold">{message}</span>
          </div>
        )}

        <form onSubmit={handleSubmit} className="space-y-6">
          {/* Skills You Can Teach Section */}
          <div className="p-4 border border-gray-200 rounded-lg bg-blue-50">
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <Star className="w-4 h-4 mr-2 text-blue-600" />
              Skills You Can Teach (Share Your Expertise)
            </label>
            <div className="mb-3">
              {formData.teach_skills.map((skillId) => {
                const skill = skills.find(s => s.id === skillId);
                return (
                  <span key={skillId} className="inline-flex items-center px-3 py-1 mr-2 mb-2 bg-blue-100 text-blue-800 text-sm font-medium rounded-full">
                    {skill?.skill_name}
                    <button type="button" onClick={() => removeTeachSkill(skillId)} className="ml-1 text-blue-600 hover:text-blue-800">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
            </div>
            <input
              type="text"
              value={searchTeach}
              onChange={(e) => setSearchTeach(e.target.value)}
              placeholder="Search and add skills to teach... (Enter to add)"
              className="w-full px-4 py-3 border border-blue-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchTeach) {
                  const skill = skills.find(s => s.skill_name.toLowerCase().includes(searchTeach.toLowerCase()));
                  if (skill && !formData.teach_skills.includes(skill.id)) {
                    addTeachSkill(skill.id);
                  }
                }
              }}
            />
            {searchTeach && (
              <ul className="max-h-32 overflow-auto border rounded-lg">
                {filteredTeachSkills.map((skill) => (
                  <li
                    key={skill.id}
                    className="px-4 py-2 hover:bg-blue-50 cursor-pointer flex items-center"
                    onClick={() => addTeachSkill(skill.id)}
                  >
                    <Plus className="w-4 h-4 mr-2 text-blue-600" />
                    {skill.skill_name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Skills You Want to Learn Section */}
          <div className="p-4 border border-gray-200 rounded-lg bg-green-50">
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <BookOpen className="w-4 h-4 mr-2 text-green-600" />
              Skills You Want to Learn (Quest for Knowledge)
            </label>
            <div className="mb-3">
              {formData.learn_skills.map((skillId) => {
                const skill = skills.find(s => s.id === skillId);
                return (
                  <span key={skillId} className="inline-flex items-center px-3 py-1 mr-2 mb-2 bg-green-100 text-green-800 text-sm font-medium rounded-full">
                    {skill?.skill_name}
                    <button type="button" onClick={() => removeLearnSkill(skillId)} className="ml-1 text-green-600 hover:text-green-800">
                      <X className="w-3 h-3" />
                    </button>
                  </span>
                );
              })}
            </div>
            <input
              type="text"
              value={searchLearn}
              onChange={(e) => setSearchLearn(e.target.value)}
              placeholder="Search and add skills to learn... (Enter to add)"
              className="w-full px-4 py-3 border border-green-300 rounded-lg mb-2 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchLearn) {
                  const skill = skills.find(s => s.skill_name.toLowerCase().includes(searchLearn.toLowerCase()));
                  if (skill && !formData.learn_skills.includes(skill.id)) {
                    addLearnSkill(skill.id);
                  }
                }
              }}
            />
            {searchLearn && (
              <ul className="max-h-32 overflow-auto border rounded-lg">
                {filteredLearnSkills.map((skill) => (
                  <li
                    key={skill.id}
                    className="px-4 py-2 hover:bg-green-50 cursor-pointer flex items-center"
                    onClick={() => addLearnSkill(skill.id)}
                  >
                    <Plus className="w-4 h-4 mr-2 text-green-600" />
                    {skill.skill_name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* ← NEW REQUIRED CREDITS INPUT */}
          <div className="p-4 border border-gray-200 rounded-lg bg-orange-50">
            <label htmlFor="required_credits" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <Star className="w-4 h-4 mr-2 text-orange-600" />
              Required Credits Per Session (How many coins deducted for your learners)
            </label>
            <input
              type="number"
              id="required_credits"
              min="0"
              max="1000"
              value={formData.required_credits}
              onChange={handleRequiredCreditsChange}
              placeholder="e.g. 50 (leave 0 for free sessions)"
              className="w-full px-4 py-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500 transition-all"
            />
            <p className="text-xs text-gray-600 mt-2">
              Set how many coins a student must spend to book a session with you. 0 = free mentoring.
            </p>
          </div>

          {/* Availability Section */}
          <div className="p-4 border border-gray-200 rounded-lg bg-yellow-50">
            <label htmlFor="availability" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <Clock className="w-4 h-4 mr-2 text-yellow-600" />
              Availability (Schedule Your Adventures)
            </label>
            <textarea
              id="availability"
              value={formData.availability}
              onChange={handleAvailabilityChange}
              placeholder="e.g., Weekdays: 9 AM - 5 PM; Weekends: Flexible – Mark your calendar!"
              disabled={loading}
              className="w-full px-4 py-3 border border-yellow-300 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-yellow-500 focus:border-yellow-500 transition-all resize-none disabled:opacity-50"
              rows={3}
            />
          </div>

          {/* Bio Section */}
          <div className="p-4 border border-gray-200 rounded-lg bg-purple-50">
            <label htmlFor="about_me" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <User className="w-4 h-4 mr-2 text-purple-600" />
              Your Story (Craft Your Legend)
            </label>
            <textarea
              id="about_me"
              value={formData.about_me}
              onChange={handleBioChange}
              placeholder="Share your background, passions, and what drives you – Inspire others!"
              disabled={loading}
              className="w-full px-4 py-3 border border-purple-300 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all resize-none disabled:opacity-50"
              rows={4}
            />
          </div>

          {/* Action Buttons */}
          <div className="flex flex-col sm:flex-row justify-end space-y-3 sm:space-y-0 sm:space-x-3 pt-4">
            <button
              type="button"
              onClick={() => navigate('/user')}
              disabled={loading}
              className="flex-1 sm:flex-none px-6 py-3 border border-gray-300 text-gray-700 bg-white rounded-lg hover:bg-gray-50 font-semibold transition-all shadow-md disabled:opacity-50"
            >
              Back to Dashboard
            </button>
            <button
              type="submit"
              disabled={loading || formData.teach_skills.length === 0 || formData.learn_skills.length === 0}
              className="flex-1 sm:flex-none flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 font-semibold transition-all shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
            >
              <Star className="w-5 h-5 mr-2" />
              {loading ? 'Creating...' : 'Launch My Journey'} <ArrowRight className="w-5 h-5 ml-2" />
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CreateProfile;