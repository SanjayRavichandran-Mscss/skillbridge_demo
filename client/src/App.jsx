// import React from 'react';
// import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
// import Authentication from './pages/Authentication/Authentication';
// import UserPage from './pages/User/UserPage';
// import CreateProfile from './components/profile/CreateProfile';
// import MyLearners from './components/User/MyLearners';
// import MyMentors from './components/User/MyMentors';
// import Leaderboard from './components/User/Leaderboard';
// import Interaction from './pages/Interaction/Interaction';

// const App = () => {
//   return (
//     <Router>
//       <Routes>
//         <Route path="/" element={<Authentication />} />

//         {/* Main User Dashboard */}
//         <Route path="/user/:userId" element={<UserPage />} />

//         {/* Full Page Routes */}
//         <Route path="/user/:userId/mylearners" element={<MyLearners />} />
//         <Route path="/user/:userId/mymentors" element={<MyMentors />} />
//         <Route path="/user/:userId/leaderboard" element={<Leaderboard />} />
//         <Route path="/user/:userId/interaction" element={<Interaction />} />

//         {/* Profile Creation / Edit */}
//         <Route path="/user/:userId/profile" element={<CreateProfile />} />

//         {/* Fallback */}
//         <Route path="*" element={<div>404 - Page Not Found</div>} />
//       </Routes>
//     </Router>
//   );
// };

// export default App;













// App.jsx
import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Authentication from './pages/Authentication/Authentication';
import UserPage from './pages/User/UserPage';
import CreateProfile from './components/profile/CreateProfile';
import MyLearners from './components/User/MyLearners';
import MyMentors from './components/User/MyMentors';
import Leaderboard from './components/User/Leaderboard';
import Interaction from './pages/Interaction/Interaction';

const App = () => {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Authentication />} />

        <Route path="/user/:userId" element={<UserPage />} />
        <Route path="/user/:userId/profile" element={<CreateProfile />} />
        <Route path="/user/:userId/mylearners" element={<MyLearners />} />
        <Route path="/user/:userId/mymentors" element={<MyMentors />} />
        <Route path="/user/:userId/leaderboard" element={<Leaderboard />} />

        {/* Interaction with specific learner */}
        <Route path="/user/:userId/interaction/:learnerId" element={<Interaction />} />

        <Route path="*" element={<div className="text-center mt-20 text-3xl">404 - Not Found</div>} />
      </Routes>
    </Router>
  );
};

export default App;
