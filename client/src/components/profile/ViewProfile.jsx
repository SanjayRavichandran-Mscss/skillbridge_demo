// // ViewProfile.jsx (Updated with in-place edit mode and multiple skills)
// import React, { useState, useEffect } from 'react';
// import { useParams } from 'react-router-dom';
// import { Edit, AlertCircle, X, Plus, Star, BookOpen, Clock, User, ArrowRight } from 'lucide-react';

// const ViewProfile = () => {
//   const { userId } = useParams();
//   const [profileData, setProfileData] = useState(null);
//   const [loading, setLoading] = useState(true);
//   const [error, setError] = useState('');
//   const [isEditing, setIsEditing] = useState(false);
//   const [searchTeach, setSearchTeach] = useState('');
//   const [searchLearn, setSearchLearn] = useState('');
//   const [formData, setFormData] = useState({
//     teach_skills: [],
//     learn_skills: [],
//     availability: '',
//     about_me: '',
//   });
//   const [message, setMessage] = useState('');

//   // Fetch skills for editing (common skills from DB)
//   const [skills, setSkills] = useState([]);
//   useEffect(() => {
//     const fetchSkills = async () => {
//       try {
//         const response = await fetch("http://localhost:5000/profile/skills");
//         const result = await response.json();
//         if (response.ok) {
//           setSkills(result.skills);
//         }
//       } catch (err) {
//         console.error("Error fetching skills:", err);
//       }
//     };
//     fetchSkills();
//   }, []);

//   // Fetch profile data on mount
//   useEffect(() => {
//     const fetchProfile = async () => {
//       try {
//         setLoading(true);
//         setError('');
//         const response = await fetch(`http://localhost:5000/profile/user/${userId}`);
//         const result = await response.json();

//         if (response.ok) {
//           const profile = result.profile;
//           setProfileData(profile);
//           // Prefill form for edit mode
//           setFormData({
//             teach_skills: profile.teach_skills ? profile.teach_skills.map(id => parseInt(id)) : [],
//             learn_skills: profile.learn_skills ? profile.learn_skills.map(id => parseInt(id)) : [],
//             availability: profile.availability || '',
//             about_me: profile.about_me || '',
//           });
//         } else {
//           setError(result.message || 'Failed to fetch profile');
//         }
//       } catch (err) {
//         console.error("Frontend API Error in fetchProfile:", err);
//         setError('Server error. Try again.');
//       } finally {
//         setLoading(false);
//       }
//     };

//     if (userId) {
//       fetchProfile();
//     } else {
//       setError('User ID not found');
//       setLoading(false);
//     }
//   }, [userId]);

//   // Handle edit toggle
//   const handleEdit = () => {
//     setIsEditing(true);
//     setError('');
//     setMessage('');
//   };

//   // Cancel edit
//   const handleCancel = () => {
//     setIsEditing(false);
//     // Reset form to original data
//     if (profileData) {
//       setFormData({
//         teach_skills: profileData.teach_skills ? profileData.teach_skills.map(id => parseInt(id)) : [],
//         learn_skills: profileData.learn_skills ? profileData.learn_skills.map(id => parseInt(id)) : [],
//         availability: profileData.availability || '',
//         about_me: profileData.about_me || '',
//       });
//     }
//   };

//   // Add/remove skills
//   const addTeachSkill = (skillId) => {
//     if (!formData.teach_skills.includes(skillId)) {
//       setFormData({
//         ...formData,
//         teach_skills: [...formData.teach_skills, skillId],
//       });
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

//   // Handle submit update
//   const handleUpdate = async (e) => {
//     e.preventDefault();
//     setLoading(true);
//     setError('');
//     setMessage('');

//     const updateData = {
//       teach_skills: formData.teach_skills,
//       learn_skills: formData.learn_skills,
//       availability: formData.availability,
//       about_me: formData.about_me,
//     };

//     try {
//       const response = await fetch(`http://localhost:5000/profile/user/${userId}`, {
//         method: "PUT",
//         headers: {
//           "Content-Type": "application/json",
//         },
//         body: JSON.stringify(updateData),
//       });

//       const result = await response.json();

//       if (response.ok) {
//         setMessage("Profile updated successfully! 🎉");
//         setProfileData({ ...profileData, ...result.profile }); // Update local data
//         setIsEditing(false);
//         setTimeout(() => setMessage(''), 3000);
//       } else {
//         setError(result.message || "Update failed");
//       }
//     } catch (err) {
//       console.error("Frontend API Error in updateProfile:", err);
//       setError("Server error. Try again.");
//     } finally {
//       setLoading(false);
//     }
//   };

//   if (loading && !isEditing) {
//     return (
//       <div className="max-w-2xl mx-auto p-6 flex justify-center">
//         <div className="text-center">Loading profile...</div>
//       </div>
//     );
//   }

//   if (error && !isEditing) {
//     return (
//       <div className="max-w-2xl mx-auto p-6">
//         <div className="flex items-center text-red-600 mb-4">
//           <AlertCircle className="w-5 h-5 mr-2" />
//           {error}
//         </div>
//       </div>
//     );
//   }

//   const teachSkillNames = profileData?.teach_skills ? skills.filter(s => profileData.teach_skills.includes(s.id)).map(s => s.skill_name) : [];
//   const learnSkillNames = profileData?.learn_skills ? skills.filter(s => profileData.learn_skills.includes(s.id)).map(s => s.skill_name) : [];

//   const filteredTeach = teachSkillNames.filter(skill => 
//     skill.toLowerCase().includes(searchTeach.toLowerCase())
//   );
//   const filteredLearn = learnSkillNames.filter(skill => 
//     skill.toLowerCase().includes(searchLearn.toLowerCase())
//   );

//   const hasTeachSkills = teachSkillNames.length > 0;
//   const hasLearnSkills = learnSkillNames.length > 0;

//   if (isEditing) {
//     return (
//       <div className="max-w-2xl mx-auto p-6">
//         <div className="text-center mb-6">
//           <h1 className="text-2xl font-bold text-gray-900">Edit Your Profile</h1>
//           <p className="text-gray-600">Update your skills and details</p>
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

//         <form onSubmit={handleUpdate} className="space-y-6">
//           {/* Skills You Can Teach - Multi-select with search */}
//           <div className="p-4 border border-gray-200 rounded-lg bg-blue-50">
//             <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
//               <Star className="w-4 h-4 mr-2 text-blue-600" />
//               Skills You Can Teach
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
//               placeholder="Search and add skills to teach..."
//               className="w-full px-4 py-3 border border-blue-300 rounded-lg mb-2"
//               onKeyDown={(e) => {
//                 if (e.key === 'Enter' && searchTeach) {
//                   const skill = skills.find(s => s.skill_name.toLowerCase() === searchTeach.toLowerCase());
//                   if (skill && !formData.teach_skills.includes(skill.id)) {
//                     addTeachSkill(skill.id);
//                     setSearchTeach('');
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
//                     onClick={() => {
//                       addTeachSkill(skill.id);
//                       setSearchTeach('');
//                     }}
//                   >
//                     <Plus className="w-4 h-4 mr-2 text-blue-600" />
//                     {skill.skill_name}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           {/* Skills You Want to Learn - Multi-select */}
//           <div className="p-4 border border-gray-200 rounded-lg bg-green-50">
//             <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
//               <BookOpen className="w-4 h-4 mr-2 text-green-600" />
//               Skills You Want to Learn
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
//               placeholder="Search and add skills to learn..."
//               className="w-full px-4 py-3 border border-green-300 rounded-lg mb-2"
//               onKeyDown={(e) => {
//                 if (e.key === 'Enter' && searchLearn) {
//                   const skill = skills.find(s => s.skill_name.toLowerCase() === searchLearn.toLowerCase());
//                   if (skill && !formData.learn_skills.includes(skill.id)) {
//                     addLearnSkill(skill.id);
//                     setSearchLearn('');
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
//                     onClick={() => {
//                       addLearnSkill(skill.id);
//                       setSearchLearn('');
//                     }}
//                   >
//                     <Plus className="w-4 h-4 mr-2 text-green-600" />
//                     {skill.skill_name}
//                   </li>
//                 ))}
//               </ul>
//             )}
//           </div>

//           {/* Availability */}
//           <div className="p-4 border border-gray-200 rounded-lg bg-yellow-50">
//             <label htmlFor="availability" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
//               <Clock className="w-4 h-4 mr-2 text-yellow-600" />
//               Availability
//             </label>
//             <textarea
//               id="availability"
//               value={formData.availability}
//               onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
//               className="w-full px-4 py-3 border border-yellow-300 rounded-lg"
//               rows={3}
//               required
//             />
//           </div>

//           {/* About Me */}
//           <div className="p-4 border border-gray-200 rounded-lg bg-purple-50">
//             <label htmlFor="about_me" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
//               <User className="w-4 h-4 mr-2 text-purple-600" />
//               About Me
//             </label>
//             <textarea
//               id="about_me"
//               value={formData.about_me}
//               onChange={(e) => setFormData({ ...formData, about_me: e.target.value })}
//               className="w-full px-4 py-3 border border-purple-300 rounded-lg"
//               rows={4}
//               required
//             />
//           </div>

//           {/* Buttons - Bottom right */}
//           <div className="flex justify-end space-x-3 pt-4">
//             <button
//               type="button"
//               onClick={handleCancel}
//               disabled={loading}
//               className="px-6 py-3 border border-gray-300 text-gray-700 bg-white rounded-lg hover:bg-gray-50 font-semibold disabled:opacity-50"
//             >
//               Cancel
//             </button>
//             <button
//               type="submit"
//               disabled={loading || formData.teach_skills.length === 0 || formData.learn_skills.length === 0}
//               className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
//             >
//               {loading ? 'Updating...' : 'Update Profile'} <ArrowRight className="w-5 h-5 ml-2 inline" />
//             </button>
//           </div>
//         </form>
//       </div>
//     );
//   }

//   // View mode
//   return (
//     <div className="max-w-2xl mx-auto p-6">
//       <div className="flex justify-between items-center mb-6">
//         <div>
//           <h1 className="text-3xl font-bold">Your Profile</h1>
//           <p className="text-gray-600">Welcome back, {profileData?.user_full_name}!</p>
//         </div>
//         <button
//           className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 flex items-center"
//           onClick={handleEdit}
//         >
//           <Edit className="w-4 h-4 mr-2" />
//           Edit Profile
//         </button>
//       </div>

//       <div className="mb-6 bg-white rounded-lg border shadow-md">
//         <div className="px-6 py-4 border-b border-gray-200">
//           <h3 className="text-lg font-semibold">Skills You Can Teach</h3>
//         </div>
//         <div className="p-6">
//           {!hasTeachSkills ? (
//             <p className="text-gray-700">Not specified</p>
//           ) : (
//             <>
//               <input
//                 type="search"
//                 placeholder="Search skills you can teach..."
//                 value={searchTeach}
//                 onChange={(e) => setSearchTeach(e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mb-4"
//               />
//               <ul className="space-y-1">
//                 {filteredTeach.map((skill) => (
//                   <li key={skill} className="text-gray-700 flex items-center">
//                     <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm mr-2">
//                       {skill}
//                     </span>
//                     <span>Expertise ready to share</span>
//                   </li>
//                 ))}
//                 {filteredTeach.length === 0 && searchTeach && (
//                   <li className="text-gray-500 italic">No matching skills found</li>
//                 )}
//               </ul>
//             </>
//           )}
//         </div>
//       </div>

//       <div className="mb-6 bg-white rounded-lg border shadow-md">
//         <div className="px-6 py-4 border-b border-gray-200">
//           <h3 className="text-lg font-semibold">Skills You Want to Learn</h3>
//         </div>
//         <div className="p-6">
//           {!hasLearnSkills ? (
//             <p className="text-gray-700">Not specified</p>
//           ) : (
//             <>
//               <input
//                 type="search"
//                 placeholder="Search skills you want to learn..."
//                 value={searchLearn}
//                 onChange={(e) => setSearchLearn(e.target.value)}
//                 className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mb-4"
//               />
//               <ul className="space-y-1">
//                 {filteredLearn.map((skill) => (
//                   <li key={skill} className="text-gray-700 flex items-center">
//                     <span className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm mr-2">
//                       {skill}
//                     </span>
//                     <span>Quest for mastery</span>
//                   </li>
//                 ))}
//                 {filteredLearn.length === 0 && searchLearn && (
//                   <li className="text-gray-500 italic">No matching skills found</li>
//                 )}
//               </ul>
//             </>
//           )}
//         </div>
//       </div>

//       <div className="mb-6 bg-white rounded-lg border shadow-md">
//         <div className="px-6 py-4 border-b border-gray-200">
//           <h3 className="text-lg font-semibold">Availability</h3>
//         </div>
//         <div className="p-6">
//           <p className="text-gray-700">{profileData?.availability || 'Not specified'}</p>
//         </div>
//       </div>

//       <div className="bg-white rounded-lg border shadow-md">
//         <div className="px-6 py-4 border-b border-gray-200">
//           <h3 className="text-lg font-semibold">About Me</h3>
//         </div>
//         <div className="p-6">
//           <p className="text-gray-700">{profileData?.about_me || 'Not specified'}</p>
//         </div>
//       </div>
//     </div>
//   );
// };

// export default ViewProfile;
















// ViewProfile.jsx (Updated with Required Credits + edit support)
import React, { useState, useEffect } from 'react';
import { useParams } from 'react-router-dom';
import { Edit, AlertCircle, X, Plus, Star, BookOpen, Clock, User, ArrowRight } from 'lucide-react';

const ViewProfile = () => {
  const { userId } = useParams();
  const [profileData, setProfileData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  const [isEditing, setIsEditing] = useState(false);
  const [searchTeach, setSearchTeach] = useState('');
  const [searchLearn, setSearchLearn] = useState('');
  const [formData, setFormData] = useState({
    teach_skills: [],
    learn_skills: [],
    availability: '',
    about_me: '',
    required_credits: 0, // ← NEW FIELD
  });
  const [message, setMessage] = useState('');

  // Fetch skills for editing
  const [skills, setSkills] = useState([]);
  useEffect(() => {
    const fetchSkills = async () => {
      try {
        const response = await fetch("http://localhost:5000/profile/skills");
        const result = await response.json();
        if (response.ok) {
          setSkills(result.skills);
        }
      } catch (err) {
        console.error("Error fetching skills:", err);
      }
    };
    fetchSkills();
  }, []);

  // Fetch profile data on mount
  useEffect(() => {
    const fetchProfile = async () => {
      try {
        setLoading(true);
        setError('');
        const response = await fetch(`http://localhost:5000/profile/user/${userId}`);
        const result = await response.json();

        if (response.ok) {
          const profile = result.profile;
          setProfileData(profile);
          // Prefill form including required_credits
          setFormData({
            teach_skills: profile.teach_skills ? profile.teach_skills.map(id => parseInt(id)) : [],
            learn_skills: profile.learn_skills ? profile.learn_skills.map(id => parseInt(id)) : [],
            availability: profile.availability || '',
            about_me: profile.about_me || '',
            required_credits: profile.required_credits || 0, // ← Load from DB
          });
        } else {
          setError(result.message || 'Failed to fetch profile');
        }
      } catch (err) {
        console.error("Frontend API Error in fetchProfile:", err);
        setError('Server error. Try again.');
      } finally {
        setLoading(false);
      }
    };

    if (userId) {
      fetchProfile();
    } else {
      setError('User ID not found');
      setLoading(false);
    }
  }, [userId]);

  // Handle edit toggle
  const handleEdit = () => {
    setIsEditing(true);
    setError('');
    setMessage('');
  };

  // Cancel edit
  const handleCancel = () => {
    setIsEditing(false);
    if (profileData) {
      setFormData({
        teach_skills: profileData.teach_skills ? profileData.teach_skills.map(id => parseInt(id)) : [],
        learn_skills: profileData.learn_skills ? profileData.learn_skills.map(id => parseInt(id)) : [],
        availability: profileData.availability || '',
        about_me: profileData.about_me || '',
        required_credits: profileData.required_credits || 0,
      });
    }
  };

  // Add/remove skills
  const addTeachSkill = (skillId) => {
    if (!formData.teach_skills.includes(skillId)) {
      setFormData({ ...formData, teach_skills: [...formData.teach_skills, skillId] });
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
      setFormData({ ...formData, learn_skills: [...formData.learn_skills, skillId] });
    }
  };

  const removeLearnSkill = (skillId) => {
    setFormData({
      ...formData,
      learn_skills: formData.learn_skills.filter(id => id !== skillId),
    });
  };

  // Filtered skills
  const filteredTeachSkills = skills.filter(skill =>
    skill.skill_name.toLowerCase().includes(searchTeach.toLowerCase()) &&
    !formData.teach_skills.includes(skill.id)
  );

  const filteredLearnSkills = skills.filter(skill =>
    skill.skill_name.toLowerCase().includes(searchLearn.toLowerCase()) &&
    !formData.learn_skills.includes(skill.id)
  );

  // Handle update submit
  const handleUpdate = async (e) => {
    e.preventDefault();
    setLoading(true);
    setError('');
    setMessage('');

    // Client-side validation
    if (formData.required_credits < 0 || formData.required_credits > 1000) {
      setError('Required credits must be between 0 and 1000');
      setLoading(false);
      return;
    }

    const updateData = {
      teach_skills: formData.teach_skills,
      learn_skills: formData.learn_skills,
      availability: formData.availability,
      about_me: formData.about_me,
      required_credits: formData.required_credits || 0, // ← Send to backend
    };

    try {
      const response = await fetch(`http://localhost:5000/profile/user/${userId}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(updateData),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage("Profile updated successfully! 🎉");
        setProfileData({ ...profileData, ...result.profile });
        setIsEditing(false);
        setTimeout(() => setMessage(''), 3000);
      } else {
        setError(result.message || "Update failed");
      }
    } catch (err) {
      console.error("Frontend API Error in updateProfile:", err);
      setError("Server error. Try again.");
    } finally {
      setLoading(false);
    }
  };

  if (loading && !isEditing) {
    return (
      <div className="max-w-2xl mx-auto p-6 flex justify-center">
        <div className="text-center">Loading profile...</div>
      </div>
    );
  }

  if (error && !isEditing) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="flex items-center text-red-600 mb-4">
          <AlertCircle className="w-5 h-5 mr-2" />
          {error}
        </div>
      </div>
    );
  }

  const teachSkillNames = profileData?.teach_skills ? skills.filter(s => profileData.teach_skills.includes(s.id)).map(s => s.skill_name) : [];
  const learnSkillNames = profileData?.learn_skills ? skills.filter(s => profileData.learn_skills.includes(s.id)).map(s => s.skill_name) : [];

  const filteredTeach = teachSkillNames.filter(skill => skill.toLowerCase().includes(searchTeach.toLowerCase()));
  const filteredLearn = learnSkillNames.filter(skill => skill.toLowerCase().includes(searchLearn.toLowerCase()));

  const hasTeachSkills = teachSkillNames.length > 0;
  const hasLearnSkills = learnSkillNames.length > 0;

  if (isEditing) {
    return (
      <div className="max-w-2xl mx-auto p-6">
        <div className="text-center mb-6">
          <h1 className="text-2xl font-bold text-gray-900">Edit Your Profile</h1>
          <p className="text-gray-600">Update your skills and details</p>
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

        <form onSubmit={handleUpdate} className="space-y-6">

          {/* Skills You Can Teach */}
          <div className="p-4 border border-gray-200 rounded-lg bg-blue-50">
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <Star className="w-4 h-4 mr-2 text-blue-600" />
              Skills You Can Teach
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
              placeholder="Search and add skills to teach..."
              className="w-full px-4 py-3 border border-blue-300 rounded-lg mb-2"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchTeach) {
                  const skill = skills.find(s => s.skill_name.toLowerCase().includes(searchTeach.toLowerCase()));
                  if (skill && !formData.teach_skills.includes(skill.id)) {
                    addTeachSkill(skill.id);
                    setSearchTeach('');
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
                    onClick={() => {
                      addTeachSkill(skill.id);
                      setSearchTeach('');
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2 text-blue-600" />
                    {skill.skill_name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* Skills You Want to Learn */}
          <div className="p-4 border border-gray-200 rounded-lg bg-green-50">
            <label className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <BookOpen className="w-4 h-4 mr-2 text-green-600" />
              Skills You Want to Learn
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
              placeholder="Search and add skills to learn..."
              className="w-full px-4 py-3 border border-green-300 rounded-lg mb-2"
              onKeyDown={(e) => {
                if (e.key === 'Enter' && searchLearn) {
                  const skill = skills.find(s => s.skill_name.toLowerCase().includes(searchLearn.toLowerCase()));
                  if (skill && !formData.learn_skills.includes(skill.id)) {
                    addLearnSkill(skill.id);
                    setSearchLearn('');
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
                    onClick={() => {
                      addLearnSkill(skill.id);
                      setSearchLearn('');
                    }}
                  >
                    <Plus className="w-4 h-4 mr-2 text-green-600" />
                    {skill.skill_name}
                  </li>
                ))}
              </ul>
            )}
          </div>

          {/* ← NEW: Required Credits Field in Edit Mode */}
          <div className="p-4 border border-gray-200 rounded-lg bg-orange-50">
            <label htmlFor="required_credits" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <Star className="w-4 h-4 mr-2 text-orange-600" />
              Required Credits Per Session
            </label>
            <input
              type="number"
              id="required_credits"
              min="0"
              max="1000"
              value={formData.required_credits}
              onChange={(e) => setFormData({ ...formData, required_credits: e.target.value === '' ? '' : Number(e.target.value) })}
              placeholder="e.g. 50 (0 = free sessions)"
              className="w-full px-4 py-3 border border-orange-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-orange-500 focus:border-orange-500"
            />
            <p className="text-xs text-gray-600 mt-2">
              How many coins students pay you per session. 0 = free mentoring.
            </p>
          </div>

          {/* Availability */}
          <div className="p-4 border border-gray-200 rounded-lg bg-yellow-50">
            <label htmlFor="availability" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <Clock className="w-4 h-4 mr-2 text-yellow-600" />
              Availability
            </label>
            <textarea
              id="availability"
              value={formData.availability}
              onChange={(e) => setFormData({ ...formData, availability: e.target.value })}
              className="w-full px-4 py-3 border border-yellow-300 rounded-lg"
              rows={3}
              required
            />
          </div>

          {/* About Me */}
          <div className="p-4 border border-gray-200 rounded-lg bg-purple-50">
            <label htmlFor="about_me" className="block text-sm font-semibold text-gray-700 mb-2 flex items-center">
              <User className="w-4 h-4 mr-2 text-purple-600" />
              About Me
            </label>
            <textarea
              id="about_me"
              value={formData.about_me}
              onChange={(e) => setFormData({ ...formData, about_me: e.target.value })}
              className="w-full px-4 py-3 border border-purple-300 rounded-lg"
              rows={4}
              required
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end space-x-3 pt-4">
            <button
              type="button"
              onClick={handleCancel}
              disabled={loading}
              className="px-6 py-3 border border-gray-300 text-gray-700 bg-white rounded-lg hover:bg-gray-50 font-semibold disabled:opacity-50"
            >
              Cancel
            </button>
            <button
              type="submit"
              disabled={loading || formData.teach_skills.length === 0 || formData.learn_skills.length === 0}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 font-semibold disabled:opacity-50 disabled:cursor-not-allowed"
            >
              {loading ? 'Updating...' : 'Update Profile'} <ArrowRight className="w-5 h-5 ml-2 inline" />
            </button>
          </div>
        </form>
      </div>
    );
  }

  // View Mode
  return (
    <div className="max-w-2xl mx-auto p-6">
      <div className="flex justify-between items-center mb-6">
        <div>
          <h1 className="text-3xl font-bold">Your Profile</h1>
          <p className="text-gray-600">Welcome back, {profileData?.user_full_name}!</p>
        </div>
        <button
          className="px-4 py-2 border border-gray-300 rounded-md text-sm font-medium text-gray-700 bg-white hover:bg-gray-50 flex items-center"
          onClick={handleEdit}
        >
          <Edit className="w-4 h-4 mr-2" />
          Edit Profile
        </button>
      </div>

      {/* Required Credits - View Mode */}
      <div className="mb-6 bg-white rounded-lg border shadow-md">
        <div className="px-6 py-4 border-b border-gray-200 bg-orange-50">
          <h3 className="text-lg font-semibold flex items-center">
            <Star className="w-5 h-5 mr-2 text-orange-600" />
            Session Price (Required Credits)
          </h3>
        </div>
        <div className="p-6">
          <p className="text-2xl font-bold text-orange-600">
            {profileData?.required_credits === 0 || !profileData?.required_credits ? (
              <span className="text-green-600">Free Sessions</span>
            ) : (
              `${profileData.required_credits} coins per session`
            )}
          </p>
          <p className="text-sm text-gray-600 mt-2">
            {profileData?.required_credits > 0 
              ? "Students will spend this many coins to book a session with you."
              : "You offer free mentoring — that's awesome! 🌟"}
          </p>
        </div>
      </div>

      {/* Skills You Can Teach */}
      <div className="mb-6 bg-white rounded-lg border shadow-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Skills You Can Teach</h3>
        </div>
        <div className="p-6">
          {!hasTeachSkills ? (
            <p className="text-gray-700">Not specified</p>
          ) : (
            <>
              <input
                type="search"
                placeholder="Search skills you can teach..."
                value={searchTeach}
                onChange={(e) => setSearchTeach(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mb-4"
              />
              <ul className="space-y-1">
                {filteredTeach.map((skill) => (
                  <li key={skill} className="text-gray-700 flex items-center">
                    <span className="inline-block bg-blue-100 text-blue-800 px-2 py-1 rounded-full text-sm mr-2">
                      {skill}
                    </span>
                    <span>Expertise ready to share</span>
                  </li>
                ))}
                {filteredTeach.length === 0 && searchTeach && (
                  <li className="text-gray-500 italic">No matching skills found</li>
                )}
              </ul>
            </>
          )}
        </div>
      </div>

      {/* Skills You Want to Learn */}
      <div className="mb-6 bg-white rounded-lg border shadow-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Skills You Want to Learn</h3>
        </div>
        <div className="p-6">
          {!hasLearnSkills ? (
            <p className="text-gray-700">Not specified</p>
          ) : (
            <>
              <input
                type="search"
                placeholder="Search skills you want to learn..."
                value={searchLearn}
                onChange={(e) => setSearchLearn(e.target.value)}
                className="w-full px-3 py-2 border border-gray-300 rounded-md shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 mb-4"
              />
              <ul className="space-y-1">
                {filteredLearn.map((skill) => (
                  <li key={skill} className="text-gray-700 flex items-center">
                    <span className="inline-block bg-green-100 text-green-800 px-2 py-1 rounded-full text-sm mr-2">
                      {skill}
                    </span>
                    <span>Quest for mastery</span>
                  </li>
                ))}
                {filteredLearn.length === 0 && searchLearn && (
                  <li className="text-gray-500 italic">No matching skills found</li>
                )}
              </ul>
            </>
          )}
        </div>
      </div>

      {/* Availability */}
      <div className="mb-6 bg-white rounded-lg border shadow-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">Availability</h3>
        </div>
        <div className="p-6">
          <p className="text-gray-700">{profileData?.availability || 'Not specified'}</p>
        </div>
      </div>

      {/* About Me */}
      <div className="bg-white rounded-lg border shadow-md">
        <div className="px-6 py-4 border-b border-gray-200">
          <h3 className="text-lg font-semibold">About Me</h3>
        </div>
        <div className="p-6">
          <p className="text-gray-700 whitespace-pre-wrap">{profileData?.about_me || 'Not specified'}</p>
        </div>
      </div>
    </div>
  );
};

export default ViewProfile;