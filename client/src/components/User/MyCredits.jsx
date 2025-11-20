import React, { useState, useEffect } from 'react';
import { Coins, TrendingUp, Crown, Loader2, ArrowUpRight, ArrowDownRight } from 'lucide-react';
import axios from 'axios';
import { useParams } from 'react-router-dom';

const MyCredits = () => {
  const { userId: currentUserId } = useParams();
  const userId = currentUserId || 1;

  const [data, setData] = useState(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  useEffect(() => {
    const fetchCredits = async () => {
      try {
        setLoading(true);
        const res = await axios.get(`http://localhost:5000/profile/my-credits/${userId}`);

        if (res.data.success) {
          setData(res.data);
        } else {
          setError('Failed to load credits');
        }
      } catch (err) {
        setError('Unable to connect');
      } finally {
        setLoading(false);
      }
    };

    fetchCredits();
  }, [userId]);

  if (loading) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center">
        <Loader2 className="w-12 h-12 text-blue-600 animate-spin mx-auto mb-4" />
        <p className="text-gray-600 text-lg">Loading your credits...</p>
      </div>
    </div>
  );

  if (error || !data) return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 flex items-center justify-center">
      <div className="text-center bg-white p-8 rounded-2xl shadow-xl">
        <p className="text-red-600 text-xl font-semibold">{error}</p>
        <button onClick={() => window.location.reload()} className="mt-4 px-6 py-3 bg-blue-600 text-white rounded-xl hover:bg-blue-700">
          Retry
        </button>
      </div>
    </div>
  );

  const { my_credits, base_credits, total_deducted, total_earned, history } = data;
  const level = Math.floor(my_credits / 1000) + 1;
  const progress = ((my_credits % 1000) / 1000) * 100;
  const nextLevelCredits = 1000 - (my_credits % 1000);

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 py-8 px-4">
      <div className="max-w-4xl mx-auto">
        <div className="flex items-center justify-between mb-8">
          <h1 className="text-4xl font-bold text-gray-900">My Credits</h1>
          <button className="p-3 bg-blue-600 text-white rounded-full hover:bg-blue-700 shadow-lg">
            <TrendingUp className="w-6 h-6" />
          </button>
        </div>

        {/* Main Card */}
        <div className="bg-white rounded-2xl shadow-2xl p-8 mb-6 border border-blue-100">
          <div className="flex items-center justify-between mb-8">
            <div className="flex items-center space-x-6">
              <div className="relative">
                <div className="w-24 h-24 bg-gradient-to-br from-yellow-400 to-orange-500 rounded-full flex items-center justify-center shadow-2xl">
                  <Coins className="w-12 h-12 text-white" />
                </div>
                {level > 1 && <Crown className="absolute -top-3 -right-3 w-10 h-10 text-yellow-500 animate-pulse" />}
              </div>
              <div>
                <p className="text-xl font-medium text-gray-600">Available Credits</p>
                <p className="text-6xl font-extrabold text-transparent bg-clip-text bg-gradient-to-r from-blue-600 to-indigo-700">
                  {my_credits.toLocaleString()}
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-3xl font-bold text-gray-800">Level {level}</p>
              <p className="text-lg text-gray-600">{level >= 5 ? 'Legend' : level >= 3 ? 'Expert' : 'Rising Star'}</p>
            </div>
          </div>

          {/* Stats */}
          <div className="grid grid-cols-3 gap-6 mb-8 text-center">
            <div className="bg-green-50 p-4 rounded-xl">
              <ArrowUpRight className="w-8 h-8 text-green-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-green-700">+{total_earned}</p>
              <p className="text-sm text-gray-600">Earned</p>
            </div>
            <div className="bg-red-50 p-4 rounded-xl">
              <ArrowDownRight className="w-8 h-8 text-red-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-red-700">-{total_deducted}</p>
              <p className="text-sm text-gray-600">Spent</p>
            </div>
            <div className="bg-blue-50 p-4 rounded-xl">
              <Coins className="w-8 h-8 text-blue-600 mx-auto mb-2" />
              <p className="text-2xl font-bold text-blue-700">{base_credits}</p>
              <p className="text-sm text-gray-600">Base</p>
            </div>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex justify-between text-sm font-bold mb-2">
              <span>Level {level} → {level + 1}</span>
              <span>{progress.toFixed(0)}%</span>
            </div>
            <div className="w-full bg-gray-200 rounded-full h-5 overflow-hidden">
              <div 
                className="bg-gradient-to-r from-blue-500 to-purple-600 h-full rounded-full transition-all duration-1000 relative overflow-hidden"
                style={{ width: `${progress}%` }}
              >
                <div className="absolute inset-0 bg-white opacity-30 animate-shine"></div>
              </div>
            </div>
            <p className="text-center mt-3 text-gray-600 font-medium">
              {nextLevelCredits <= 0 ? 'Max level!' : `${nextLevelCredits} more to Level ${level + 1}`}
            </p>
          </div>
        </div>

        {/* History */}
        <div className="bg-white rounded-2xl shadow-xl p-6 border border-gray-100">
          <h3 className="text-2xl font-bold mb-6">Transaction History</h3>
          {history.length === 0 ? (
            <p className="text-center text-gray-500 py-8">No transactions yet</p>
          ) : (
            <div className="space-y-4">
              {history.map((h) => (
                <div key={h.id} className="flex items-center justify-between p-4 bg-gray-50 rounded-xl hover:bg-gray-100 transition">
                  <div className="flex items-center space-x-4">
                    {h.type === 'earned' ? (
                      <div className="w-10 h-10 bg-green-100 rounded-full flex items-center justify-center">
                        <ArrowUpRight className="w-6 h-6 text-green-600" />
                      </div>
                    ) : (
                      <div className="w-10 h-10 bg-red-100 rounded-full flex items-center justify-center">
                        <ArrowDownRight className="w-6 h-6 text-red-600" />
                      </div>
                    )}
                    <div>
                      <p className="font-semibold">{h.type === 'earned' ? h.learner_name : h.mentor_name}</p>
                      <p className="text-sm text-gray-600">{h.notes || 'Session payment'}</p>
                    </div>
                  </div>
                  <div className="text-right">
                    <p className={`text-xl font-bold ${h.type === 'earned' ? 'text-green-600' : 'text-red-600'}`}>
                      {h.type === 'earned' ? '+' : '-'}{h.amount}
                    </p>
                    <p className="text-xs text-gray-500">{new Date(h.created_at).toLocaleDateString()}</p>
                  </div>
                </div>
              ))}
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes shine {
          0% { transform: translateX(-100%); }
          100% { transform: translateX(100%); }
        }
        .animate-shine { animation: shine 3s infinite; }
      `}</style>
    </div>
  );
};

export default MyCredits;