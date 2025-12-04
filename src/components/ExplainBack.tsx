import { useState } from 'react';
import { Mic, StopCircle, RotateCcw, CheckCircle, AlertCircle } from 'lucide-react';
import { Theme } from '../App';

interface ExplainBackProps {
  theme: Theme;
}

type RecordingState = 'idle' | 'recording' | 'evaluating' | 'complete';

export function ExplainBack({ theme }: ExplainBackProps) {
  const [recordingState, setRecordingState] = useState<RecordingState>('idle');
  const [recordingTime, setRecordingTime] = useState(0);
  const [evaluation, setEvaluation] = useState<{
    badge: 'great' | 'good' | 'almost';
    feedback: string[];
    suggestedReel?: { title: string; number: number };
  } | null>(null);

  const startRecording = () => {
    setRecordingState('recording');
    setRecordingTime(0);
    setEvaluation(null);
    
    // Simulate recording timer
    const interval = setInterval(() => {
      setRecordingTime(prev => {
        if (prev >= 60) {
          clearInterval(interval);
          return 60;
        }
        return prev + 1;
      });
    }, 1000);
  };

  const stopRecording = () => {
    setRecordingState('evaluating');
    
    // Simulate AI evaluation
    setTimeout(() => {
      setEvaluation({
        badge: 'good',
        feedback: [
          'You correctly explained the divide-and-conquer approach',
          'Great job mentioning the O(log n) time complexity',
          'You missed: the mid calculation overflow prevention technique',
          'Consider explaining why we use (left + right) // 2 carefully'
        ],
        suggestedReel: { title: 'Mid Calculation Techniques', number: 2 }
      });
      setRecordingState('complete');
    }, 2000);
  };

  const reset = () => {
    setRecordingState('idle');
    setRecordingTime(0);
    setEvaluation(null);
  };

  const getThemeStyles = () => {
    switch (theme) {
      case 'cyberpunk':
        return {
          bg: 'bg-gradient-to-b from-black to-purple-950',
          card: 'bg-cyan-500/10 border-cyan-500/30',
          accent: 'text-cyan-400',
          button: 'bg-cyan-500 hover:bg-cyan-600',
          micButton: 'bg-gradient-to-br from-cyan-500 to-cyan-600 shadow-[0_0_30px_rgba(0,255,240,0.5)]'
        };
      case 'retro':
        return {
          bg: 'bg-black',
          card: 'bg-red-500/10 border-red-600/30',
          accent: 'text-red-400',
          button: 'bg-red-600 hover:bg-red-700',
          micButton: 'bg-gradient-to-br from-red-600 to-red-700 shadow-lg shadow-red-600/50'
        };
      case 'zen':
        return {
          bg: 'bg-gradient-to-b from-gray-50 to-gray-100',
          card: 'bg-white border-gray-200',
          accent: 'text-green-500',
          button: 'bg-green-500 hover:bg-green-600',
          micButton: 'bg-gradient-to-br from-green-500 to-green-600 shadow-lg shadow-green-500/30'
        };
      default:
        return {
          bg: 'bg-gradient-to-b from-black to-gray-900',
          card: 'bg-white/5 border-white/10',
          accent: 'text-red-500',
          button: 'bg-red-600 hover:bg-red-700',
          micButton: 'bg-gradient-to-br from-red-600 to-red-700 shadow-lg shadow-red-600/50'
        };
    }
  };

  const styles = getThemeStyles();

  const formatTime = (seconds: number) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, '0')}`;
  };

  return (
    <div className={`min-h-screen ${styles.bg} px-6 py-12 pb-24`}>
      <div className="max-w-md mx-auto">
        {/* Header */}
        <div className="text-center mb-12">
          <h2 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
            Explain This Concept Back
          </h2>
          <p className={`mt-2 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
            Active recall helps solidify your learning
          </p>
        </div>

        {/* Concept Card */}
        <div className={`p-6 rounded-2xl border mb-8 ${styles.card}`}>
          <h3 className={`mb-2 ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
            Binary Search Algorithm
          </h3>
          <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
            Explain how binary search works, including its time complexity and when to use it.
          </p>
        </div>

        {recordingState === 'idle' && (
          <div className="flex flex-col items-center">
            {/* Mic Button */}
            <button
              onClick={startRecording}
              className={`w-32 h-32 rounded-full ${styles.micButton} flex items-center justify-center mb-6 transition-transform hover:scale-105 active:scale-95`}
            >
              <Mic className="w-16 h-16 text-white" />
            </button>
            <p className={theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}>
              Tap to start recording
            </p>
          </div>
        )}

        {recordingState === 'recording' && (
          <div className="flex flex-col items-center">
            {/* Recording Animation */}
            <div className="relative mb-6">
              <div className={`w-32 h-32 rounded-full ${styles.micButton} flex items-center justify-center animate-pulse`}>
                <Mic className="w-16 h-16 text-white" />
              </div>
              <div className="absolute -inset-4 rounded-full border-4 border-red-500 animate-ping opacity-20" />
            </div>

            {/* Timer */}
            <div className={`text-4xl mb-6 ${styles.accent}`}>
              {formatTime(recordingTime)}
            </div>

            {/* Waveform Placeholder */}
            <div className="flex items-end gap-1 h-20 mb-8">
              {[...Array(20)].map((_, i) => (
                <div
                  key={i}
                  className={`w-1 ${styles.button} rounded-full animate-pulse`}
                  style={{
                    height: `${Math.random() * 100}%`,
                    animationDelay: `${i * 0.05}s`
                  }}
                />
              ))}
            </div>

            {/* Stop Button */}
            <button
              onClick={stopRecording}
              className={`flex items-center gap-2 px-8 py-4 rounded-2xl ${theme === 'zen' ? 'bg-red-500 hover:bg-red-600' : 'bg-red-600 hover:bg-red-700'} text-white`}
            >
              <StopCircle className="w-5 h-5" />
              Stop Recording
            </button>
          </div>
        )}

        {recordingState === 'evaluating' && (
          <div className="flex flex-col items-center">
            <div className={`w-32 h-32 rounded-full ${theme === 'zen' ? 'bg-gray-200' : 'bg-white/10'} flex items-center justify-center mb-6`}>
              <div className="w-16 h-16 border-4 border-t-transparent rounded-full animate-spin" style={{
                borderColor: theme === 'cyberpunk' ? 'rgba(0, 255, 240, 0.5)' : theme === 'zen' ? 'rgba(34, 197, 94, 0.5)' : 'rgba(220, 38, 38, 0.5)',
                borderTopColor: 'transparent'
              }} />
            </div>
            <p className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
              AI is evaluating your explanation...
            </p>
          </div>
        )}

        {recordingState === 'complete' && evaluation && (
          <div className="space-y-6">
            {/* Badge */}
            <div className="text-center">
              <div className={`inline-flex items-center gap-2 px-6 py-3 rounded-full ${
                evaluation.badge === 'great' 
                  ? 'bg-green-500/20 text-green-400' 
                  : evaluation.badge === 'good'
                  ? 'bg-blue-500/20 text-blue-400'
                  : 'bg-yellow-500/20 text-yellow-400'
              }`}>
                {evaluation.badge === 'great' && <CheckCircle className="w-5 h-5" />}
                {evaluation.badge === 'good' && <CheckCircle className="w-5 h-5" />}
                {evaluation.badge === 'almost' && <AlertCircle className="w-5 h-5" />}
                <span className="capitalize">{evaluation.badge === 'almost' ? 'Almost There!' : evaluation.badge === 'good' ? 'Good Job!' : 'Great!'}</span>
              </div>
            </div>

            {/* Feedback Card */}
            <div className={`p-6 rounded-2xl border ${styles.card}`}>
              <h3 className={`mb-4 ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                AI Feedback
              </h3>
              <ul className="space-y-3">
                {evaluation.feedback.map((item, i) => (
                  <li key={i} className="flex items-start gap-3">
                    <div className={`w-5 h-5 rounded-full flex items-center justify-center flex-shrink-0 mt-0.5 ${
                      item.includes('missed') || item.includes('Consider')
                        ? 'bg-yellow-500/20'
                        : 'bg-green-500/20'
                    }`}>
                      {item.includes('missed') || item.includes('Consider') ? (
                        <AlertCircle className="w-3 h-3 text-yellow-400" />
                      ) : (
                        <CheckCircle className="w-3 h-3 text-green-400" />
                      )}
                    </div>
                    <span className={`text-sm ${theme === 'zen' ? 'text-gray-700' : 'text-gray-300'}`}>
                      {item}
                    </span>
                  </li>
                ))}
              </ul>
            </div>

            {/* Suggested Reel */}
            {evaluation.suggestedReel && (
              <div className={`p-6 rounded-2xl border ${styles.card}`}>
                <p className={`text-sm mb-3 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                  Suggested reel to rewatch:
                </p>
                <button className={`w-full p-4 rounded-xl ${styles.button} text-white flex items-center justify-between`}>
                  <span>Reel {evaluation.suggestedReel.number}: {evaluation.suggestedReel.title}</span>
                  <Mic className="w-5 h-5" />
                </button>
              </div>
            )}

            {/* Action Buttons */}
            <div className="flex gap-3">
              <button
                onClick={reset}
                className={`flex-1 py-4 rounded-xl border ${styles.card} ${theme === 'zen' ? 'text-gray-800' : 'text-white'} flex items-center justify-center gap-2`}
              >
                <RotateCcw className="w-5 h-5" />
                Try Again
              </button>
              <button className={`flex-1 py-4 rounded-xl ${styles.button} text-white`}>
                Next Concept
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
