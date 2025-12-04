import { Home, List, BookOpen, BarChart3, User } from 'lucide-react';
import { Theme } from '../App';

interface NavigationProps {
  currentScreen: string;
  onNavigate: (screen: 'feed' | 'playlists' | 'course' | 'explain' | 'creator' | 'dashboard' | 'settings') => void;
  theme: Theme;
}

export function Navigation({ currentScreen, onNavigate, theme }: NavigationProps) {
  const navItems = [
    { id: 'feed', icon: Home, label: 'Home' },
    { id: 'playlists', icon: List, label: 'Plans' },
    { id: 'course', icon: BookOpen, label: 'Courses' },
    { id: 'dashboard', icon: BarChart3, label: 'Progress' },
    { id: 'settings', icon: User, label: 'Profile' },
  ] as const;

  const getThemeStyles = () => {
    switch (theme) {
      case 'cyberpunk':
        return {
          bg: 'bg-black/95 border-t border-cyan-500/30',
          active: 'text-cyan-400',
          inactive: 'text-gray-500',
          activeGlow: 'shadow-[0_0_10px_rgba(0,255,240,0.5)]'
        };
      case 'retro':
        return {
          bg: 'bg-black/95 border-t border-red-600/30',
          active: 'text-red-500',
          inactive: 'text-gray-500',
          activeGlow: ''
        };
      case 'zen':
        return {
          bg: 'bg-white border-t border-gray-200',
          active: 'text-green-500',
          inactive: 'text-gray-400',
          activeGlow: ''
        };
      default:
        return {
          bg: 'bg-black/95 border-t border-white/10',
          active: 'text-red-500',
          inactive: 'text-gray-500',
          activeGlow: ''
        };
    }
  };

  const styles = getThemeStyles();

  return (
    <nav className={`fixed bottom-0 left-0 right-0 ${styles.bg} backdrop-blur-lg z-50`}>
      <div className="flex justify-around items-center py-3 px-2 max-w-2xl mx-auto">
        {navItems.map(item => {
          const Icon = item.icon;
          const isActive = currentScreen === item.id;
          
          return (
            <button
              key={item.id}
              onClick={() => onNavigate(item.id as any)}
              className={`flex flex-col items-center gap-1 px-4 py-2 rounded-xl transition-all ${
                isActive ? styles.active : styles.inactive
              } ${isActive && styles.activeGlow}`}
            >
              <Icon className="w-6 h-6" />
              <span className="text-xs">{item.label}</span>
            </button>
          );
        })}
      </div>
    </nav>
  );
}
