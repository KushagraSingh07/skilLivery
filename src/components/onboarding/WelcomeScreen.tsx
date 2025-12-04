import { Play } from 'lucide-react';

interface WelcomeScreenProps {
  onContinue: () => void;
}

export function WelcomeScreen({ onContinue }: WelcomeScreenProps) {
  return (
    <div className="min-h-screen bg-black relative overflow-hidden flex flex-col items-center justify-center px-6">
      {/* Background blur effect */}
      <div className="absolute inset-0 opacity-10">
        <div className="absolute top-20 left-10 w-32 h-64 bg-red-500/30 blur-3xl rounded-full" />
        <div className="absolute top-40 right-10 w-32 h-64 bg-red-500/20 blur-3xl rounded-full" />
        <div className="absolute bottom-40 left-1/3 w-32 h-64 bg-red-500/25 blur-3xl rounded-full" />
      </div>

      <div className="relative z-10 flex flex-col items-center max-w-md w-full">
        {/* Logo */}
        <div className="mb-8 flex items-center justify-center">
          <div className="relative">
            <div className="w-20 h-20 rounded-2xl bg-gradient-to-br from-red-600 to-red-800 flex items-center justify-center">
              <Play className="w-10 h-10 text-white fill-white" />
            </div>
            <div className="absolute -inset-1 bg-red-600/20 rounded-2xl blur-xl -z-10" />
          </div>
        </div>

        {/* Tagline */}
        <h1 className="text-white text-center mb-4">
          Learn in a Minute.
        </h1>

        {/* Subtext */}
        <p className="text-gray-400 text-center mb-12">
          AI-powered bite-sized learning
        </p>

        {/* Primary Button */}
        <button
          onClick={onContinue}
          className="w-full bg-red-600 text-white py-4 rounded-2xl mb-4 transition-all hover:bg-red-700 shadow-lg shadow-red-600/30"
        >
          Get Started
        </button>

        {/* Secondary Button */}
        <button
          onClick={onContinue}
          className="w-full bg-white/10 text-white py-4 rounded-2xl backdrop-blur-sm border border-white/20 transition-all hover:bg-white/20"
        >
          Continue with Google
        </button>
      </div>
    </div>
  );
}
