import { useState } from 'react';
import { Code2, Database, MessageSquare, Brain, Target, Briefcase, Cpu, Users } from 'lucide-react';

interface ChooseGoalsProps {
  onContinue: (goals: string[]) => void;
  initialSelected: string[];
}

const categories = [
  { id: 'dsa', label: 'DSA', icon: Code2 },
  { id: 'sql', label: 'SQL', icon: Database },
  { id: 'python', label: 'Python', icon: Code2 },
  { id: 'communication', label: 'Communication', icon: MessageSquare },
  { id: 'aptitude', label: 'Aptitude', icon: Brain },
  { id: 'interview', label: 'Interview Prep', icon: Target },
  { id: 'aiml', label: 'AI/ML Basics', icon: Cpu },
  { id: 'softskills', label: 'Soft Skills', icon: Users },
];

export function ChooseGoals({ onContinue, initialSelected }: ChooseGoalsProps) {
  const [selected, setSelected] = useState<string[]>(initialSelected);

  const toggleSelection = (id: string) => {
    setSelected(prev =>
      prev.includes(id)
        ? prev.filter(item => item !== id)
        : [...prev, id]
    );
  };

  return (
    <div className="min-h-screen bg-black px-6 py-12">
      <div className="max-w-md mx-auto">
        <h2 className="text-white mb-3">
          Choose Learning Goals
        </h2>
        <p className="text-gray-400 mb-8">
          Select topics you want to master
        </p>

        <div className="grid grid-cols-2 gap-4 mb-8">
          {categories.map(category => {
            const Icon = category.icon;
            const isSelected = selected.includes(category.id);
            
            return (
              <button
                key={category.id}
                onClick={() => toggleSelection(category.id)}
                className={`p-6 rounded-2xl border-2 transition-all ${
                  isSelected
                    ? 'bg-red-600/20 border-red-600'
                    : 'bg-white/5 border-white/10 hover:border-white/30'
                }`}
              >
                <Icon className={`w-8 h-8 mb-3 ${isSelected ? 'text-red-500' : 'text-gray-400'}`} />
                <div className={`${isSelected ? 'text-white' : 'text-gray-300'}`}>
                  {category.label}
                </div>
              </button>
            );
          })}
        </div>

        <button
          onClick={() => onContinue(selected)}
          disabled={selected.length === 0}
          className="w-full bg-red-600 text-white py-4 rounded-2xl disabled:opacity-50 disabled:cursor-not-allowed shadow-lg shadow-red-600/30"
        >
          Continue
        </button>
      </div>
    </div>
  );
}
