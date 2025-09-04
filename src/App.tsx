// import React from 'react';
import { ClerkProvider, useAuth, UserButton } from '@clerk/clerk-react';
import { BrowserRouter as Router, Route, Routes, Link, useLocation } from 'react-router-dom';
import Dashboard from './pages/Dashboard';
import ProtectedRoute from './components/ProtectedRoute';
import SignInPage from './pages/SignIn';
import SignUpPage from './pages/SignUp';
import Learn from './pages/Learn';
import DashboardHome from './pages/DashboardHome';
import Challenges from './pages/Challenges';
import ProblemPage from './pages/ProblemPage';
// import Sidebar from './components/Sidebar';
import { ThemeProvider } from './context/ThemeContext';
import Leaderboard from './pages/Leaderboard';
import Games from './pages/Games';
import AllChallenges from './pages/AllChallenges';
import DailyChallenges from './pages/DailyChallenges';
import WeeklyChallenges from './pages/WeeklyChallenges';
import { TypeAnimation } from 'react-type-animation';
import logo from './assets/Images/CodeCore_Logo_Black_Background.png';
import LearningPath from './pages/LearningPath';
import DSALearning from './pages/DSALearning';
import Chatbot from './components/chatbot/chatbot';
import Profile from './pages/Profile';
import Simulations from './pages/Simulations';
import LandingPage from './pages/LandingPage';
import Community from './pages/Community';
import { motion, AnimatePresence } from 'framer-motion';
import fallbackLogo from './assets/Images/logo.png';
// import logo from '../assets/images/logo.png';
// import logo from '../assets/Images/CodeCore_Logo_Black_Background.png';


function NavigationBar() {
  const { isSignedIn, isLoaded } = useAuth();

  return (
    <motion.nav 
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className="bg-white sticky top-0 z-50 shadow-sm backdrop-blur-lg bg-white/80"
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <motion.div 
            className="flex items-center"
            whileHover={{ scale: 1.02 }}
          >
            <Link to="/" className="flex items-center gap-3">
              <img 
                src={logo}
                onError={(e) => {
                  e.currentTarget.src = fallbackLogo;
                }}
                alt="CodeCore Logo" 
                className="h-10 w-10 object-cover bg-white rounded-full p-1 border-2 border-green-500"
              />
              <div className="text-xl font-bold">
                <TypeAnimation
                  sequence={[
                    'CodeCore',
                    1000,
                    'Code Better',
                    1000,
                    'Code Smarter',
                    1000,
                  ]}
                  wrapper="span"
                  speed={50}
                  repeat={Infinity}
                  className="text-transparent bg-clip-text bg-gradient-to-r from-green-500 to-green-700"
                />
              </div>
            </Link>
          </motion.div>

          <div className="flex items-center space-x-4">
            {isLoaded && (
              <AnimatePresence>
                {isSignedIn ? (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center space-x-4"
                  >
                    <Link
                      to="/dashboard"
                      className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 
                        transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      Go to Dashboard
                    </Link>
                    <UserButton afterSignOutUrl="/" />
                  </motion.div>
                ) : (
                  <motion.div 
                    initial={{ opacity: 0, x: 20 }}
                    animate={{ opacity: 1, x: 0 }}
                    exit={{ opacity: 0, x: -20 }}
                    className="flex items-center space-x-4"
                  >
                    <Link
                      to="/sign-in"
                      className="text-green-600 hover:text-green-800 transition-colors"
                    >
                      Sign In
                    </Link>
                    <Link
                      to="/sign-up"
                      className="bg-green-600 text-white px-6 py-2 rounded-lg hover:bg-green-700 
                        transition-all duration-300 hover:scale-105 active:scale-95"
                    >
                      Sign Up
                    </Link>
                  </motion.div>
                )}
              </AnimatePresence>
            )}
          </div>
        </div>
      </div>
    </motion.nav>
  );
}

function AppContent() {
  const location = useLocation();
  const showNavbar = false;
  const showChatbot = location.pathname.includes('/dashboard') || location.pathname.includes('/dsa-learning');

  return (
    <>
      {showNavbar && <NavigationBar />}
      <div className="relative">
        <Routes>
          <Route path="/" element={<LandingPage />} />
          <Route path="/sign-in/*" element={<SignInPage />} />
          <Route path="/sign-up/*" element={<SignUpPage />} />
          <Route
            path="/dashboard/*"
            element={
              <ProtectedRoute>
                <Dashboard />
              </ProtectedRoute>
            }
          >
            <Route index element={<DashboardHome />} />
            <Route path="learning" element={<Learn />} />
            <Route path="challenges" element={<Challenges />} />
            <Route path="challenges/all" element={<AllChallenges />} />
            <Route path="challenges/daily" element={<DailyChallenges />} />
            <Route path="challenges/weekly" element={<WeeklyChallenges />} />
            <Route path="challenges/:id" element={<ProblemPage />} />
            <Route path="leaderboard" element={<Leaderboard />} />
            <Route path="games" element={<Games />} />
            <Route path="profile" element={<Profile />} />
            <Route path="simulations" element={<Simulations />} />
            <Route path="community" element={<Community />} />
          </Route>
          <Route 
            path="/learning-path" 
            element={
              <ProtectedRoute>
                <LearningPath />
              </ProtectedRoute>
            } 
          />
          <Route 
            path="/dsa-learning" 
            element={
              <ProtectedRoute>
                <DSALearning />
              </ProtectedRoute>
            } 
          />
        </Routes>
      </div>
      {showChatbot && (
        <div className="fixed z-50">
          <Chatbot />
        </div>
      )}
    </>
  );
}

function App() {
  // Make sure your .env has the correct key
  const clerkPubKey = import.meta.env.VITE_CLERK_PUBLISHABLE_KEY;

  return (
    <ClerkProvider publishableKey={clerkPubKey}>
      <ThemeProvider>
        <Router>
          <AppContent />
        </Router>
      </ThemeProvider>
    </ClerkProvider>
  );
}

export default App;