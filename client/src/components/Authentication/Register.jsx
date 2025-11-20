// Register.jsx
import React, { useState } from 'react';
import { User, Mail, Lock, ArrowRight } from 'lucide-react';

const Register = ({ onToggle }) => {
  const [fullName, setFullName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [message, setMessage] = useState('');
  const [isLoading, setIsLoading] = useState(false); // Added for UX

  const handleSubmit = async (e) => {
    e.preventDefault();
    setIsLoading(true);
    setMessage(''); // Clear previous messages

    const userData = {
      full_name: fullName,
      email,
      password,
      role_id: 1, // Fixed role_id as per requirements
    };

    try {
      const response = await fetch("http://localhost:5000/auth/user-register", {
        method: "POST",
        headers: {
          "Content-Type": "application/json",
        },
        body: JSON.stringify(userData),
      });

      const result = await response.json();

      if (response.ok) {
        setMessage("Registration successful! 🎉 Redirecting to login...");
        setFullName("");
        setEmail("");
        setPassword("");
        // Auto-clear message and switch to login after 3s
        setTimeout(() => {
          setMessage('');
          onToggle(); // Switch to login page
        }, 3000);
      } else {
        setMessage(result.message || "Registration failed");
      }
    } catch (error) {
      console.error("Frontend API Error in Register:", error); // Console the issue as requested
      setMessage("Server error. Try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <div className="bg-white p-8 rounded-xl shadow-lg">
      <h2 className="text-xl font-bold text-gray-900 mb-6 text-center">Join the Learning Quest</h2>

      {message && (
        <p className={`text-center text-sm mb-4 font-semibold ${message.includes('successful') ? 'text-green-600' : 'text-red-600'}`}>
          {message}
        </p>
      )}

      <form onSubmit={handleSubmit} className="space-y-4">
        <div className="p-3 border border-gray-200 rounded-lg bg-green-50">
          <label htmlFor="fullName" className="block text-sm font-medium text-gray-700 mb-2 flex items-center">
            <User className="w-4 h-4 mr-2 text-green-600" />
            Full Name
          </label>
          <input
            type="text"
            id="fullName"
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
            required
            disabled={isLoading}
            className="w-full px-4 py-3 border border-green-300 rounded-lg shadow-sm placeholder-gray-500 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-green-500 transition-all disabled:opacity-50"
          />
        </div>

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
          className="w-full flex items-center justify-center px-6 py-3 bg-gradient-to-r from-green-600 to-blue-600 text-white rounded-lg hover:from-green-700 hover:to-blue-700 font-semibold transition-all shadow-lg transform hover:scale-105 disabled:opacity-50 disabled:cursor-not-allowed disabled:transform-none"
        >
          {isLoading ? 'Registering...' : 'Start Quest'} <ArrowRight className="w-5 h-5 ml-2" />
        </button>
      </form>

      <p className="mt-6 text-center text-sm text-gray-600">
        Already a hero?{' '}
        <button
          onClick={onToggle}
          className="font-semibold text-blue-600 hover:text-blue-500 transition-colors"
          disabled={isLoading}
        >
          Sign in here
        </button>
      </p>
    </div>
  );
};

export default Register;