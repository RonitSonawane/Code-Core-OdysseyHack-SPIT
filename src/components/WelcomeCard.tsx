import { Trophy } from 'lucide-react';

interface WelcomeCardProps {
  username: string;
  level: number;
  currentXP: number;
  maxXP: number;
}

export default function WelcomeCard({ username, level, currentXP, maxXP }: WelcomeCardProps) {
  return (
    <div className="relative overflow-hidden bg-gray-50/[0.02] rounded-2xl shadow-lg p-4 sm:p-6 md:p-8">
      <div className="absolute inset-0 grid-pattern opacity-20" />
      <div className="absolute inset-0 bg-gradient-to-r from-green-500/10 via-green-500/5 to-transparent" />
      
      <div className="relative">
        {/* Header Section */}
        <div className="flex flex-col sm:flex-row sm:items-center sm:justify-between gap-4">
          {/* Welcome Text */}
          <div className="space-y-1">
            <h1 className="text-2xl sm:text-3xl md:text-4xl font-bold text-black">
              Welcome back, {username}! 👋
            </h1>
            <p className="text-sm sm:text-base text-gray-800">
              Ready to tackle today's coding challenges?
            </p>
          </div>

          {/* Level Badge */}
          <div className="inline-flex items-center px-4 py-2 rounded-lg bg-white/5 backdrop-blur-sm border border-white/10">
            <div className="mr-3">
              <div className="text-sm text-gray-900">Current Level</div>
              <div className="text-xl sm:text-2xl font-bold text-black">Level {level}</div>
            </div>
            <div className="h-10 w-10 sm:h-12 sm:w-12 rounded-full bg-gradient-to-r from-green-400 to-emerald-600 flex items-center justify-center">
              <Trophy className="w-5 h-5 sm:w-6 sm:h-6 text-white" />
            </div>
          </div>
        </div>

        {/* Progress Bar */}
        <div className="mt-4 sm:mt-6">
          <div className="flex justify-between text-xs sm:text-sm text-gray-400 mb-2">
            <span>Progress to Level {level + 1}</span>
            <span>{currentXP.toLocaleString()} / {maxXP.toLocaleString()} XP</span>
          </div>
          <div className="w-full h-2 sm:h-3 bg-white/5 rounded-full overflow-hidden backdrop-blur-sm">
            <div 
              className="h-full bg-gradient-to-r from-green-400 to-emerald-600 rounded-full transition-all duration-300"
              style={{ width: `${(currentXP / maxXP) * 100}%` }}
            >
              <div className="w-full h-full grid-pattern opacity-30" />
            </div>
          </div>
        </div>
      </div>
    </div>
  );
} 