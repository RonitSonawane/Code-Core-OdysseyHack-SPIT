import { Link } from 'react-router-dom';
import { TypeAnimation } from 'react-type-animation';
import Spline from '@splinetool/react-spline';
import { 
  ArrowRight, Code2, Brain, Rocket, Github, Linkedin,
  BookOpen, Trophy, Target, Users, BarChart, Shield,
  MessageCircle, Zap, Gift, Star
} from 'lucide-react';
import { motion } from 'framer-motion';

import { useAuth } from '@clerk/clerk-react';
import logo from '../assets/Images/CodeCore_Logo_Black_Background.png';

const FeatureCard = ({ icon: Icon, title, description, delay }: { icon: any, title: string, description: string, delay: number }) => (
  <motion.div
    initial={{ opacity: 0, y: 20 }}
    animate={{ opacity: 1, y: 0 }}
    transition={{ delay, duration: 0.5 }}
    className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20 
      hover:transform hover:scale-105 transition-all duration-300"
  >
    <div className="bg-green-500/20 w-12 h-12 rounded-lg flex items-center justify-center mb-4 mx-auto">
      <Icon className="w-6 h-6 text-green-400" />
    </div>
    <h3 className="text-white font-bold text-lg mb-2">{title}</h3>
    <p className="text-gray-300">{description}</p>
  </motion.div>
);

const StatCard = ({ number, label }: { number: string, label: string }) => (
  <div className="bg-white/10 backdrop-blur-sm p-6 rounded-xl border border-white/20">
    <h3 className="text-3xl font-bold text-green-400 mb-2">{number}</h3>
    <p className="text-gray-300">{label}</p>
  </div>
);

export default function LandingPage() {
  const { isSignedIn, isLoaded } = useAuth();

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-900 via-gray-900 to-black overflow-hidden">
      {/* Spline Background */}
      <div className="fixed inset-0 z-0">
        <Spline 
          className="w-full h-full object-cover"
          scene="https://prod.spline.design/cy3KY8DkWO65R2qQ/scene.splinecode"
        />
      </div>

      {/* Content */}
      <div className="relative z-10">
        {/* Navigation */}
        <motion.nav 
          initial={{ y: -100 }}
          animate={{ y: 0 }}
          transition={{ duration: 0.5 }}
          className="absolute top-0 w-full p-6"
        >
          <div className="max-w-7xl mx-auto flex justify-between items-center">
            <motion.div 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="flex items-center space-x-3"
            >
              <img 
                src={logo} 
                alt="CodeCore Logo" 
                className="h-10 w-10 object-contain rounded-full"
              />
              <span className="text-white font-bold text-xl">CodeCore</span>
            </motion.div>
            <div className="flex items-center space-x-4">
              <Link
                to="https://github.com/yourusername"
                className="text-white/70 hover:text-white transition-colors"
                target="_blank"
              >
                <Github className="w-6 h-6" />
              </Link>
              <Link
                to="https://linkedin.com/in/yourusername"
                className="text-white/70 hover:text-white transition-colors"
                target="_blank"
              >
                <Linkedin className="w-6 h-6" />
              </Link>
              {isLoaded && (
                <>
                  {isSignedIn ? (
                    <Link
                      to="/dashboard"
                      className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full 
                        transition-all duration-300 flex items-center space-x-2"
                    >
                      <span>Go to Dashboard</span>
                      <ArrowRight className="w-4 h-4" />
                    </Link>
                  ) : (
                    <div className="flex items-center space-x-4">
                      <Link
                        to="/sign-in"
                        className="text-white hover:text-green-400 transition-colors"
                      >
                        Sign In
                      </Link>
                      <Link
                        to="/sign-up"
                        className="bg-green-500 hover:bg-green-600 text-white px-6 py-2 rounded-full 
                          transition-all duration-300"
                      >
                        Sign Up
                      </Link>
                    </div>
                  )}
                </>
              )}
            </div>
          </div>
        </motion.nav>

        {/* Hero Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-32 pb-12">
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5 }}
            className="text-center backdrop-blur-sm bg-black/30 p-8 rounded-2xl border border-white/10"
          >
            <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold mb-6">
              <span className="text-white">Master DSA with </span>
              <TypeAnimation
                sequence={[
                  'Confidence',
                  1000,
                  'Excellence',
                  1000,
                  'Precision',
                  1000,
                  'Purpose',
                  1000,
                  'Passion',
                  1000,
                ]}
                wrapper="span"
                speed={50}
                repeat={Infinity}
                className="text-transparent bg-clip-text bg-gradient-to-r from-green-400 to-green-600"
              />
            </h1>

            <motion.p 
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.5 }}
              className="text-xl text-gray-300 mb-12 max-w-3xl mx-auto"
            >
              Your structured path to Data Structures and Algorithms mastery. 
              From beginner to FAANG-ready professional.
            </motion.p>

            {/* Feature Cards */}
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6 max-w-5xl mx-auto mt-16">
              <FeatureCard
                icon={Brain}
                title="Interactive Learning"
                description="Learn with our interactive visualizations and hands-on coding challenges"
                delay={0.2}
              />
              <FeatureCard
                icon={Code2}
                title="Practice Arena"
                description="Sharpen your skills with our curated collection of coding problems"
                delay={0.4}
              />
              <FeatureCard
                icon={Rocket}
                title="Game Zone"
                description="Make learning fun with our coding games and earn rewards"
                delay={0.6}
              />
            </div>

            {/* CTA Button */}
            <motion.div
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: 0.8 }}
            >
              <Link
                to="/dashboard"
                className="inline-flex items-center px-8 py-3 mt-12 bg-gradient-to-r from-green-500 
                  to-green-600 text-white rounded-full text-lg font-semibold hover:from-green-600 
                  hover:to-green-700 transition-all duration-300 shadow-lg hover:shadow-green-500/25
                  group"
              >
                Start Your Journey
                <ArrowRight className="w-5 h-5 ml-2 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
          </motion.div>
        </div>

        {/* Stats Section */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <div className="grid grid-cols-1 md:grid-cols-4 gap-6">
            <StatCard number="10,000+" label="Active Learners" />
            <StatCard number="500+" label="Practice Problems" />
            <StatCard number="50+" label="Interactive Lessons" />
            <StatCard number="95%" label="Success Rate" />
          </div>
        </div>

        {/* Features Grid */}
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-20">
          <h2 className="text-3xl font-bold text-white text-center mb-12">Everything You Need to Excel</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 lg:grid-cols-4 gap-6">
            <FeatureCard icon={BookOpen} title="Structured Learning" description="Follow our carefully crafted roadmap" delay={0.2} />
            <FeatureCard icon={Trophy} title="Competitions" description="Participate in coding contests" delay={0.3} />
            <FeatureCard icon={Target} title="Mock Interviews" description="Practice with real interview questions" delay={0.4} />
            <FeatureCard icon={Users} title="Community" description="Learn and grow with peers" delay={0.5} />
            <FeatureCard icon={BarChart} title="Progress Tracking" description="Monitor your improvement" delay={0.6} />
            <FeatureCard icon={Shield} title="Interview Prep" description="Get ready for top companies" delay={0.7} />
            <FeatureCard icon={MessageCircle} title="AI Assistant" description="24/7 coding help" delay={0.8} />
            <FeatureCard icon={Zap} title="Quick Practice" description="Daily coding challenges" delay={0.9} />
          </div>
        </div>

        {/* Footer */}
        <footer className="relative z-10 border-t border-white/10 mt-20">
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-12">
            <div className="grid grid-cols-1 md:grid-cols-4 gap-8">
              <div>
                <h3 className="text-white font-bold text-lg mb-4">CodeCore</h3>
                <p className="text-gray-400">Your path to algorithmic excellence</p>
                <div className="flex space-x-4 mt-4">
                  <Github className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                  <Linkedin className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                  <MessageCircle className="w-5 h-5 text-gray-400 hover:text-white cursor-pointer" />
                </div>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Resources</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="hover:text-white cursor-pointer">Documentation</li>
                  <li className="hover:text-white cursor-pointer">Practice Problems</li>
                  <li className="hover:text-white cursor-pointer">Interview Prep</li>
                  <li className="hover:text-white cursor-pointer">Blog</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Community</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="hover:text-white cursor-pointer">Discord Server</li>
                  <li className="hover:text-white cursor-pointer">Forums</li>
                  <li className="hover:text-white cursor-pointer">Events</li>
                  <li className="hover:text-white cursor-pointer">Help Center</li>
                </ul>
              </div>
              <div>
                <h4 className="text-white font-semibold mb-4">Legal</h4>
                <ul className="space-y-2 text-gray-400">
                  <li className="hover:text-white cursor-pointer">Privacy Policy</li>
                  <li className="hover:text-white cursor-pointer">Terms of Service</li>
                  <li className="hover:text-white cursor-pointer">Cookie Policy</li>
                </ul>
              </div>
            </div>
            <div className="border-t border-white/10 mt-12 pt-8 text-center text-gray-400">
              <p>© 2024 CodeCore. All rights reserved.</p>
            </div>
          </div>
        </footer>
      </div>
    </div>
  );
} 