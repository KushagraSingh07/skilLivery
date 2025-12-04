import { useState, useEffect } from 'react';
import { OnboardingFlow } from './components/OnboardingFlow';
import { HomeFeed } from './components/HomeFeed';
import { AIPlaylists } from './components/AIPlaylists';
import { MicroCourse } from './components/MicroCourse';
import { ExplainBack } from './components/ExplainBack';
import { CreatorUpload } from './components/CreatorUpload';
import { Dashboard } from './components/Dashboard';
import { Settings } from './components/Settings';
import { Navigation } from './components/Navigation';

export type Theme = 'default' | 'cyberpunk' | 'retro' | 'zen';

export interface UserPreferences {
  goals: string[];
  dailyTime: string;
  theme: Theme;
}

function App() {
  const [hasCompletedOnboarding, setHasCompletedOnboarding] = useState(false);
  const [currentScreen, setCurrentScreen] = useState<'feed' | 'playlists' | 'course' | 'explain' | 'creator' | 'dashboard' | 'settings'>('feed');
  const [userPreferences, setUserPreferences] = useState<UserPreferences>({
    goals: [],
    dailyTime: '10 minutes',
    theme: 'default'
  });

  const handleOnboardingComplete = (preferences: UserPreferences) => {
    setUserPreferences(preferences);
    setHasCompletedOnboarding(true);
  };

  const handleThemeChange = (theme: Theme) => {
    setUserPreferences(prev => ({ ...prev, theme }));
  };

  if (!hasCompletedOnboarding) {
    return <OnboardingFlow onComplete={handleOnboardingComplete} />;
  }

  return (
    <div className={`app-container ${userPreferences.theme}`} data-theme={userPreferences.theme}>
      <div className="screen-content">
        {currentScreen === 'feed' && <HomeFeed theme={userPreferences.theme} />}
        {currentScreen === 'playlists' && <AIPlaylists theme={userPreferences.theme} />}
        {currentScreen === 'course' && <MicroCourse theme={userPreferences.theme} />}
        {currentScreen === 'explain' && <ExplainBack theme={userPreferences.theme} />}
        {currentScreen === 'creator' && <CreatorUpload theme={userPreferences.theme} />}
        {currentScreen === 'dashboard' && <Dashboard theme={userPreferences.theme} userGoals={userPreferences.goals} />}
        {currentScreen === 'settings' && (
          <Settings 
            theme={userPreferences.theme} 
            onThemeChange={handleThemeChange}
            userPreferences={userPreferences}
            setUserPreferences={setUserPreferences}
          />
        )}
      </div>
      <Navigation currentScreen={currentScreen} onNavigate={setCurrentScreen} theme={userPreferences.theme} />
    </div>
  );
}

export default App;
