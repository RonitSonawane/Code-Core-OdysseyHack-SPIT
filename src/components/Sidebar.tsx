import { useState } from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { 
  ChevronLeft, 
  LayoutDashboard, 
  BookOpen, 
  Code2, 
  Trophy,
  Settings,
  User,
  Brain,
  Users,
  Gamepad2,
  MessageSquare,
  ChevronRight,
  Menu,
  X
} from 'lucide-react';
import { UserButton, useUser } from '@clerk/clerk-react';
import logo from '../assets/Images/CodeCore_Logo_Black_Background.png';

const menuItems = [
  { icon: LayoutDashboard, label: 'Dashboard', path: '/dashboard' },
  { icon: Brain, label: 'Challenges', path: '/dashboard/challenges' },
  { icon: Code2, label: 'Simulations', path: '/dashboard/simulations' },
  { icon: Users, label: 'Leaderboard', path: '/dashboard/leaderboard' },
  { icon: Gamepad2, label: 'Arcade', path: '/dashboard/games' },
  { icon: BookOpen, label: 'Learning Path', path: '/dsa-learning' },
  { 
    icon: MessageSquare, 
    label: 'AI Assistant', 
    onClick: () => {
      const chatbotToggler = document.getElementById('chatbot-toggler');
      if (chatbotToggler) {
        chatbotToggler.click();
      }
    }
  },
  {
    icon: Users,
    label: 'Community',
    path: '/dashboard/community',
    badge: '12'
  }
];

export default function Sidebar() {
  const [isCollapsed, setIsCollapsed] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();
  const { user } = useUser();

  const handleProfileClick = () => {
    navigate('/dashboard/profile');
    setIsMobileMenuOpen(false);
  };

  return (
    <>
      {/* Mobile Menu Button */}
      <button
        onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
        className="fixed top-4 left-4 z-50 p-2 rounded-lg bg-white shadow-lg md:hidden"
      >
        {isMobileMenuOpen ? (
          <X className="w-6 h-6 text-gray-600" />
        ) : (
          <Menu className="w-6 h-6 text-gray-600" />
        )}
      </button>

      {/* Sidebar */}
      <div
        className={`
          fixed inset-y-0 left-0 z-40 
          transform transition-all duration-300 ease-in-out
          bg-white border-r border-gray-200
          ${isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full'}
          md:translate-x-0
          ${isCollapsed ? 'w-20' : 'w-64'}
          md:sticky md:top-0 md:h-screen
        `}
      >
        <div className="flex flex-col h-full">
          {/* Header */}
          <div className="flex items-center justify-between p-4 border-b border-gray-200">
            {!isCollapsed && (
              <Link 
                to="/" 
                className="flex items-center gap-2"
                onClick={() => setIsMobileMenuOpen(false)}
              >
                <img 
                  src={logo}
                  alt="CodeCore Logo"
                  className="h-8 w-8 object-cover bg-white rounded-full p-1 border-2 border-green-500"
                />
                <span className="text-xl font-bold text-green-600">CodeCore</span>
              </Link>
            )}
            <button
              onClick={() => setIsCollapsed(!isCollapsed)}
              className="p-2 rounded-lg hover:bg-gray-100 transition-transform duration-300 hidden md:block"
            >
              <ChevronLeft className={`w-5 h-5 text-gray-500 transform transition-transform duration-300 ${
                isCollapsed ? 'rotate-180' : ''
              }`} />
            </button>
          </div>

          {/* Navigation */}
          <nav className="flex-1 overflow-y-auto p-4">
            <ul className="space-y-2">
              {menuItems.map((item) => {
                const Icon = item.icon;
                return (
                  <li key={item.path || item.label}>
                    {item.path ? (
                      <Link
                        to={item.path}
                        onClick={() => setIsMobileMenuOpen(false)}
                        className={`flex items-center space-x-2 p-3 rounded-lg transition-colors ${
                          location.pathname === item.path
                            ? 'bg-green-50 text-green-600'
                            : 'text-gray-600 hover:bg-gray-50 hover:text-green-600'
                        }`}
                      >
                        <Icon className="w-5 h-5" />
                        {!isCollapsed && <span>{item.label}</span>}
                      </Link>
                    ) : (
                      <button
                        onClick={() => {
                          item.onClick?.();
                          setIsMobileMenuOpen(false);
                        }}
                        className="flex items-center space-x-2 p-3 rounded-lg transition-colors w-full text-gray-600 hover:bg-gray-50 hover:text-green-600"
                      >
                        <Icon className="w-5 h-5" />
                        {!isCollapsed && <span>{item.label}</span>}
                      </button>
                    )}
                  </li>
                );
              })}
            </ul>
          </nav>

          {/* Updated Footer */}
          <div className="p-4 border-t border-gray-200">
            <div 
              onClick={handleProfileClick}
              className="flex items-center space-x-3 cursor-pointer hover:bg-gray-50 p-2 rounded-lg transition-colors group"
            >
              <UserButton />
              {!isCollapsed && (
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-gray-900 truncate">
                    {user?.fullName}
                  </p>
                  <p className="text-xs text-gray-500 truncate">
                    {user?.primaryEmailAddress?.emailAddress}
                  </p>
                </div>
              )}
              {!isCollapsed && (
                <ChevronRight className="w-4 h-4 text-gray-400 group-hover:text-gray-600" />
              )}
            </div>
          </div>
        </div>
      </div>

      {/* Overlay for mobile */}
      {isMobileMenuOpen && (
        <div 
          className="fixed inset-0 bg-black bg-opacity-50 z-30 md:hidden"
          onClick={() => setIsMobileMenuOpen(false)}
        />
      )}
    </>
  );
} 