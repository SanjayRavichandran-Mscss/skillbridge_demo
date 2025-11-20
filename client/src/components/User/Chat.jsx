// components/User/Chat.jsx
import React, { useState, useEffect, useRef } from 'react';
import { Send, Paperclip, Smile, ArrowLeft } from 'lucide-react';
import axios from 'axios';

const Chat = ({ currentUserId, partnerId, isMentor }) => {
  const [messages, setMessages] = useState([]);
  const [newMessage, setNewMessage] = useState('');
  const [partnerName, setPartnerName] = useState('Loading...');
  const [loading, setLoading] = useState(true);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  // Fetch partner name
  useEffect(() => {
    const fetchPartner = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/profile/user/${partnerId}`);
        if (res.data.success) {
          setPartnerName(res.data.profile.user_full_name || 'User');
        }
      } catch (err) {
        setPartnerName('User');
      }
    };
    fetchPartner();
  }, [partnerId]);

  // Fetch messages + poll every 3 seconds
  useEffect(() => {
    const fetchMessages = async () => {
      try {
        const res = await axios.get(`http://localhost:5000/interaction/history/${currentUserId}/${partnerId}`);
        if (res.data.success) {
          setMessages(res.data.messages || []);
        }
      } catch (err) {
        console.error("Error loading chat:", err);
      } finally {
        setLoading(false);
      }
    };

    fetchMessages();
    const interval = setInterval(fetchMessages, 3000);
    return () => clearInterval(interval);
  }, [currentUserId, partnerId]);

  const sendMessage = async () => {
    if (!newMessage.trim()) return;

    const tempId = Date.now();
    const optimistic = {
      id: tempId,
      from_user_id: currentUserId,
      message: newMessage,
      created_at: new Date().toISOString()
    };

    setMessages(prev => [...prev, optimistic]);
    const text = newMessage;
    setNewMessage('');

    try {
      await axios.post('http://localhost:5000/interaction/send', {
        from_user_id: currentUserId,
        to_user_id: partnerId,
        message: text
      });
    } catch (err) {
      setMessages(prev => prev.filter(m => m.id !== tempId));
      alert("Failed to send message");
    }
  };

  if (loading) {
    return (
      <div className="h-full flex items-center justify-center bg-gradient-to-br from-indigo-50 to-purple-50">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-4 border-indigo-600"></div>
          <p className="mt-4 text-gray-600">Loading messages...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col h-full bg-gradient-to-br from-indigo-50 via-white to-purple-50">
      {/* Chat Header */}
      <div className="bg-white shadow-md border-b border-gray-200 px-6 py-4">
        <div className="flex items-center gap-4">
          <div className="w-12 h-12 bg-gradient-to-br from-indigo-500 to-purple-600 rounded-full flex items-center justify-center text-white font-bold text-xl shadow-lg">
            {partnerName.charAt(0).toUpperCase()}
          </div>
          <div>
            <h3 className="font-bold text-gray-900 text-lg">{partnerName}</h3>
            <p className="text-sm text-green-600 font-medium">● Online</p>
          </div>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 overflow-y-auto p-6 space-y-6">
        {messages.length === 0 ? (
          <div className="text-center text-gray-500 py-20">
            <div className="bg-gray-200 border-2 border-dashed rounded-xl w-24 h-24 mx-auto mb-4" />
            <p className="text-lg font-medium">No messages yet</p>
            <p className="text-sm">Start the conversation with {partnerName.split(' ')[0]}!</p>
          </div>
        ) : (
          messages.map((msg) => {
            const isMe = msg.from_user_id === currentUserId;
            return (
              <div key={msg.id} className={`flex ${isMe ? 'justify-end' : 'justify-start'}`}>
                <div className={`max-w-md ${isMe ? 'order-2' : ''}`}>
                  <div className={`px-5 py-4 rounded-3xl shadow-lg ${
                    isMe
                      ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white rounded-tr-none'
                      : 'bg-white border border-gray-200 text-gray-800 rounded-tl-none'
                  }`}>
                    <p className="text-base leading-relaxed">{msg.message}</p>
                    <p className={`text-xs mt-2 ${isMe ? 'text-white/80' : 'text-gray-500'} text-right`}>
                      {new Date(msg.created_at).toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })}
                    </p>
                  </div>
                </div>
              </div>
            );
          })
        )}
        <div ref={messagesEndRef} />
      </div>

      {/* Input */}
      <div className="bg-white border-t border-gray-200 p-4">
        <div className="flex items-center gap-3 max-w-4xl mx-auto">
          <button className="text-gray-500 hover:text-indigo-600 transition">
            <Smile className="w-6 h-6" />
          </button>
          <button className="text-gray-500 hover:text-indigo-600 transition">
            <Paperclip className="w-6 h-6" />
          </button>

          <input
            type="text"
            value={newMessage}
            onChange={(e) => setNewMessage(e.target.value)}
            onKeyDown={(e) => e.key === 'Enter' && !e.shiftKey && (e.preventDefault(), sendMessage())}
            placeholder={`Message ${partnerName.split(' ')[0]}...`}
            className="flex-1 px-5 py-3 bg-gray-100 rounded-full focus:outline-none focus:ring-2 focus:ring-indigo-500 transition"
          />

          <button
            onClick={sendMessage}
            disabled={!newMessage.trim()}
            className={`p-3 rounded-full transition-all duration-200 ${
              newMessage.trim()
                ? 'bg-gradient-to-r from-indigo-600 to-purple-600 text-white shadow-lg hover:shadow-xl transform hover:scale-110'
                : 'bg-gray-300 text-gray-500 cursor-not-allowed'
            }`}
          >
            <Send className="w-6 h-6" />
          </button>
        </div>
      </div>
    </div>
  );
};

export default Chat;