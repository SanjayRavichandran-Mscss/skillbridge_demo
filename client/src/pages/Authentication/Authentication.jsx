// Authentication.jsx
import React, { useState } from 'react';
import { BookOpen, Star } from 'lucide-react';
import Login from '../../components/Authentication/Login';
import Register from '../../components/Authentication/Register';
import loginImage from '../../assets/login_image.png';

const Authentication = () => {
  const [isLogin, setIsLogin] = useState(true);

  return (
    <div className="min-h-screen flex flex-col md:flex-row bg-gradient-to-br from-blue-50 to-indigo-100">
      {/* Left side: Image - Full width on mobile, half on desktop */}
      <div className="md:w-1/2 flex-shrink-0 flex items-center justify-center p-4 md:p-8 bg-[#c1f1fe] rounded-lg md:rounded-none">
        <img
          src={loginImage}
          alt="Authentication Illustration"
          className="max-w-full h-auto max-h-[80vh] object-contain"
        />
      </div>

      {/* Right side: Form container - Below image on mobile, half on desktop */}
      <div className="md:w-1/2 flex items-center justify-center p-4 md:p-8 bg-[#ecfbff]">
        <div className="w-full max-w-md">
          <div className="text-center mb-6">
            <div className="flex items-center justify-center mb-3">
              <div className="w-12 h-12 bg-gradient-to-r from-blue-500 to-purple-600 rounded-full flex items-center justify-center mr-3 shadow-lg">
                <BookOpen className="w-6 h-6 text-white" />
              </div>
              <div>
                <h1 className="text-2xl font-bold text-gray-900">Welcome Aboard!</h1>
                <p className="text-sm text-gray-600 flex items-center justify-center">
                  <Star className="w-4 h-4 mr-1 text-yellow-500" />
                  Start your epic learning quest today
                </p>
              </div>
            </div>
          </div>
          {isLogin ? (
            <Login onToggle={() => setIsLogin(false)} />
          ) : (
            <Register onToggle={() => setIsLogin(true)} />
          )}
        </div>
      </div>
    </div>
  );
};

export default Authentication;