import { useState } from 'react';
import { WelcomeScreen } from './onboarding/WelcomeScreen';
import { ChooseGoals } from './onboarding/ChooseGoals';
import { TimeCommitment } from './onboarding/TimeCommitment';
import { UserPreferences } from '../App';

interface OnboardingFlowProps {
  onComplete: (preferences: UserPreferences) => void;
}

export function OnboardingFlow({ onComplete }: OnboardingFlowProps) {
  const [step, setStep] = useState(1);
  const [selectedGoals, setSelectedGoals] = useState<string[]>([]);
  const [dailyTime, setDailyTime] = useState('10 minutes');

  const handleContinueFromWelcome = () => {
    setStep(2);
  };

  const handleGoalsSelected = (goals: string[]) => {
    setSelectedGoals(goals);
    setStep(3);
  };

  const handleTimeSelected = (time: string) => {
    setDailyTime(time);
    onComplete({
      goals: selectedGoals,
      dailyTime: time,
      theme: 'default'
    });
  };

  return (
    <div className="onboarding-container">
      {step === 1 && <WelcomeScreen onContinue={handleContinueFromWelcome} />}
      {step === 2 && <ChooseGoals onContinue={handleGoalsSelected} initialSelected={selectedGoals} />}
      {step === 3 && <TimeCommitment onContinue={handleTimeSelected} />}
    </div>
  );
}
