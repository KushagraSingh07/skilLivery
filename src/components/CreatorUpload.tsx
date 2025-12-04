import { useState } from 'react';
import { Upload, Video, Sparkles, Tag, BarChart, FileText, ToggleLeft, Eye } from 'lucide-react';
import { Theme } from '../App';

interface CreatorUploadProps {
  theme: Theme;
}

type UploadStep = 'choose' | 'details' | 'preview';

export function CreatorUpload({ theme }: CreatorUploadProps) {
  const [step, setStep] = useState<UploadStep>('choose');
  const [formData, setFormData] = useState({
    title: '',
    topic: '',
    difficulty: 'Beginner',
    description: '',
    learningOutcome: '',
    addToMicroCourse: false,
    microCourseName: ''
  });

  const getThemeStyles = () => {
    switch (theme) {
      case 'cyberpunk':
        return {
          bg: 'bg-gradient-to-b from-black to-purple-950',
          card: 'bg-cyan-500/10 border-cyan-500/30',
          accent: 'text-cyan-400',
          button: 'bg-cyan-500 hover:bg-cyan-600',
          input: 'bg-cyan-500/5 border-cyan-500/30'
        };
      case 'retro':
        return {
          bg: 'bg-black',
          card: 'bg-red-500/10 border-red-600/30',
          accent: 'text-red-400',
          button: 'bg-red-600 hover:bg-red-700',
          input: 'bg-red-500/5 border-red-600/30'
        };
      case 'zen':
        return {
          bg: 'bg-gradient-to-b from-gray-50 to-gray-100',
          card: 'bg-white border-gray-200',
          accent: 'text-green-500',
          button: 'bg-green-500 hover:bg-green-600',
          input: 'bg-white border-gray-300'
        };
      default:
        return {
          bg: 'bg-gradient-to-b from-black to-gray-900',
          card: 'bg-white/5 border-white/10',
          accent: 'text-red-500',
          button: 'bg-red-600 hover:bg-red-700',
          input: 'bg-white/5 border-white/10'
        };
    }
  };

  const styles = getThemeStyles();

  const handleInputChange = (field: string, value: any) => {
    setFormData(prev => ({ ...prev, [field]: value }));
  };

  const generateWithAI = (type: 'summary' | 'mcqs' | 'tags') => {
    if (type === 'summary') {
      handleInputChange('description', 'This reel covers the fundamentals of binary search, explaining how to efficiently find elements in sorted arrays using a divide-and-conquer approach.');
    } else if (type === 'mcqs') {
      alert('AI generated 3 MCQs:\n1. What is the time complexity of binary search?\n2. Binary search requires sorted data - True or False?\n3. Which pointer moves when target > mid?');
    } else if (type === 'tags') {
      handleInputChange('topic', 'Binary Search, Algorithms, DSA');
    }
  };

  return (
    <div className={`min-h-screen ${styles.bg} px-6 py-8 pb-24`}>
      <div className="max-w-2xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h2 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
            Upload Learning Content
          </h2>
          <p className={`mt-2 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
            Share your knowledge with the community
          </p>
        </div>

        {/* Step Indicator */}
        <div className="flex items-center gap-2 mb-8">
          {['Choose', 'Details', 'Preview'].map((label, i) => (
            <div key={label} className="flex items-center flex-1">
              <div className={`flex items-center gap-2 flex-1`}>
                <div className={`w-8 h-8 rounded-full flex items-center justify-center ${
                  step === (['choose', 'details', 'preview'][i])
                    ? styles.button + ' text-white'
                    : theme === 'zen' ? 'bg-gray-200 text-gray-600' : 'bg-white/10 text-gray-500'
                }`}>
                  {i + 1}
                </div>
                <span className={`text-sm ${
                  step === (['choose', 'details', 'preview'][i])
                    ? theme === 'zen' ? 'text-gray-800' : 'text-white'
                    : theme === 'zen' ? 'text-gray-500' : 'text-gray-500'
                }`}>
                  {label}
                </span>
              </div>
              {i < 2 && (
                <div className={`h-0.5 w-8 ${theme === 'zen' ? 'bg-gray-200' : 'bg-white/10'}`} />
              )}
            </div>
          ))}
        </div>

        {/* Step 1: Choose Upload Method */}
        {step === 'choose' && (
          <div className="space-y-6">
            <div className={`p-6 rounded-2xl border mb-4 ${styles.card}`}>
              <p className={`text-sm mb-4 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                AI can help you generate summaries & quizzes automatically
              </p>
            </div>

            <button
              onClick={() => setStep('details')}
              className={`w-full p-8 rounded-2xl border ${styles.card} hover:scale-[1.02] transition-transform`}
            >
              <Video className={`w-12 h-12 ${styles.accent} mx-auto mb-4`} />
              <h3 className={`mb-2 ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                Record Reel
              </h3>
              <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                Record a new learning reel directly
              </p>
            </button>

            <button
              onClick={() => setStep('details')}
              className={`w-full p-8 rounded-2xl border ${styles.card} hover:scale-[1.02] transition-transform`}
            >
              <Upload className={`w-12 h-12 ${styles.accent} mx-auto mb-4`} />
              <h3 className={`mb-2 ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                Upload Video
              </h3>
              <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                Upload an existing video file
              </p>
            </button>
          </div>
        )}

        {/* Step 2: Add Details */}
        {step === 'details' && (
          <div className="space-y-6">
            {/* Title */}
            <div>
              <label className={`block mb-2 text-sm ${theme === 'zen' ? 'text-gray-700' : 'text-gray-300'}`}>
                Title
              </label>
              <input
                type="text"
                value={formData.title}
                onChange={(e) => handleInputChange('title', e.target.value)}
                placeholder="e.g., Binary Search Basics"
                className={`w-full px-4 py-3 rounded-xl border ${styles.input} ${
                  theme === 'zen' ? 'text-gray-800 placeholder-gray-400' : 'text-white placeholder-gray-500'
                } outline-none`}
              />
            </div>

            {/* Topic Tag with AI */}
            <div>
              <label className={`block mb-2 text-sm ${theme === 'zen' ? 'text-gray-700' : 'text-gray-300'}`}>
                Topic Tags
              </label>
              <div className="flex gap-2">
                <input
                  type="text"
                  value={formData.topic}
                  onChange={(e) => handleInputChange('topic', e.target.value)}
                  placeholder="e.g., DSA, Algorithms"
                  className={`flex-1 px-4 py-3 rounded-xl border ${styles.input} ${
                    theme === 'zen' ? 'text-gray-800 placeholder-gray-400' : 'text-white placeholder-gray-500'
                  } outline-none`}
                />
                <button
                  onClick={() => generateWithAI('tags')}
                  className={`px-4 py-3 rounded-xl ${styles.button} text-white flex items-center gap-2`}
                >
                  <Sparkles className="w-4 h-4" />
                  AI
                </button>
              </div>
            </div>

            {/* Difficulty */}
            <div>
              <label className={`block mb-2 text-sm ${theme === 'zen' ? 'text-gray-700' : 'text-gray-300'}`}>
                Difficulty
              </label>
              <select
                value={formData.difficulty}
                onChange={(e) => handleInputChange('difficulty', e.target.value)}
                className={`w-full px-4 py-3 rounded-xl border ${styles.input} ${
                  theme === 'zen' ? 'text-gray-800' : 'text-white'
                } outline-none`}
              >
                <option>Beginner</option>
                <option>Intermediate</option>
                <option>Advanced</option>
              </select>
            </div>

            {/* Description with AI */}
            <div>
              <label className={`block mb-2 text-sm ${theme === 'zen' ? 'text-gray-700' : 'text-gray-300'}`}>
                Description
              </label>
              <textarea
                value={formData.description}
                onChange={(e) => handleInputChange('description', e.target.value)}
                placeholder="Describe what learners will understand..."
                rows={4}
                className={`w-full px-4 py-3 rounded-xl border ${styles.input} ${
                  theme === 'zen' ? 'text-gray-800 placeholder-gray-400' : 'text-white placeholder-gray-500'
                } outline-none resize-none`}
              />
              <button
                onClick={() => generateWithAI('summary')}
                className={`mt-2 px-4 py-2 rounded-lg ${theme === 'zen' ? 'bg-gray-100 text-gray-800' : 'bg-white/10 text-white'} flex items-center gap-2 text-sm`}
              >
                <Sparkles className="w-4 h-4" />
                Generate Summary
              </button>
            </div>

            {/* Learning Outcome */}
            <div>
              <label className={`block mb-2 text-sm ${theme === 'zen' ? 'text-gray-700' : 'text-gray-300'}`}>
                Learning Outcome
              </label>
              <input
                type="text"
                value={formData.learningOutcome}
                onChange={(e) => handleInputChange('learningOutcome', e.target.value)}
                placeholder="What will students be able to do?"
                className={`w-full px-4 py-3 rounded-xl border ${styles.input} ${
                  theme === 'zen' ? 'text-gray-800 placeholder-gray-400' : 'text-white placeholder-gray-500'
                } outline-none`}
              />
            </div>

            {/* Add to Micro-course */}
            <div className={`p-4 rounded-xl border ${styles.card}`}>
              <div className="flex items-center justify-between">
                <div>
                  <p className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
                    Add to Micro-course?
                  </p>
                  <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                    Include this in a course collection
                  </p>
                </div>
                <button
                  onClick={() => handleInputChange('addToMicroCourse', !formData.addToMicroCourse)}
                  className={`p-2 rounded-full ${formData.addToMicroCourse ? styles.button : theme === 'zen' ? 'bg-gray-200' : 'bg-white/10'}`}
                >
                  <ToggleLeft className={`w-6 h-6 ${formData.addToMicroCourse ? 'text-white rotate-180' : theme === 'zen' ? 'text-gray-600' : 'text-gray-400'} transition-transform`} />
                </button>
              </div>
              {formData.addToMicroCourse && (
                <input
                  type="text"
                  value={formData.microCourseName}
                  onChange={(e) => handleInputChange('microCourseName', e.target.value)}
                  placeholder="Course name..."
                  className={`w-full mt-4 px-4 py-3 rounded-xl border ${styles.input} ${
                    theme === 'zen' ? 'text-gray-800 placeholder-gray-400' : 'text-white placeholder-gray-500'
                  } outline-none`}
                />
              )}
            </div>

            {/* AI Actions */}
            <div className={`p-4 rounded-xl border ${styles.card}`}>
              <p className={`text-sm mb-3 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                AI-Powered Actions
              </p>
              <div className="flex flex-wrap gap-2">
                <button
                  onClick={() => generateWithAI('mcqs')}
                  className={`px-4 py-2 rounded-lg ${theme === 'zen' ? 'bg-gray-100 text-gray-800' : 'bg-white/10 text-white'} text-sm flex items-center gap-2`}
                >
                  <Sparkles className="w-4 h-4" />
                  Generate 3 MCQs
                </button>
                <button className={`px-4 py-2 rounded-lg ${theme === 'zen' ? 'bg-gray-100 text-gray-800' : 'bg-white/10 text-white'} text-sm flex items-center gap-2`}>
                  <Tag className="w-4 h-4" />
                  Auto-tag Concept
                </button>
              </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-3 pt-4">
              <button
                onClick={() => setStep('choose')}
                className={`flex-1 py-4 rounded-xl border ${styles.card} ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}
              >
                Back
              </button>
              <button
                onClick={() => setStep('preview')}
                className={`flex-1 py-4 rounded-xl ${styles.button} text-white`}
              >
                Preview
              </button>
            </div>
          </div>
        )}

        {/* Step 3: Preview & Publish */}
        {step === 'preview' && (
          <div className="space-y-6">
            <div className={`p-6 rounded-2xl border ${styles.card}`}>
              <div className="flex items-center gap-2 mb-4">
                <Eye className={styles.accent} />
                <h3 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
                  Preview
                </h3>
              </div>

              {/* Video Placeholder */}
              <div className={`aspect-video ${theme === 'zen' ? 'bg-gray-200' : 'bg-white/5'} rounded-xl mb-4 flex items-center justify-center`}>
                <Video className={`w-16 h-16 ${theme === 'zen' ? 'text-gray-400' : 'text-gray-600'}`} />
              </div>

              {/* Metadata */}
              <div className="space-y-3">
                <div>
                  <h4 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
                    {formData.title || 'Untitled Reel'}
                  </h4>
                  <div className="flex items-center gap-2 mt-1">
                    <span className={`text-sm px-3 py-1 rounded-full ${
                      formData.difficulty === 'Beginner' 
                        ? 'bg-green-500/20 text-green-400'
                        : formData.difficulty === 'Intermediate'
                        ? 'bg-yellow-500/20 text-yellow-400'
                        : 'bg-red-500/20 text-red-400'
                    }`}>
                      {formData.difficulty}
                    </span>
                    {formData.topic && (
                      <span className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                        {formData.topic}
                      </span>
                    )}
                  </div>
                </div>

                {formData.description && (
                  <p className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                    {formData.description}
                  </p>
                )}

                {formData.learningOutcome && (
                  <div className={`p-3 rounded-lg ${theme === 'zen' ? 'bg-gray-50' : 'bg-white/5'}`}>
                    <p className={`text-xs mb-1 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                      Learning Outcome
                    </p>
                    <p className={`text-sm ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
                      {formData.learningOutcome}
                    </p>
                  </div>
                )}

                {formData.addToMicroCourse && formData.microCourseName && (
                  <div className={`flex items-center gap-2 text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                    <FileText className="w-4 h-4" />
                    Part of: {formData.microCourseName}
                  </div>
                )}
              </div>
            </div>

            {/* Navigation */}
            <div className="flex gap-3">
              <button
                onClick={() => setStep('details')}
                className={`flex-1 py-4 rounded-xl border ${styles.card} ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}
              >
                Back
              </button>
              <button
                className={`flex-1 py-4 rounded-xl ${styles.button} text-white`}
              >
                Publish Reel
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
