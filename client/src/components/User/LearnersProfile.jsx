import React, { useState, useEffect } from 'react';
import { Maximize2, X, Send } from 'lucide-react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const truncateText = (text = '', maxWords = 20) => {
  if (!text) return 'No description available.';
  const words = text.trim().split(/\s+/);
  if (words.length <= maxWords) return text;
  return words.slice(0, maxWords).join(' ') + '...';
};

const LearnersProfile = () => {
  const { userId: currentUserId } = useParams();
  const userId = currentUserId || 1;

  const [learners, setLearners] = useState([]);
  const [inviteStatuses, setInviteStatuses] = useState({}); // { learner_id: { exists: true/false, is_accept: null/0/1 } }
  const [selectedLearner, setSelectedLearner] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Invite Modal
  const [showInviteModal, setShowInviteModal] = useState(false);
  const [selectedForInvite, setSelectedForInvite] = useState(null);
  const [notes, setNotes] = useState('');
  const [sending, setSending] = useState(false);
  const [inviteMsg, setInviteMsg] = useState('');

  useEffect(() => {
    const fetchData = async () => {
      try {
        setLoading(true);

        const response = await axios.get(`http://localhost:5000/profile/matches/${userId}`);
        let formatted = [];

        if (response.data.success && response.data.recommendedLearners?.length > 0) {
          formatted = response.data.recommendedLearners.map(m => ({
            profile_id: m.profile_id,
            user_id: m.user_id,
            full_name: m.full_name,
            about_me: m.about_me || 'No description available.',
            learn_skills: m.learn_skills || [],
            availability: m.availability || 'Not specified',
            email: m.email || 'Not available',
            required_credits: m.required_credits || 0
          }));
        }
        setLearners(formatted);

        // Fetch invite status for each learner
        const statusMap = {};
        for (const learner of formatted) {
          try {
            const res = await axios.get(`http://localhost:5000/profile/learner/invite/status/${userId}/${learner.user_id}`);
            statusMap[learner.user_id] = {
              exists: res.data.exists,
              is_accept: res.data.is_accept
            };
          } catch {
            statusMap[learner.user_id] = { exists: false, is_accept: null };
          }
        }
        setInviteStatuses(statusMap);

      } catch (err) {
        setError("Failed to load learners.");
      } finally {
        setLoading(false);
      }
    };

    fetchData();
  }, [userId]);

  const openInviteModal = (learner) => {
    setSelectedForInvite(learner);
    setNotes('');
    setInviteMsg('');
    setShowInviteModal(true);
  };

  const sendInvite = async () => {
    if (!selectedForInvite) return;
    setSending(true);

    try {
      const res = await axios.post('http://localhost:5000/profile/invite/learner', {
        user_id: userId,
        learner_id: selectedForInvite.user_id,
        notes: notes.trim()
      });

      if (res.data.success) {
        setInviteMsg('Invitation sent successfully!');
        setInviteStatuses(prev => ({
          ...prev,
          [selectedForInvite.user_id]: { exists: true, is_accept: null }
        }));
        setTimeout(() => {
          setShowInviteModal(false);
          setSelectedForInvite(null);
        }, 1500);
      }
    } catch (err) {
        setInviteMsg('Failed to send invite.');
      } finally {
        setSending(false);
      }
  };

  const getButtonConfig = (learnerId) => {
    const status = inviteStatuses[learnerId] || { exists: false, is_accept: null };

    if (!status.exists) {
      return { text: 'Invite to Teach', className: 'bg-blue-600 hover:bg-blue-700', disabled: false };
    }

    if (status.is_accept === null) {
      return { text: 'Invitation Sent', className: 'bg-gray-500 cursor-not-allowed', disabled: true };
    }
    if (status.is_accept === 1) {
      return { text: 'Connected', className: 'bg-emerald-600 cursor-default flex items-center justify-center gap-2', disabled: true, hasCheck: true };
    }
    if (status.is_accept === 0) {
      return { text: 'Denied', className: 'bg-red-600 cursor-not-allowed', disabled: true };
    }

    return { text: 'Invite to Teach', className: 'bg-blue-600 hover:bg-blue-700', disabled: false };
  };

  if (loading) return <div className="p-8 bg-gradient-to-br from-green-50 to-blue-50 min-h-screen flex items-center justify-center"><div className="text-2xl text-[#1b64a5] font-semibold">Loading learners...</div></div>;
  if (error) return <div className="p-8 bg-gradient-to-br from-green-50 to-blue-50 min-h-screen flex items-center justify-center text-red-600 text-xl">{error}</div>;

  return (
    <>
      <div className="p-8 bg-gradient-to-br from-green-50 to-blue-50 min-h-screen">
        <h1 className="text-4xl font-extrabold text-[#1b64a5] mb-10 text-center tracking-tight drop-shadow-md">
          Profiles
        </h1>

        {learners.length === 0 ? (
          <div className="text-center text-gray-600 text-xl mt-20">
            No learners found matching your teaching skills yet.
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
            {learners.map((learner) => {
              const btn = getButtonConfig(learner.user_id);

              return (
                <div
                  key={learner.profile_id}
                  onClick={() => setSelectedLearner(learner)}
                  className="relative bg-white rounded-2xl shadow-lg border border-green-200 hover:shadow-xl hover:scale-105 transition-all duration-300 p-6 flex flex-col cursor-pointer group h-full"
                >
                  <div className="absolute top-4 right-4 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-10">
                    <div className="bg-white/90 backdrop-blur-sm rounded-full p-2 shadow-md">
                      <Maximize2 className="w-5 h-5 text-[#1b64a5]" />
                    </div>
                  </div>

                  <div className="flex justify-center mb-5">
                    <div className="w-20 h-20 rounded-full bg-gradient-to-tr from-green-500 to-[#1b64a5] flex items-center justify-center text-white font-bold text-3xl ring-4 ring-green-200 shadow-inner">
                      {learner.full_name.charAt(0).toUpperCase()}
                    </div>
                  </div>

                  <h3 className="text-xl font-semibold text-gray-900 text-center mb-3">{learner.full_name}</h3>

                  <p className="text-sm text-gray-600 text-center leading-relaxed flex-1 overflow-hidden">
                    <span className="block line-clamp-3">{truncateText(learner.about_me, 22)}</span>
                  </p>

                  <div className="flex justify-center items-center my-5 gap-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <svg key={i} className={`w-5 h-5 ${i < 4 ? 'text-green-500' : 'text-gray-300'}`} fill="currentColor" viewBox="0 0 20 20">
                          <path d="M10 15l-5.5 3 1.5-5.5L1 8h5.5L10 2l3.5 6H19l-4.5 4.5L16 18z" />
                        </svg>
                      ))}
                    </div>
                    <span className="text-sm text-gray-600 font-medium">4.8</span>
                  </div>

                  <button
                    onClick={(e) => {
                      e.stopPropagation();
                      if (!btn.disabled) openInviteModal(learner);
                    }}
                    disabled={btn.disabled}
                    className={`w-full mt-auto text-white font-semibold py-3 rounded-lg transition-all shadow active:scale-95 ${btn.className}`}
                  >
                    {btn.hasCheck ? (
                      <>
                        <svg className="w-5 h-5 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                          <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                        </svg>
                        {btn.text}
                      </>
                    ) : btn.text}
                  </button>
                </div>
              );
            })}
          </div>
        )}
      </div>

      {/* Real Profile Side Panel */}
      {selectedLearner && (
        <>
          <div className="fixed inset-0 bg-black/40 backdrop-blur-sm z-40" onClick={() => setSelectedLearner(null)} />
          <div className="fixed inset-y-0 left-0 w-full max-w-xl bg-white shadow-2xl z-50 animate-slideInLeft overflow-y-auto">
            <div className="p-8">
              <button onClick={() => setSelectedLearner(null)} className="absolute top-6 right-6 p-2 rounded-full bg-gray-100 hover:bg-gray-200 z-10">
                <X className="w-6 h-6 text-gray-600" />
              </button>

              <div className="flex justify-center mb-6">
                <div className="w-32 h-32 rounded-full bg-gradient-to-tr from-green-500 to-[#1b64a5] flex items-center justify-center text-white font-bold text-5xl ring-8 ring-green-100 shadow-xl">
                  {selectedLearner.full_name.charAt(0).toUpperCase()}
                </div>
              </div>

              <h2 className="text-3xl font-bold text-center text-gray-900 mb-2">{selectedLearner.full_name}</h2>
              <p className="text-center text-gray-600 mb-8 text-lg leading-relaxed">{selectedLearner.about_me}</p>

              <div className="space-y-6 text-gray-700">
                <div>
                  <h3 className="font-semibold text-[#1b64a5] mb-3">Wants to Learn</h3>
                  <div className="flex flex-wrap gap-2">
                    {selectedLearner.learn_skills?.length > 0 ? selectedLearner.learn_skills.map((skill) => (
                      <span key={skill.skill_id} className="px-4 py-2 bg-green-100 text-green-800 rounded-full text-sm font-medium border border-green-300">
                        {skill.skill_name}
                      </span>
                    )) : <span className="text-gray-500">No skills specified</span>}
                  </div>
                </div>

                <div>
                  <h3 className="font-semibold text-[#1b64a5] mb-2">Availability</h3>
                  <p className="text-lg">{selectedLearner.availability}</p>
                </div>

                <div>
                  <h3 className="font-semibold text-[#1b64a5] mb-2">Email</h3>
                  <p className="text-lg text-blue-600 break-all">{selectedLearner.email}</p>
                </div>
              </div>

              <div className="mt-10">
                {(() => {
                  const btn = getButtonConfig(selectedLearner.user_id);
                  return (
                    <button
                      onClick={() => !btn.disabled && openInviteModal(selectedLearner)}
                      disabled={btn.disabled}
                      className={`w-full text-white font-bold py-4 rounded-xl transition-all shadow-lg active:scale-95 ${btn.className}`}
                    >
                      {btn.hasCheck ? (
                        <>
                          <svg className="w-6 h-6 inline mr-2" fill="currentColor" viewBox="0 0 20 20">
                            <path fillRule="evenodd" d="M10 18a8 8 0 100-16 8 8 0 000 16zm3.707-9.293a1 1 0 00-1.414-1.414L9 10.586 7.707 9.293a1 1 0 00-1.414 1.414l2 2a1 1 0 001.414 0l4-4z" clipRule="evenodd" />
                          </svg>
                          {btn.text}
                        </>
                      ) : btn.text}
                    </button>
                  );
                })()}
              </div>
            </div>
          </div>
        </>
      )}

      {/* Invite Modal */}
      {showInviteModal && (
        <div className="fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-8 relative">
            <button onClick={() => setShowInviteModal(false)} className="absolute top-4 right-4 p-2 hover:bg-gray-100 rounded-full">
              <X className="w-5 h-5" />
            </button>
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Invite to Teach</h2>
            <p className="text-gray-600 mb-6">To: <span className="font-semibold">{selectedForInvite?.full_name}</span></p>
            <textarea value={notes} onChange={(e) => setNotes(e.target.value)} placeholder="Add a personal note (optional)" rows="5" className="w-full p-4 border border-gray-300 rounded-lg focus:ring-2 focus:ring-blue-500 outline-none resize-none" />
            {inviteMsg && <p className={`mt-4 text-center font-semibold ${inviteMsg.includes('success') ? 'text-green-600' : 'text-red-600'}`}>{inviteMsg}</p>}
            <button onClick={sendInvite} disabled={sending} className="mt-6 w-full bg-blue-600 text-white font-bold py-4 rounded-xl hover:bg-blue-700 disabled:opacity-70 flex items-center justify-center gap-2 transition-all">
              {sending ? 'Sending...' : <><Send className="w-5 h-5" /> Send Invitation</>}
            </button>
          </div>
        </div>
      )}

      <style jsx>{`
        @keyframes slideInLeft { from { transform: translateX(-100%); } to { transform: translateX(0); } }
        .animate-slideInLeft { animation: slideInLeft 0.45s cubic-bezier(0.25, 0.8, 0.25, 1) forwards; }
        .line-clamp-3 { display: -webkit-box; -webkit-line-clamp: 3; -webkit-box-orient: vertical; overflow: hidden; text-overflow: ellipsis; }
      `}</style>
    </>
  );
};

export default LearnersProfile;