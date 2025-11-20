// Login.jsx (Updated with profile check)
import React, { useState } from 'react';
import { Mail, Lock, ArrowRight } from 'lucide-react';
import { useNavigate } from 'react-router-dom';

const Login = ({ onToggle }) => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const navigate = useNavigate();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(''); // Clear previous messages

    const userData = {
      email,
      password,
    };

    try {
      const response = await fetch("http://localhost:5000/auth/user-login", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage("Login successful! 🎉 Checking profile...");
        setEmail("");
        setPassword("");

        // Check if profile exists
        const profileResponse = await fetch(`http://localhost:5000/profile/exists/${result.user.id}`);
        const profileResult = await profileResponse.json();

        // Auto-redirect after a short delay
        setTimeout(() => {
          setMessage('');
          if (profileResult.success && profileResult.exists) {
            navigate(`/user/${result.user.id}`);
          } else {
            navigate(`/user/${result.user.id}/profile`);
          }
        }, 1500); // Reduced delay for better UX
      } else {
        setMessage(result.message || "Login failed");
      }
    } catch (error) {
      console.error("Frontend API Error in Login:", error); // Console the issue as requested
      setMessage("Server error. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Sign In to Continue</h2>

      {message && (
        <p className={`text-center text-sm mb-4 font-semibold ${message.includes('successful') ? 'text-green-600' : 'text-red-600'}`}>
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="p-3 border border-gray-200 rounded-lg bg-blue-50">
          <label htmlFor="email" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Mail className="w-4 h-4 mr-2 text-blue-600" />
            Email Address
          </label>
          <input
            type="email"
            id="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            required
            disabled={isLoading}
            className="w-full px-4 py-3 border border-blue-300 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-blue-500 transition-all disabled:opacity-50"
          />
        </div>
        <div className="p-3 border border-gray-200 rounded-lg bg-purple-50">
          <label htmlFor="password" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <Lock className="w-4 h-4 mr-2 text-purple-600" />
            Password
          </label>
          <input
            type="password"
            id="password"
            value={password}
            onChange={(e) => setPassword(e.target.value)}
            required
            disabled={isLoading}
            className="w-full px-4 py-3 border border-purple-300 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-purple-500 focus:border-purple-500 transition-all disabled:opacity-50"
          />
        </div>
        <button
          type="submit"
          disabled={isLoading}
          className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-blue-600 to-purple-600 text-white rounded-lg hover:from-blue-700 hover:to-purple-700 font-semibold transition-all shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isLoading ? 'Signing In...' : 'Sign In'} <ArrowRight className="w-5 h-5 ml-2" />
        </button>
      </form>
      <p className="mt-6 text-center text-sm text-gray-600">
        New to our quest?{' '}
        <button
          onClick={onToggle}
          className="font-semibold text-blue-600 hover:text-blue-500 transition-colors"
          disabled={isLoading}
        >
          Join the adventure now
        </button>
      </p>
    </div>
  );
};

export default Login;