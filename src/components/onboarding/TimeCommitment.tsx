import { useState } from 'react';
import { Clock } from 'lucide-react';

interface TimeCommitmentProps {
  onContinue: (time: string) => void;
}

const timeOptions = ['5 minutes', '10 minutes', '20 minutes', 'Flexible'];

export function TimeCommitment({ onContinue }: TimeCommitmentProps) {
  const [selected, setSelected] = useState('10 minutes');

  return (
    <div className="min-h-screen bg-black px-6 py-12 flex flex-col">
      <div className="max-w-md mx-auto flex-1 flex flex-col">
        <Clock className="w-16 h-16 text-red-500 mb-6 mx-auto" />
        
        <h2 className="text-white mb-3 text-center">
          Time Commitment
        </h2>
        <p className="text-gray-400 mb-12 text-center">
          How much time do you want to learn daily?
        </p>

        <div className="space-y-4 mb-auto">
          {timeOptions.map(option => (
            <button
              key={option}
              onClick={() => setSelected(option)}
              className={`w-full p-6 rounded-2xl border-2 transition-all text-left ${
                selected === option
                  ? 'bg-red-600/20 border-red-600'
                  : 'bg-white/5 border-white/10 hover:border-white/30'
              }`}
            >
              <div className={`${selected === option ? 'text-white' : 'text-gray-300'}`}>
                {option}
              </div>
            </button>
          ))}
        </div>

        <button
          onClick={() => onContinue(selected)}
          className="w-full bg-red-600 text-white py-4 rounded-2xl mt-8 shadow-lg shadow-red-600/30"
        >
          Start Learning
        </button>
      </div>
    </div>
  );
}
