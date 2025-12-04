import { Flame, Target, Clock, Award, TrendingUp, BookOpen, CheckCircle } from 'lucide-react';
import { Theme } from '../App';

interface DashboardProps {
  theme: Theme;
  userGoals: string[];
}

const masteryData = [
  { subject: 'DSA', progress: 40, color: '#D72638' },
  { subject: 'SQL', progress: 70, color: '#00FFF0' },
  { subject: 'Python', progress: 55, color: '#FF00FF' },
];

const stats = {
  reelsCompleted: 87,
  microCoursesCompleted: 3,
  explainBackAttempts: 24,
  aiDoubtsAsked: 156
};

export function Dashboard({ theme, userGoals }: DashboardProps) {
  const getThemeStyles = () => {
    switch (theme) {
      case 'cyberpunk':
        return {
          bg: 'bg-gradient-to-b from-black to-purple-950',
          card: 'bg-cyan-500/10 border-cyan-500/30',
          accent: 'text-cyan-400',
          ringColor: 'stroke-cyan-400'
        };
      case 'retro':
        return {
          bg: 'bg-black',
          card: 'bg-red-500/10 border-red-600/30',
          accent: 'text-red-400',
          ringColor: 'stroke-red-500'
        };
      case 'zen':
        return {
          bg: 'bg-gradient-to-b from-gray-50 to-gray-100',
          card: 'bg-white border-gray-200',
          accent: 'text-green-500',
          ringColor: 'stroke-green-500'
        };
      default:
        return {
          bg: 'bg-gradient-to-b from-black to-gray-900',
          card: 'bg-white/5 border-white/10',
          accent: 'text-red-500',
          ringColor: 'stroke-red-500'
        };
    }
  };

  const styles = getThemeStyles();

  const CircularProgress = ({ progress, color, label }: { progress: number; color: string; label: string }) => {
    const radius = 60;
    const circumference = 2 * Math.PI * radius;
    const offset = circumference - (progress / 100) * circumference;

    return (
      <div className="flex flex-col items-center">
        <div className="relative w-40 h-40">
          <svg className="transform -rotate-90 w-full h-full">
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke={theme === 'zen' ? '#E5E7EB' : 'rgba(255,255,255,0.1)'}
              strokeWidth="12"
              fill="none"
            />
            <circle
              cx="80"
              cy="80"
              r={radius}
              stroke={color}
              strokeWidth="12"
              fill="none"
              strokeDasharray={circumference}
              strokeDashoffset={offset}
              strokeLinecap="round"
              className="transition-all duration-1000"
            />
          </svg>
          <div className="absolute inset-0 flex flex-col items-center justify-center">
            <span className={`text-3xl ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
              {progress}%
            </span>
          </div>
        </div>
        <p className={`mt-3 ${theme === 'zen' ? 'text-gray-700' : 'text-gray-300'}`}>
          {label}
        </p>
      </div>
    );
  };

  return (
    <div className={`min-h-screen ${styles.bg} px-6 py-8 pb-24`}>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
            Your Learning Progress
          </h2>
          <p className={`mt-2 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
            Track your journey to mastery
          </p>
        </div>

        {/* Streak Card */}
        <div className={`p-6 rounded-2xl border mb-8 ${styles.card}`}>
          <div className="flex items-center justify-between">
            <div className="flex items-center gap-4">
              <div className={`w-16 h-16 rounded-2xl ${theme === 'cyberpunk' ? 'bg-gradient-to-br from-cyan-500 to-cyan-600' : theme === 'zen' ? 'bg-gradient-to-br from-green-500 to-green-600' : 'bg-gradient-to-br from-red-600 to-red-700'} flex items-center justify-center`}>
                <Flame className="w-8 h-8 text-white" />
              </div>
              <div>
                <p className={`text-3xl ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                  7 Days
                </p>
                <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                  Current Streak 🔥
                </p>
              </div>
            </div>
            <div className="text-right">
              <p className={`text-2xl ${styles.accent}`}>120</p>
              <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                minutes this week
              </p>
            </div>
          </div>
        </div>

        {/* Mastery Rings */}
        <div className={`p-6 rounded-2xl border mb-8 ${styles.card}`}>
          <div className="flex items-center gap-2 mb-6">
            <Target className={styles.accent} />
            <h3 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
              Subject Mastery
            </h3>
          </div>
          
          <div className="grid grid-cols-3 gap-6">
            {masteryData.map((item) => (
              <CircularProgress
                key={item.subject}
                progress={item.progress}
                color={theme === 'zen' ? '#22C55E' : item.color}
                label={item.subject}
              />
            ))}
          </div>
        </div>

        {/* Learning Stats */}
        <div className={`p-6 rounded-2xl border mb-8 ${styles.card}`}>
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp className={styles.accent} />
            <h3 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
              Learning Statistics
            </h3>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className={`p-4 rounded-xl ${theme === 'zen' ? 'bg-gray-50' : 'bg-white/5'}`}>
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${theme === 'cyberpunk' ? 'bg-cyan-500/20' : theme === 'zen' ? 'bg-green-100' : 'bg-red-500/20'}`}>
                  <BookOpen className={`w-5 h-5 ${theme === 'zen' ? 'text-green-600' : styles.accent}`} />
                </div>
                <span className={`text-2xl ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                  {stats.reelsCompleted}
                </span>
              </div>
              <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                Reels Completed
              </p>
            </div>

            <div className={`p-4 rounded-xl ${theme === 'zen' ? 'bg-gray-50' : 'bg-white/5'}`}>
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${theme === 'cyberpunk' ? 'bg-cyan-500/20' : theme === 'zen' ? 'bg-green-100' : 'bg-red-500/20'}`}>
                  <CheckCircle className={`w-5 h-5 ${theme === 'zen' ? 'text-green-600' : styles.accent}`} />
                </div>
                <span className={`text-2xl ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                  {stats.microCoursesCompleted}
                </span>
              </div>
              <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                Micro-Courses Done
              </p>
            </div>

            <div className={`p-4 rounded-xl ${theme === 'zen' ? 'bg-gray-50' : 'bg-white/5'}`}>
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${theme === 'cyberpunk' ? 'bg-cyan-500/20' : theme === 'zen' ? 'bg-green-100' : 'bg-red-500/20'}`}>
                  <Award className={`w-5 h-5 ${theme === 'zen' ? 'text-green-600' : styles.accent}`} />
                </div>
                <span className={`text-2xl ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                  {stats.explainBackAttempts}
                </span>
              </div>
              <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                Explain-Back Tries
              </p>
            </div>

            <div className={`p-4 rounded-xl ${theme === 'zen' ? 'bg-gray-50' : 'bg-white/5'}`}>
              <div className="flex items-center gap-3 mb-2">
                <div className={`p-2 rounded-lg ${theme === 'cyberpunk' ? 'bg-cyan-500/20' : theme === 'zen' ? 'bg-green-100' : 'bg-red-500/20'}`}>
                  <Clock className={`w-5 h-5 ${theme === 'zen' ? 'text-green-600' : styles.accent}`} />
                </div>
                <span className={`text-2xl ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                  {stats.aiDoubtsAsked}
                </span>
              </div>
              <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                AI Doubts Asked
              </p>
            </div>
          </div>
        </div>

        {/* Weekly Goals */}
        <div className={`p-6 rounded-2xl border ${styles.card}`}>
          <div className="flex items-center gap-2 mb-4">
            <Target className={styles.accent} />
            <h3 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
              This Week's Goals
            </h3>
          </div>

          <div className="space-y-3">
            <div>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm ${theme === 'zen' ? 'text-gray-700' : 'text-gray-300'}`}>
                  Complete 10 reels
                </span>
                <span className={`text-sm ${styles.accent}`}>7/10</span>
              </div>
              <div className={`h-2 ${theme === 'zen' ? 'bg-gray-200' : 'bg-gray-700'} rounded-full overflow-hidden`}>
                <div className={`h-full ${theme === 'cyberpunk' ? 'bg-cyan-500' : theme === 'zen' ? 'bg-green-500' : 'bg-red-500'} transition-all`} style={{ width: '70%' }} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm ${theme === 'zen' ? 'text-gray-700' : 'text-gray-300'}`}>
                  Practice 5 explain-backs
                </span>
                <span className={`text-sm ${styles.accent}`}>3/5</span>
              </div>
              <div className={`h-2 ${theme === 'zen' ? 'bg-gray-200' : 'bg-gray-700'} rounded-full overflow-hidden`}>
                <div className={`h-full ${theme === 'cyberpunk' ? 'bg-cyan-500' : theme === 'zen' ? 'bg-green-500' : 'bg-red-500'} transition-all`} style={{ width: '60%' }} />
              </div>
            </div>

            <div>
              <div className="flex items-center justify-between mb-2">
                <span className={`text-sm ${theme === 'zen' ? 'text-gray-700' : 'text-gray-300'}`}>
                  Maintain 7-day streak
                </span>
                <span className={`text-sm ${styles.accent}`}>7/7 ✓</span>
              </div>
              <div className={`h-2 ${theme === 'zen' ? 'bg-gray-200' : 'bg-gray-700'} rounded-full overflow-hidden`}>
                <div className={`h-full ${theme === 'cyberpunk' ? 'bg-cyan-500' : theme === 'zen' ? 'bg-green-500' : 'bg-red-500'} transition-all`} style={{ width: '100%' }} />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
