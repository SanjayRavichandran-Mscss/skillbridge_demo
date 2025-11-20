import React, { useState, useEffect } from 'react';
import { Bell, Clock, Mail, Check, X as CloseIcon, User } from 'lucide-react';
import axios from 'axios';
import { useParams } from 'react-router-dom';
import Swal from 'sweetalert2';

const Notifications = () => {
  const { userId: currentUserId } = useParams();
  const userId = currentUserId || 1;

  const [mentorInvites, setMentorInvites] = useState([]);   // You are learner
  const [learnerInvites, setLearnerInvites] = useState([]); // You are mentor
  const [loading, setLoading] = useState(true);
  const [selectedNotificationId, setSelectedNotificationId] = useState(null);
  const [activeTab, setActiveTab] = useState('mentors');

  useEffect(() => {
    const fetchAllInvites = async () => {
      try {
        setLoading(true);

        const [mentorRes, learnerRes] = await Promise.all([
          axios.get(`http://localhost:5000/profile/learner/invites/received/${userId}`),
          axios.get(`http://localhost:5000/profile/mentor/invites/received/${userId}`)
        ]);

        setMentorInvites(mentorRes.data.receivedInvitesFromMEntors || []);
        setLearnerInvites(learnerRes.data.receivedInvitesFromLearners || []);

      } catch (err) {
        console.error("Failed to load notifications:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchAllInvites();
  }, [userId]);

  const handleAccept = async (inviteId, isMentorTab) => {
    const endpoint = isMentorTab 
      ? 'http://localhost:5000/profile/invite/learner/status' 
      : 'http://localhost:5000/profile/invite/mentor/status';

    try {
      await axios.post(endpoint, { invite_id: inviteId, is_accept: 1 });
      if (isMentorTab) {
        setMentorInvites(prev => prev.map(n => n.id === inviteId ? { ...n, is_accept: 1 } : n));
      } else {
        setLearnerInvites(prev => prev.map(n => n.id === inviteId ? { ...n, is_accept: 1 } : n));
      }
      Swal.fire('Accepted!', 'Invitation accepted successfully.', 'success');
    } catch (err) {
      Swal.fire('Error', 'Failed to accept invitation.', 'error');
    }
  };

  const handleDeny = async (inviteId, isMentorTab) => {
    const result = await Swal.fire({
      title: 'Deny Invitation?',
      text: "Are you sure you want to deny this invitation?",
      icon: 'warning',
      showCancelButton: true,
      confirmButtonText: 'Yes, deny',
      cancelButtonText: 'Cancel'
    });

    if (result.isConfirmed) {
      const endpoint = isMentorTab 
        ? 'http://localhost:5000/profile/invite/learner/status' 
        : 'http://localhost:5000/profile/invite/mentor/status';

      try {
        await axios.post(endpoint, { invite_id: inviteId, is_accept: 0 });
        if (isMentorTab) {
          setMentorInvites(prev => prev.map(n => n.id === inviteId ? { ...n, is_accept: 0 } : n));
        } else {
          setLearnerInvites(prev => prev.map(n => n.id === inviteId ? { ...n, is_accept: 0 } : n));
        }
        Swal.fire('Denied', 'Invitation has been denied.', 'info');
      } catch (err) {
        Swal.fire('Error', 'Failed to deny invitation.', 'error');
      }
    }
  };

  const notifications = activeTab === 'mentors' ? mentorInvites : learnerInvites;
  const count = notifications.length;

  if (loading) return <div className="w-full h-full flex items-center justify-center text-lg text-gray-600">Loading...</div>;

  return (
    <div className="w-full h-full flex flex-col">
      <div className="flex-0 p-4 border-b border-gray-200">
        <h2 className="text-xl font-bold text-gray-900 flex items-center">
          <Bell className="w-5 h-5 mr-2 text-blue-600" />
          Notifications
        </h2>
        <p className="text-sm text-gray-600 mt-1">
          {count > 0 ? `You have ${count} invitation${count > 1 ? 's' : ''}` : 'No invitations yet'}
        </p>
      </div>

      <div className="flex border-b border-gray-200">
        <button onClick={() => setActiveTab('mentors')} className={`flex-1 py-2 px-4 text-sm font-medium transition-colors ${activeTab === 'mentors' ? 'border-b-2 border-blue-500 text-blue-600' : 'text-gray-500 hover:text-gray-700'}`}>
          From Mentors ({mentorInvites.length})
        </button>
        <button onClick={() => setActiveTab('learners')} className={`flex-1 py-2 px-4 text-sm font-medium transition-colors ${activeTab === 'learners' ? 'border-b-2 border-green-500 text-green-600' : 'text-gray-500 hover:text-gray-700'}`}>
          From Learners ({learnerInvites.length})
        </button>
      </div>

      <div className="flex-1 overflow-y-auto p-4 space-y-4">
        {count === 0 ? (
          <div className="text-center text-gray-500 mt-10">
            No {activeTab === 'mentors' ? 'mentor' : 'learner'} invitations.
          </div>
        ) : (
          notifications.map((notif) => {
            const isFromMentor = activeTab === 'mentors';
            const personName = isFromMentor ? notif.mentor_name : notif.learner_name;
            const personEmail = isFromMentor ? notif.mentor_email : notif.learner_email;
            const status = notif.is_accept === 1 ? 'accepted' : notif.is_accept === 0 ? 'denied' : 'pending';

            return (
              <div key={notif.id} className="p-5 rounded-xl border border-purple-200 bg-purple-50 shadow-sm hover:shadow-md transition-shadow">
                <p className="font-semibold text-purple-900">
                  {personName} wants to {isFromMentor ? 'teach you' : 'learn from you'}
                </p>
                <p className="text-sm text-gray-700 mt-2 break-words whitespace-pre-wrap">
                  {notif.notes || "No message provided"}
                </p>

                <div className="mt-3 flex flex-wrap items-center gap-4 text-sm text-gray-600">
                  <div className="flex items-center">
                    <Mail className="w-4 h-4 mr-2" />
                    {personEmail}
                  </div>

                  {isFromMentor && (
                    <div className="flex items-center font-medium text-yellow-700 bg-yellow-100 px-3 py-1 rounded-full text-xs">
                      {notif.consumed_credits} credits/hour
                    </div>
                  )}

                  <div className="flex items-center text-xs text-gray-500">
                    <Clock className="w-3 h-3 mr-1" />
                    {notif.created_at}
                  </div>
                </div>

                <div className="flex flex-wrap gap-2 mt-4">
                  {status === 'pending' && (
                    <>
                      <button
                        onClick={() => handleAccept(notif.id, isFromMentor)}
                        className="px-4 py-2 text-sm font-medium bg-green-600 text-white rounded-lg hover:bg-green-700 transition-colors"
                      >
                        Accept
                      </button>
                      <button
                        onClick={() => handleDeny(notif.id, isFromMentor)}
                        className="px-4 py-2 text-sm font-medium bg-red-500 text-white rounded-lg hover:bg-red-600 transition-colors"
                      >
                        Deny
                      </button>
                    </>
                  )}
                  {status === 'accepted' && (
                    <span className="px-4 py-2 text-sm font-bold text-green-700 bg-green-100 rounded-lg">
                      ✓ Accepted
                    </span>
                  )}
                  {status === 'denied' && (
                    <span className="px-4 py-2 text-sm font-bold text-red-700 bg-red-100 rounded-lg">
                      ✗ Denied
                    </span>
                  )}

                  <button
                    onClick={() => setSelectedNotificationId(notif.id)}
                    className="px-4 py-2 text-sm font-medium text-blue-600 hover:text-blue-800 rounded-lg hover:bg-blue-50 transition-colors"
                  >
                    View Profile
                  </button>
                </div>
              </div>
            );
          })
        )}
      </div>

      {/* Profile Modal */}
      {selectedNotificationId && (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/50 backdrop-blur-sm">
          <div className="bg-white rounded-xl shadow-2xl max-w-md w-full max-h-[80vh] overflow-y-auto">
            <div className="flex justify-between items-center p-4 border-b">
              <h3 className="text-lg font-bold">Profile</h3>
              <button onClick={() => setSelectedNotificationId(null)} className="p-1 hover:bg-gray-100 rounded-full">
                <CloseIcon className="w-5 h-5" />
              </button>
            </div>
            {(() => {
              const notif = notifications.find(n => n.id === selectedNotificationId);
              if (!notif) return null;
              const isFromMentor = activeTab === 'mentors';
              const name = isFromMentor ? notif.mentor_name : notif.learner_name;
              const email = isFromMentor ? notif.mentor_email : notif.learner_email;

              return (
                <div className="p-6 space-y-5 text-center">
                  <div className="w-24 h-24 mx-auto rounded-full bg-gradient-to-r from-purple-500 to-blue-600 flex items-center justify-center text-white text-3xl font-bold shadow-lg">
                    {name.charAt(0).toUpperCase()}
                  </div>
                  <h4 className="text-2xl font-bold">{name}</h4>
                  <p className="text-sm text-gray-600">Wants to {isFromMentor ? 'teach you' : 'learn from you'}</p>
                  <div className="p-3 bg-gray-50 rounded-lg text-left">
                    <div className="flex items-center gap-3">
                      <Mail className="w-5 h-5 text-gray-500" />
                      <span className="text-sm">{email}</span>
                    </div>
                  </div>
                  {notif.notes && (
                    <div className="p-4 bg-purple-50 rounded-lg text-left">
                      <p className="text-sm font-medium text-purple-900 mb-1">Message</p>
                      <p className="text-sm text-gray-700 whitespace-pre-wrap">{notif.notes}</p>
                    </div>
                  )}
                  <button onClick={() => setSelectedNotificationId(null)} className="w-full bg-gray-300 py-3 rounded-lg hover:bg-gray-400">
                    Close
                  </button>
                </div>
              );
            })()}
          </div>
        </div>
      )}
    </div>
  );
};

export default Notifications;