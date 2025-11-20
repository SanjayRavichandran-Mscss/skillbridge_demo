// components/User/BookSession.jsx - FINAL PERFECT VERSION
import React, { useState, useEffect } from 'react';
import { useParams, useNavigate } from 'react-router-dom';
import { Calendar, Clock, ArrowLeft, Star, UserCheck, Coins } from 'lucide-react';
import axios from 'axios';
import { format, addDays, startOfWeek, isSameDay, isToday } from 'date-fns';

const BookSession = () => {
  const { userId, learnerId } = useParams();
  const navigate = useNavigate();
  const currentUserId = parseInt(userId);
  const partnerId = parseInt(learnerId);

  const [partner, setPartner] = useState(null);
  const [isMentor, setIsMentor] = useState(false);
  const [selectedDate, setSelectedDate] = useState(new Date());
  const [selectedSlot, setSelectedSlot] = useState(null);
  const [availableSlots, setAvailableSlots] = useState([]);
  const [loading, setLoading] = useState(true);
  const [booking, setBooking] = useState(false);

  useEffect(() => {
    const load = async () => {
      try {
        const partnerRes = await axios.get(`http://localhost:5000/profile/user/${partnerId}`);
        if (partnerRes.data.success) setPartner(partnerRes.data.profile);

        const learnersRes = await axios.get(`http://localhost:5000/profile/my-learners/${currentUserId}`).catch(() => ({ data: {} }));
        const isMyLearner = learnersRes.data.learners?.some(l => l.learner_id === partnerId);
        setIsMentor(isMyLearner);

        const availabilityFor = isMyLearner ? currentUserId : partnerId;
        const slotsRes = await axios.get(`http://localhost:5000/interaction/availability/${availabilityFor}`);
        if (slotsRes.data.success) setAvailableSlots(slotsRes.data.slots || []);
      } catch (err) {
        console.error(err);
      } finally {
        setLoading(false);
      }
    };
    load();
  }, [currentUserId, partnerId]);

  const getSlotsForDate = (date) => {
    const dateStr = format(date, 'yyyy-MM-dd');
    const day = availableSlots.find(d => d.date === dateStr);
    return day ? day.available_slots : [];
  };

  const handleBook = async () => {
    if (!selectedSlot) return;
    setBooking(true);
    try {
      const payload = isMentor
        ? { learner_id: partnerId, mentor_id: currentUserId }
        : { learner_id: currentUserId, mentor_id: partnerId };

      const res = await axios.post('http://localhost:5000/interaction/book', {
        ...payload,
        date: selectedSlot.date,
        time: selectedSlot.time
      });

      if (res.data.success) {
        alert('Session booked successfully! 🎉');
        navigate(-1);
      }
    } catch (err) {
      alert(err.response?.data?.message || "Booking failed");
    } finally {
      setBooking(false);
    }
  };

  if (loading) return <div className="h-screen flex items-center justify-center"><div className="animate-spin rounded-full h-16 w-16 border-b-4 border-indigo-600"></div></div>;
  if (!partner) return <div className="text-center py-20 text-3xl text-red-600 font-bold">User Not Found</div>;

  const weekStart = startOfWeek(new Date(), { weekStartsOn: 1 });
  const dates = Array.from({ length: 7 }, (_, i) => addDays(weekStart, i));

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-50 via-purple-50 to-pink-50">
      {/* Elegant Header */}
      <div className="bg-white shadow-2xl border-b border-gray-200 sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-6 flex items-center justify-between">
          <button onClick={() => navigate(-1)} className="text-indigo-600 hover:text-indigo-800 transition">
            <ArrowLeft className="w-10 h-10" />
          </button>
          <div className="text-center">
            <h1 className="text-3xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-indigo-600 to-purple-600">
              {isMentor ? 'Schedule with Your Learner' : 'Book Session with Your Mentor'}
            </h1>
            <p className="text-2xl font-bold text-gray-800 mt-2">{partner.user_full_name}</p>
          </div>
          <div className="w-10" />
        </div>
      </div>

      <div className="max-w-5xl mx-auto p-8 space-y-10">
        {/* Hero Card */}
        <div className="bg-white rounded-3xl shadow-2xl overflow-hidden border border-gray-100">
          <div className="bg-gradient-to-r from-indigo-600 to-purple-700 p-10 text-white">
            <div className="flex items-center gap-8">
              <div className="relative">
                <div className="w-32 h-32 bg-white/20 backdrop-blur rounded-full flex items-center justify-center text-6xl font-bold shadow-2xl">
                  {partner.user_full_name.charAt(0).toUpperCase()}
                </div>
                <div className="absolute bottom-2 right-2 w-10 h-10 bg-green-400 rounded-full border-4 border-white animate-pulse"></div>
              </div>
              <div>
                <h2 className="text-4xl font-extrabold">{partner.user_full_name}</h2>
                <p className="text-xl opacity-90 mt-2 flex items-center gap-3">
                  <UserCheck className="w-6 h-6" />
                  {isMentor ? 'Your Dedicated Learner' : 'Your Expert Mentor'}
                </p>
                <div className="flex items-center gap-6 mt-4 text-2xl">
                  <div className="flex items-center gap-2">
                    <Star className="w-8 h-8 text-yellow-400 fill-current" />
                    <span className="font-bold">5.0</span>
                  </div>
                  {isMentor ? (
                    <div className="bg-green-500/30 px-6 py-3 rounded-full font-bold text-xl">
                      Free Session for You
                    </div>
                  ) : (
                    <div className="flex items-center gap-3 bg-white/20 px-6 py-3 rounded-full">
                      <Coins className="w-8 h-8 text-yellow-300" />
                      <span className="font-bold text-2xl">{partner.required_credits || 0} coins/hour</span>
                    </div>
                  )}
                </div>
              </div>
            </div>
          </div>

          <div className="p-10 bg-gray-50">
            <p className="text-xl text-gray-700 leading-relaxed">
              {isMentor 
                ? `Ready to guide ${partner.user_full_name.split(' ')[0]} on their learning journey. Your expertise will help them grow!`
                : `${partner.user_full_name.split(' ')[0]} is ready to help you master new skills. Choose a time that works for you!`
              }
            </p>
          </div>
        </div>

        {/* Date Selection */}
        <div className="bg-white rounded-3xl shadow-2xl p-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-4">
            <Calendar className="w-8 h-8 text-indigo-600" />
            Select Date
          </h3>
          <div className="grid grid-cols-7 gap-6">
            {dates.map((date, i) => {
              const slots = getSlotsForDate(date);
              const hasSlots = slots.length > 0;
              const isSelected = isSameDay(date, selectedDate);

              return (
                <button
                  key={i}
                  onClick={() => hasSlots && setSelectedDate(date)}
                  disabled={!hasSlots}
                  className={`p-6 rounded-3xl transition-all duration-300 ${
                    isSelected
                      ? 'bg-gradient-to-br from-indigo-600 to-purple-700 text-white shadow-2xl scale-110'
                      : hasSlots
                      ? 'bg-gray-100 hover:bg-indigo-100 hover:shadow-xl border-2 border-transparent'
                      : 'bg-gray-50 text-gray-400 cursor-not-allowed'
                  }`}
                >
                  <p className="text-sm font-semibold opacity-80">{format(date, 'EEE')}</p>
                  <p className="text-4xl font-extrabold mt-2">{format(date, 'd')}</p>
                  <p className="text-sm mt-2">{format(date, 'MMM')}</p>
                  {isToday(date) && <p className="text-xs mt-2 font-bold bg-yellow-400 text-yellow-900 px-3 py-1 rounded-full">Today</p>}
                </button>
              );
            })}
          </div>
        </div>

        {/* Time Slots */}
        <div className="bg-white rounded-3xl shadow-2xl p-10">
          <h3 className="text-2xl font-bold text-gray-900 mb-8 flex items-center gap-4">
            <Clock className="w-8 h-8 text-indigo-600" />
            Available Times
          </h3>
          <p className="text-xl text-gray-700 mb-8 text-center font-medium">
            {format(selectedDate, 'EEEE, MMMM d, yyyy')}
          </p>

          {getSlotsForDate(selectedDate).length === 0 ? (
            <div className="text-center py-20">
              <div className="bg-gray-200 border-2 border-dashed rounded-3xl w-32 h-32 mx-auto mb-6" />
              <p className="text-2xl text-gray-500">No available slots on this date</p>
              <p className="text-gray-600 mt-4">Try another day!</p>
            </div>
          ) : (
            <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6">
              {getSlotsForDate(selectedDate).map((slot, i) => (
                <button
                  key={i}
                  onClick={() => setSelectedSlot(slot)}
                  className={`p-8 rounded-3xl border-4 transition-all duration-300 shadow-xl ${
                    selectedSlot?.time === slot.time
                      ? 'bg-gradient-to-br from-indigo-600 to-purple-700 text-white border-indigo-800 scale-105'
                      : 'bg-gray-50 border-gray-300 hover:border-indigo-500 hover:bg-indigo-50'
                  }`}
                >
                  <p className="text-3xl font-extrabold">{slot.time}</p>
                  <p className="text-lg mt-3 opacity-90">1 hour session</p>
                  {selectedSlot?.time === slot.time && (
                    <p className="mt-4 text-sm font-bold bg-white/20 rounded-full py-2">Selected ✓</p>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Book Button */}
        <div className="fixed bottom-0 left-0 right-0 bg-white border-t-4 border-indigo-600 shadow-2xl p-6">
          <div className="max-w-4xl mx-auto">
            <button
              onClick={handleBook}
              disabled={!selectedSlot || booking}
              className={`w-full py-6 rounded-3xl font-extrabold text-2xl transition-all shadow-2xl flex items-center justify-center gap-4 ${
                selectedSlot && !booking
                  ? 'bg-gradient-to-r from-indigo-600 to-purple-700 text-white hover:shadow-3xl transform hover:scale-105'
                  : 'bg-gray-300 text-gray-600 cursor-not-allowed'
              }`}
            >
              {booking ? (
                'Booking Session...'
              ) : selectedSlot ? (
                <>
                  Confirm & Book Session
                  {!isMentor && partner.required_credits > 0 && (
                    <span className="ml-4 bg-yellow-400 text-yellow-900 px-6 py-2 rounded-full font-bold">
                      {partner.required_credits} coins
                    </span>
                  )}
                  {isMentor && <span className="ml-4 bg-green-500 text-white px-6 py-2 rounded-full font-bold">FREE</span>}
                </>
              ) : (
                'Please Select Date & Time'
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default BookSession;