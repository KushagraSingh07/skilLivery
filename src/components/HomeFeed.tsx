import { useState } from 'react';
import { Heart, MessageCircle, Plus, HelpCircle, ChevronUp, ChevronDown } from 'lucide-react';
import { Theme } from '../App';
import { AIAssistantPanel } from './AIAssistantPanel';

interface HomeFeedProps {
  theme: Theme;
}

const reels = [
  {
    id: 1,
    topic: 'Binary Search Basics',
    difficulty: 'Beginner',
    creator: 'Sarah Chen',
    course: 'Binary Search Mastery',
    currentReel: 1,
    totalReels: 10,
    description: 'Learn the fundamentals of binary search algorithm',
    likes: 1243,
    comments: 89
  },
  {
    id: 2,
    topic: 'Two Pointers Technique',
    difficulty: 'Intermediate',
    creator: 'Alex Kumar',
    course: 'DSA Fundamentals',
    currentReel: 3,
    totalReels: 12,
    description: 'Master the two-pointer approach for array problems',
    likes: 2156,
    comments: 134
  },
  {
    id: 3,
    topic: 'SQL Joins Explained',
    difficulty: 'Beginner',
    creator: 'Maria Garcia',
    course: 'SQL Essentials',
    currentReel: 2,
    totalReels: 8,
    description: 'Understanding INNER, LEFT, RIGHT, and FULL joins',
    likes: 1876,
    comments: 92
  }
];

export function HomeFeed({ theme }: HomeFeedProps) {
  const [currentReelIndex, setCurrentReelIndex] = useState(0);
  const [showAIPanel, setShowAIPanel] = useState(false);
  const [liked, setLiked] = useState(false);
  const [saved, setSaved] = useState(false);

  const currentReel = reels[currentReelIndex];

  const nextReel = () => {
    if (currentReelIndex < reels.length - 1) {
      setCurrentReelIndex(prev => prev + 1);
      setLiked(false);
      setSaved(false);
    }
  };

  const prevReel = () => {
    if (currentReelIndex > 0) {
      setCurrentReelIndex(prev => prev - 1);
      setLiked(false);
      setSaved(false);
    }
  };

  const getDifficultyColor = (difficulty: string) => {
    switch (difficulty) {
      case 'Beginner':
        return theme === 'zen' ? 'bg-green-100 text-green-800' : 'bg-green-500/20 text-green-400';
      case 'Intermediate':
        return theme === 'zen' ? 'bg-yellow-100 text-yellow-800' : 'bg-yellow-500/20 text-yellow-400';
      case 'Advanced':
        return theme === 'zen' ? 'bg-red-100 text-red-800' : 'bg-red-500/20 text-red-400';
      default:
        return 'bg-gray-500/20 text-gray-400';
    }
  };

  const getThemeAccent = () => {
    switch (theme) {
      case 'cyberpunk':
        return 'text-cyan-400';
      case 'retro':
        return 'text-red-400';
      case 'zen':
        return 'text-green-500';
      default:
        return 'text-red-500';
    }
  };

  return (
    <div className="relative h-screen bg-gradient-to-b from-gray-900 to-black overflow-hidden">
      {/* Video Content Area */}
      <div className="absolute inset-0 flex items-center justify-center">
        <div className="w-full h-full bg-gradient-to-br from-gray-800 to-gray-900 flex items-center justify-center relative">
          {/* Placeholder for video */}
          <div className="text-center px-8">
            <div className={`text-6xl mb-4 ${getThemeAccent()}`}>{"{ }"}</div>
            <h3 className="text-white mb-2">{currentReel.topic}</h3>
            <p className="text-gray-400">{currentReel.description}</p>
          </div>
        </div>
      </div>

      {/* Navigation Arrows */}
      <div className="absolute left-1/2 -translate-x-1/2 top-8 flex flex-col gap-4 z-10">
        <button
          onClick={prevReel}
          disabled={currentReelIndex === 0}
          className={`p-2 rounded-full bg-black/50 backdrop-blur-sm ${
            currentReelIndex === 0 ? 'opacity-30' : 'opacity-70 hover:opacity-100'
          }`}
        >
          <ChevronUp className="w-6 h-6 text-white" />
        </button>
      </div>

      <div className="absolute left-1/2 -translate-x-1/2 bottom-32 flex flex-col gap-4 z-10">
        <button
          onClick={nextReel}
          disabled={currentReelIndex === reels.length - 1}
          className={`p-2 rounded-full bg-black/50 backdrop-blur-sm ${
            currentReelIndex === reels.length - 1 ? 'opacity-30' : 'opacity-70 hover:opacity-100'
          }`}
        >
          <ChevronDown className="w-6 h-6 text-white" />
        </button>
      </div>

      {/* Top Overlay - Topic & Difficulty */}
      <div className="absolute top-0 left-0 right-0 p-6 bg-gradient-to-b from-black/60 to-transparent z-10">
        <div className="flex items-start justify-between">
          <div className={`px-4 py-2 rounded-full ${theme === 'zen' ? 'bg-white' : 'bg-black/50'} backdrop-blur-sm`}>
            <span className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>{currentReel.topic}</span>
          </div>
          <div className={`px-4 py-2 rounded-full ${getDifficultyColor(currentReel.difficulty)}`}>
            {currentReel.difficulty}
          </div>
        </div>
      </div>

      {/* Right Side Action Bar */}
      <div className="absolute right-4 bottom-40 flex flex-col gap-6 z-10">
        <button
          onClick={() => setLiked(!liked)}
          className="flex flex-col items-center gap-1"
        >
          <div className={`p-3 rounded-full ${theme === 'zen' ? 'bg-white' : 'bg-black/50'} backdrop-blur-sm`}>
            <Heart className={`w-6 h-6 ${liked ? `${getThemeAccent()} fill-current` : 'text-white'}`} />
          </div>
          <span className={`text-xs ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
            {liked ? currentReel.likes + 1 : currentReel.likes}
          </span>
        </button>

        <button className="flex flex-col items-center gap-1">
          <div className={`p-3 rounded-full ${theme === 'zen' ? 'bg-white' : 'bg-black/50'} backdrop-blur-sm`}>
            <MessageCircle className="w-6 h-6 text-white" />
          </div>
          <span className={`text-xs ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>{currentReel.comments}</span>
        </button>

        <button
          onClick={() => setSaved(!saved)}
          className="flex flex-col items-center gap-1"
        >
          <div className={`p-3 rounded-full ${theme === 'zen' ? 'bg-white' : 'bg-black/50'} backdrop-blur-sm`}>
            <Plus className={`w-6 h-6 ${saved ? getThemeAccent() : 'text-white'}`} />
          </div>
          <span className={`text-xs ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>Save</span>
        </button>

        <button
          onClick={() => setShowAIPanel(true)}
          className="flex flex-col items-center gap-1"
        >
          <div className={`p-3 rounded-full ${theme === 'cyberpunk' ? 'bg-cyan-500/20 glow-button' : theme === 'zen' ? 'bg-green-500' : 'bg-red-600'}`}>
            <HelpCircle className="w-6 h-6 text-white" />
          </div>
          <span className={`text-xs ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>Ask AI</span>
        </button>
      </div>

      {/* Bottom Info */}
      <div className="absolute bottom-20 left-0 right-0 p-6 bg-gradient-to-t from-black/80 to-transparent z-10">
        <p className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
          @{currentReel.creator}
        </p>
        <p className="text-gray-400 mb-2">{currentReel.course}</p>
        <div className="flex gap-1">
          {Array.from({ length: currentReel.totalReels }).map((_, i) => (
            <div
              key={i}
              className={`h-1 flex-1 rounded-full ${
                i < currentReel.currentReel
                  ? theme === 'cyberpunk' ? 'bg-cyan-400' : theme === 'zen' ? 'bg-green-500' : 'bg-red-500'
                  : 'bg-gray-600'
              }`}
            />
          ))}
        </div>
        <p className="text-gray-400 text-sm mt-1">
          Reel {currentReel.currentReel}/{currentReel.totalReels}
        </p>
      </div>

      {/* AI Assistant Panel */}
      {showAIPanel && (
        <AIAssistantPanel
          theme={theme}
          onClose={() => setShowAIPanel(false)}
          currentTopic={currentReel.topic}
        />
      )}
    </div>
  );
}
