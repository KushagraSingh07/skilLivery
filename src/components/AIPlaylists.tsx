import { useState } from 'react';
import { Play, RefreshCw, Calendar, Clock, Trophy, ChevronRight } from 'lucide-react';
import { Theme } from '../App';

interface AIPlaylistsProps {
  theme: Theme;
}

const playlist = [
  {
    day: 1,
    title: 'Arrays & Pointers Fundamentals',
    reels: [
      { title: 'Two-Pointers Introduction', duration: '1:30', completed: true },
      { title: 'Sliding Window Pattern', duration: '2:00', completed: true },
    ],
    quiz: { questions: 5, completed: true, score: 4 }
  },
  {
    day: 2,
    title: 'Binary Search Deep Dive',
    reels: [
      { title: 'Binary Search Basics', duration: '1:45', completed: true },
      { title: 'Search Variants', duration: '2:15', completed: false },
    ],
    quiz: { questions: 5, completed: false }
  },
  {
    day: 3,
    title: 'Recursion Fundamentals',
    reels: [
      { title: 'Understanding Recursion', duration: '2:00', completed: false },
      { title: 'Base Cases', duration: '1:30', completed: false },
    ],
    quiz: { questions: 5, completed: false }
  },
  {
    day: 4,
    title: 'Stack & Queue Basics',
    reels: [
      { title: 'Stack Operations', duration: '1:40', completed: false },
      { title: 'Queue Implementation', duration: '1:50', completed: false },
    ],
    quiz: { questions: 5, completed: false }
  },
];

export function AIPlaylists({ theme }: AIPlaylistsProps) {
  const [expandedDay, setExpandedDay] = useState<number | null>(1);

  const getThemeStyles = () => {
    switch (theme) {
      case 'cyberpunk':
        return {
          bg: 'bg-gradient-to-b from-black to-purple-950',
          card: 'bg-cyan-500/10 border-cyan-500/30',
          accent: 'text-cyan-400',
          button: 'bg-cyan-500 hover:bg-cyan-600',
          progressBg: 'bg-cyan-500/20',
          progressFill: 'bg-cyan-400'
        };
      case 'retro':
        return {
          bg: 'bg-black',
          card: 'bg-red-500/10 border-red-600/30',
          accent: 'text-red-400',
          button: 'bg-red-600 hover:bg-red-700',
          progressBg: 'bg-red-500/20',
          progressFill: 'bg-red-500'
        };
      case 'zen':
        return {
          bg: 'bg-gradient-to-b from-gray-50 to-gray-100',
          card: 'bg-white border-gray-200',
          accent: 'text-green-500',
          button: 'bg-green-500 hover:bg-green-600',
          progressBg: 'bg-gray-200',
          progressFill: 'bg-green-500'
        };
      default:
        return {
          bg: 'bg-gradient-to-b from-black to-gray-900',
          card: 'bg-white/5 border-white/10',
          accent: 'text-red-500',
          button: 'bg-red-600 hover:bg-red-700',
          progressBg: 'bg-gray-700',
          progressFill: 'bg-red-500'
        };
    }
  };

  const styles = getThemeStyles();

  const currentDay = playlist.findIndex(p => !p.reels.every(r => r.completed)) + 1 || 1;
  const completedDays = playlist.filter(p => p.reels.every(r => r.completed) && p.quiz.completed).length;

  return (
    <div className={`min-h-screen ${styles.bg} pb-20`}>
      <div className="max-w-2xl mx-auto px-6 py-8">
        {/* Header */}
        <div className="mb-8">
          <div className="flex items-center gap-2 mb-2">
            <Trophy className={styles.accent} />
            <h2 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
              Your AI-Curated Plan
            </h2>
          </div>
          <p className={theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}>
            30-Day DSA Mastery Journey
          </p>
        </div>

        {/* Overall Progress */}
        <div className={`p-6 rounded-2xl border mb-8 ${styles.card}`}>
          <div className="flex items-center justify-between mb-4">
            <div>
              <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>Overall Progress</p>
              <p className={`text-2xl ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                {completedDays}/30 Days
              </p>
            </div>
            <div className={`text-4xl ${styles.accent}`}>
              {Math.round((completedDays / 30) * 100)}%
            </div>
          </div>
          
          {/* Progress Bar */}
          <div className={`h-2 ${styles.progressBg} rounded-full overflow-hidden`}>
            <div 
              className={`h-full ${styles.progressFill} transition-all duration-500`}
              style={{ width: `${(completedDays / 30) * 100}%` }}
            />
          </div>
        </div>

        {/* Action Buttons */}
        <div className="flex gap-3 mb-8">
          <button className={`flex-1 ${styles.button} text-white py-3 rounded-xl flex items-center justify-center gap-2`}>
            <Play className="w-5 h-5" />
            Start Day {currentDay}
          </button>
          <button className={`px-6 py-3 rounded-xl border ${styles.card} ${theme === 'zen' ? 'text-gray-800' : 'text-white'} flex items-center gap-2`}>
            <RefreshCw className="w-5 h-5" />
            Regenerate
          </button>
        </div>

        {/* Day Cards */}
        <div className="space-y-4">
          {playlist.map((day) => {
            const isExpanded = expandedDay === day.day;
            const isCompleted = day.reels.every(r => r.completed) && day.quiz.completed;
            const isCurrent = day.day === currentDay;
            
            return (
              <div
                key={day.day}
                className={`rounded-2xl border transition-all ${styles.card} ${
                  isCurrent && !isCompleted ? 'ring-2 ring-offset-2 ring-offset-black ' + (theme === 'cyberpunk' ? 'ring-cyan-500' : theme === 'zen' ? 'ring-green-500' : 'ring-red-500') : ''
                }`}
              >
                <button
                  onClick={() => setExpandedDay(isExpanded ? null : day.day)}
                  className="w-full p-6 flex items-center justify-between"
                >
                  <div className="flex items-center gap-4">
                    <div className={`w-12 h-12 rounded-full ${isCompleted ? styles.button : styles.progressBg} flex items-center justify-center text-white`}>
                      {isCompleted ? '✓' : day.day}
                    </div>
                    <div className="text-left">
                      <div className="flex items-center gap-2 mb-1">
                        {isCurrent && !isCompleted && (
                          <span className={`text-xs px-2 py-1 rounded-full ${styles.button} text-white`}>
                            Current
                          </span>
                        )}
                      </div>
                      <h3 className={`${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                        Day {day.day}
                      </h3>
                      <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                        {day.title}
                      </p>
                    </div>
                  </div>
                  <ChevronRight className={`w-5 h-5 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'} transition-transform ${isExpanded ? 'rotate-90' : ''}`} />
                </button>

                {isExpanded && (
                  <div className="px-6 pb-6 space-y-3">
                    {/* Reels */}
                    {day.reels.map((reel, i) => (
                      <div
                        key={i}
                        className={`flex items-center justify-between p-4 rounded-xl ${theme === 'zen' ? 'bg-gray-50' : 'bg-white/5'}`}
                      >
                        <div className="flex items-center gap-3">
                          <div className={`w-8 h-8 rounded-lg ${reel.completed ? styles.button : styles.progressBg} flex items-center justify-center`}>
                            {reel.completed ? (
                              <span className="text-white text-sm">✓</span>
                            ) : (
                              <Play className="w-4 h-4 text-gray-400" />
                            )}
                          </div>
                          <div>
                            <p className={`text-sm ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                              {reel.title}
                            </p>
                            <div className="flex items-center gap-2 text-xs text-gray-400">
                              <Clock className="w-3 h-3" />
                              {reel.duration}
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}

                    {/* Quiz */}
                    <div className={`flex items-center justify-between p-4 rounded-xl ${theme === 'zen' ? 'bg-gray-50' : 'bg-white/5'}`}>
                      <div className="flex items-center gap-3">
                        <div className={`w-8 h-8 rounded-lg ${day.quiz.completed ? styles.button : styles.progressBg} flex items-center justify-center`}>
                          {day.quiz.completed ? (
                            <span className="text-white text-sm">✓</span>
                          ) : (
                            <span className="text-gray-400 text-sm">?</span>
                          )}
                        </div>
                        <div>
                          <p className={`text-sm ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                            Quick Quiz
                          </p>
                          <p className="text-xs text-gray-400">
                            {day.quiz.questions} questions
                            {day.quiz.completed && day.quiz.score && ` • ${day.quiz.score}/${day.quiz.questions} correct`}
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
              </div>
            );
          })}
        </div>

        {/* View All Button */}
        <button className={`w-full mt-6 py-4 rounded-xl border ${styles.card} ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
          View Full 30 Days
        </button>
      </div>
    </div>
  );
}
