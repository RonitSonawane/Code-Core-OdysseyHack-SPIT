import Spline from '@splinetool/react-spline';
import React, { useState } from 'react';
import { 
  Target, 
  Code2, 
  Zap, 
  Trophy, 
  Rocket,
  Brain,
  Timer,
  RotateCcw,
  Gamepad2,
  Flag,
  Star
} from 'lucide-react';
import { toast, Toaster } from 'sonner';
import confetti from 'canvas-confetti';
import ClutchModeModal from '../components/games/ClutchModeModal';
import CodeRaceModal from '../components/games/CodeRaceModal';
import ReverseGameModal from '../components/games/ReverseGameModal';

interface Game {
  id: string;
  title: string;
  description: string;
  icon: any;
  reward: string;
  status: 'available' | 'locked' | 'cooldown';
  cooldownTime?: number;
  type: 'clutch' | 'race' | 'reverse';
}

export default function Games() {
  const [selectedGame, setSelectedGame] = useState<string | null>(null);
  const [games] = useState<Game[]>([
    {
      id: 'clutch',
      title: 'Clutch Mode',
      description: 'One attempt, double XP. Do you have what it takes? Solve coding challenges with just one shot for maximum rewards.',
      icon: Target,
      reward: '2x XP',
      status: 'available',
      type: 'clutch'
    },
    {
      id: 'race',
      title: 'Code Race',
      description: 'Race against time and other coders! Solve algorithmic challenges as quickly as possible. The faster you solve, the more points you earn.',
      icon: Flag,
      reward: 'Speed XP',
      status: 'available',
      type: 'race'
    },
    {
      id: 'reverse',
      title: 'Reverse Challenge',
      description: 'Create and challenge others with your own problems. Design unique coding challenges and earn rewards when others solve them.',
      icon: RotateCcw,
      reward: 'Creator XP',
      status: 'available',
      type: 'reverse'
    }
  ]);

  const handleGameClick = (game: Game) => {
    if (game.status !== 'available') return;
    setSelectedGame(game.id);
  };

  return (
    <div className="relative min-h-screen overflow-hidden bg-gradient-to-br from-slate-900 via-emerald-900 to-slate-900">
      <Toaster position="top-right" />
      
      {/* Spline Background */}
      <div className="fixed inset-0 z-10 h-screen w-full pointer-events-none">
        <Spline 
          className="w-full h-full object-cover"
          scene="https://prod.spline.design/cy3KY8DkWO65R2qQ/scene.splinecode"
        />
      </div>

      {/* Content Container */}
      <div className="relative z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 ">
        {/* Header Section */}
        <div className="pt-8 pb-12">
          <div className="flex items-center justify-between">
            <div className="flex items-center space-x-3">
              <Gamepad2 className="w-8 h-8 text-emerald-400" />
              <div>
                <h1 className="text-3xl font-bold text-white">Arcade Zone</h1>
                <p className="text-gray-300 mt-1">Challenge yourself and earn rewards!</p>
              </div>
            </div>
            <div className="flex items-center space-x-4">
              <div className="flex items-center space-x-2 bg-white/10 px-4 py-2 rounded-lg">
                <Star className="w-5 h-5 text-yellow-400" />
                <span className="text-white font-medium">1,234 XP</span>
              </div>
            </div>
          </div>
        </div>

        {/* Stats Section */}
        <div className="grid grid-cols-3 gap-6 mb-12 mt-[150px]">
          {[
            { icon: Trophy, label: 'Games Won', value: '24' },
            { icon: Timer, label: 'Time Played', value: '12h' },
            { icon: Brain, label: 'Problems Solved', value: '48' }
          ].map((stat, index) => (
            <div 
              key={index}
              className="bg-white/10 backdrop-blur-sm rounded-xl p-4 flex items-center space-x-4"
            >
              <div className="p-3 bg-white/10 rounded-lg">
                <stat.icon className="w-6 h-6 text-emerald-400" />
              </div>
              <div>
                <p className="text-gray-400 text-sm">{stat.label}</p>
                <p className="text-white text-xl font-bold">{stat.value}</p>
              </div>
            </div>
          ))}
        </div>

        {/* Games Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {games.map((game) => (
            <div
              key={game.id}
              className="bg-white/10 backdrop-blur-lg rounded-xl p-6 border border-white/20 
                hover:transform hover:scale-105 transition-all duration-300 cursor-pointer
                relative overflow-hidden group h-[320px] flex flex-col justify-between"
              onClick={() => handleGameClick(game)}
            >
              <div className="absolute inset-0 bg-gradient-to-r from-purple-500/10 to-blue-500/10 
                opacity-0 group-hover:opacity-100 transition-opacity duration-300" />
              
              <div className="relative z-10">
                <div className="flex justify-between items-start mb-4">
                  <div className="p-3 bg-white/20 rounded-lg">
                    <game.icon className="w-6 h-6 text-green-400" />
                  </div>
                  <div className="flex items-center space-x-2">
                    <Zap className="w-5 h-5 text-yellow-400" />
                    <span className="text-yellow-400 font-semibold">{game.reward}</span>
                  </div>
                </div>
                
                <h3 className="text-xl font-bold text-white mb-2">{game.title}</h3>
                <p className="text-gray-300">{game.description}</p>
              </div>
              
              <button
                className={`w-full py-3 rounded-lg font-semibold transition-all duration-300 mt-4
                  ${game.status === 'available' 
                    ? 'bg-green-500 hover:bg-green-600 text-white' 
                    : 'bg-gray-600 text-gray-300 cursor-not-allowed'}`}
                disabled={game.status !== 'available'}
              >
                {game.status === 'available' ? 'Play Now' : 
                 `Cooldown: ${game.cooldownTime}h`}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* Game Modals */}
      <div className="z-50">
        {selectedGame === 'clutch' && (
          <ClutchModeModal onClose={() => setSelectedGame(null)} />
        )}
        {selectedGame === 'race' && (
          <CodeRaceModal 
            onClose={() => setSelectedGame(null)} 
          />
        )}
        {selectedGame === 'reverse' && (
          <ReverseGameModal onClose={() => setSelectedGame(null)} />
        )}
      </div>
    </div>
  );
} 