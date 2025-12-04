import { useState } from 'react';
import { Palette, Bell, Target, Brain, User, ChevronRight, Check } from 'lucide-react';
import { Theme, UserPreferences } from '../App';

interface SettingsProps {
  theme: Theme;
  onThemeChange: (theme: Theme) => void;
  userPreferences: UserPreferences;
  setUserPreferences: (prefs: UserPreferences) => void;
}

export function Settings({ theme, onThemeChange, userPreferences, setUserPreferences }: SettingsProps) {
  const [activeTab, setActiveTab] = useState<'profile' | 'themes' | 'notifications' | 'goals' | 'ai'>('profile');

  const getThemeStyles = () => {
    switch (theme) {
      case 'cyberpunk':
        return {
          bg: 'bg-gradient-to-b from-black to-purple-950',
          card: 'bg-cyan-500/10 border-cyan-500/30',
          accent: 'text-cyan-400',
          button: 'bg-cyan-500 hover:bg-cyan-600',
          activeTab: 'bg-cyan-500/20 border-cyan-500'
        };
      case 'retro':
        return {
          bg: 'bg-black',
          card: 'bg-red-500/10 border-red-600/30',
          accent: 'text-red-400',
          button: 'bg-red-600 hover:bg-red-700',
          activeTab: 'bg-red-500/20 border-red-600'
        };
      case 'zen':
        return {
          bg: 'bg-gradient-to-b from-gray-50 to-gray-100',
          card: 'bg-white border-gray-200',
          accent: 'text-green-500',
          button: 'bg-green-500 hover:bg-green-600',
          activeTab: 'bg-green-50 border-green-500'
        };
      default:
        return {
          bg: 'bg-gradient-to-b from-black to-gray-900',
          card: 'bg-white/5 border-white/10',
          accent: 'text-red-500',
          button: 'bg-red-600 hover:bg-red-700',
          activeTab: 'bg-red-500/20 border-red-600'
        };
    }
  };

  const styles = getThemeStyles();

  const tabs = [
    { id: 'profile', label: 'Profile', icon: User },
    { id: 'themes', label: 'Themes', icon: Palette },
    { id: 'notifications', label: 'Notifications', icon: Bell },
    { id: 'goals', label: 'Goals', icon: Target },
    { id: 'ai', label: 'AI Preferences', icon: Brain },
  ] as const;

  const themeOptions: { id: Theme; name: string; description: string; preview: string[] }[] = [
    {
      id: 'default',
      name: 'Default Dark',
      description: 'Clean and modern dark theme',
      preview: ['bg-black', 'bg-red-600', 'bg-gray-800']
    },
    {
      id: 'cyberpunk',
      name: 'Cyberpunk',
      description: 'Neon cyan + magenta glow',
      preview: ['bg-black', 'bg-cyan-500', 'bg-purple-900']
    },
    {
      id: 'retro',
      name: 'Retro (Stranger Things)',
      description: 'VHS grain with retro vibes',
      preview: ['bg-black', 'bg-red-600', 'bg-yellow-200']
    },
    {
      id: 'zen',
      name: 'Zen Mode',
      description: 'Minimal white + soft green',
      preview: ['bg-white', 'bg-green-500', 'bg-gray-100']
    }
  ];

  return (
    <div className={`min-h-screen ${styles.bg} px-6 py-8 pb-24`}>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <h2 className={`mb-8 ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
          Settings & Profile
        </h2>

        {/* Tabs */}
        <div className="flex gap-2 mb-8 overflow-x-auto pb-2">
          {tabs.map(tab => {
            const Icon = tab.icon;
            const isActive = activeTab === tab.id;
            
            return (
              <button
                key={tab.id}
                onClick={() => setActiveTab(tab.id)}
                className={`flex items-center gap-2 px-4 py-3 rounded-xl border-2 whitespace-nowrap transition-all ${
                  isActive ? styles.activeTab : styles.card
                }`}
              >
                <Icon className={`w-4 h-4 ${isActive ? styles.accent : theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`} />
                <span className={isActive ? (theme === 'zen' ? 'text-gray-800' : 'text-white') : (theme === 'zen' ? 'text-gray-600' : 'text-gray-400')}>
                  {tab.label}
                </span>
              </button>
            );
          })}
        </div>

        {/* Profile Tab */}
        {activeTab === 'profile' && (
          <div className="space-y-4">
            <div className={`p-6 rounded-2xl border ${styles.card}`}>
              <div className="flex items-center gap-4 mb-6">
                <div className={`w-20 h-20 rounded-full ${styles.button} flex items-center justify-center text-white text-2xl`}>
                  JD
                </div>
                <div>
                  <h3 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
                    John Doe
                  </h3>
                  <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                    john.doe@example.com
                  </p>
                </div>
              </div>

              <div className="space-y-3">
                <button className={`w-full p-4 rounded-xl ${theme === 'zen' ? 'bg-gray-50' : 'bg-white/5'} flex items-center justify-between`}>
                  <span className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>Edit Profile</span>
                  <ChevronRight className={theme === 'zen' ? 'text-gray-600' : 'text-gray-400'} />
                </button>
                <button className={`w-full p-4 rounded-xl ${theme === 'zen' ? 'bg-gray-50' : 'bg-white/5'} flex items-center justify-between`}>
                  <span className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>Change Password</span>
                  <ChevronRight className={theme === 'zen' ? 'text-gray-600' : 'text-gray-400'} />
                </button>
              </div>
            </div>
          </div>
        )}

        {/* Themes Tab */}
        {activeTab === 'themes' && (
          <div className="space-y-4">
            <p className={`mb-4 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
              Choose your visual experience
            </p>
            {themeOptions.map(option => (
              <button
                key={option.id}
                onClick={() => onThemeChange(option.id)}
                className={`w-full p-6 rounded-2xl border-2 transition-all ${
                  theme === option.id 
                    ? styles.activeTab
                    : styles.card + ' hover:scale-[1.02]'
                }`}
              >
                <div className="flex items-center justify-between mb-4">
                  <div className="text-left">
                    <h3 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
                      {option.name}
                    </h3>
                    <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                      {option.description}
                    </p>
                  </div>
                  {theme === option.id && (
                    <div className={`w-8 h-8 rounded-full ${styles.button} flex items-center justify-center`}>
                      <Check className="w-5 h-5 text-white" />
                    </div>
                  )}
                </div>
                
                {/* Theme Preview */}
                <div className="flex gap-2">
                  {option.preview.map((color, i) => (
                    <div
                      key={i}
                      className={`h-12 flex-1 rounded-lg ${color} ${
                        color.includes('white') ? 'border border-gray-300' : ''
                      }`}
                    />
                  ))}
                </div>
              </button>
            ))}
          </div>
        )}

        {/* Notifications Tab */}
        {activeTab === 'notifications' && (
          <div className={`p-6 rounded-2xl border ${styles.card} space-y-4`}>
            {[
              { label: 'Daily Reminders', description: 'Get reminded to complete your daily learning' },
              { label: 'Streak Alerts', description: 'Notify me when my streak is at risk' },
              { label: 'New Content', description: 'Updates about new reels and courses' },
              { label: 'AI Insights', description: 'Weekly learning insights from AI' }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <p className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
                    {item.label}
                  </p>
                  <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                    {item.description}
                  </p>
                </div>
                <div className={`w-12 h-6 rounded-full ${i % 2 === 0 ? styles.button : theme === 'zen' ? 'bg-gray-300' : 'bg-gray-600'} relative`}>
                  <div className={`w-5 h-5 bg-white rounded-full absolute top-0.5 transition-all ${
                    i % 2 === 0 ? 'right-0.5' : 'left-0.5'
                  }`} />
                </div>
              </div>
            ))}
          </div>
        )}

        {/* Goals Tab */}
        {activeTab === 'goals' && (
          <div className="space-y-4">
            <div className={`p-6 rounded-2xl border ${styles.card}`}>
              <h3 className={`mb-4 ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                Daily Time Commitment
              </h3>
              <div className="grid grid-cols-2 gap-3">
                {['5 minutes', '10 minutes', '20 minutes', 'Flexible'].map(time => (
                  <button
                    key={time}
                    onClick={() => setUserPreferences({ ...userPreferences, dailyTime: time })}
                    className={`p-4 rounded-xl border-2 ${
                      userPreferences.dailyTime === time
                        ? styles.activeTab
                        : styles.card
                    }`}
                  >
                    <span className={userPreferences.dailyTime === time ? (theme === 'zen' ? 'text-gray-800' : 'text-white') : (theme === 'zen' ? 'text-gray-600' : 'text-gray-400')}>
                      {time}
                    </span>
                  </button>
                ))}
              </div>
            </div>

            <div className={`p-6 rounded-2xl border ${styles.card}`}>
              <h3 className={`mb-4 ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                Learning Topics
              </h3>
              <p className={`text-sm mb-3 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                Currently learning: {userPreferences.goals.join(', ')}
              </p>
              <button className={`${styles.button} text-white px-6 py-3 rounded-xl`}>
                Update Topics
              </button>
            </div>
          </div>
        )}

        {/* AI Preferences Tab */}
        {activeTab === 'ai' && (
          <div className={`p-6 rounded-2xl border ${styles.card} space-y-4`}>
            {[
              { label: 'Auto-generate Summaries', description: 'AI creates summaries for reels you watch' },
              { label: 'Smart Recommendations', description: 'Get personalized learning path suggestions' },
              { label: 'Explain-back Feedback', description: 'Detailed AI feedback on your explanations' },
              { label: 'Auto-generate Quizzes', description: 'Create practice questions from content' }
            ].map((item, i) => (
              <div key={i} className="flex items-center justify-between">
                <div>
                  <p className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
                    {item.label}
                  </p>
                  <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                    {item.description}
                  </p>
                </div>
                <div className={`w-12 h-6 rounded-full ${styles.button} relative`}>
                  <div className="w-5 h-5 bg-white rounded-full absolute top-0.5 right-0.5" />
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
