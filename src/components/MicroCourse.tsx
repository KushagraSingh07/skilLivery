import { Play, Clock, CheckCircle2, BarChart3 } from 'lucide-react';
import { Theme } from '../App';

interface MicroCourseProps {
  theme: Theme;
}

const course = {
  title: 'Binary Search Mastery',
  totalReels: 10,
  totalDuration: '15 minutes',
  difficulty: 'Intermediate',
  description: 'Master binary search and its variants through practical examples',
  reels: [
    { id: 1, title: 'Introduction to Binary Search', duration: '1:30', completed: true },
    { id: 2, title: 'Mid Calculation Techniques', duration: '1:45', completed: true },
    { id: 3, title: 'Left/Right Boundaries', duration: '2:00', completed: true },
    { id: 4, title: 'Binary Search on Answers', duration: '1:50', completed: false },
    { id: 5, title: 'Search in Rotated Array', duration: '2:10', completed: false },
    { id: 6, title: 'Finding Peak Element', duration: '1:40', completed: false },
    { id: 7, title: 'Search in 2D Matrix', duration: '1:55', completed: false },
    { id: 8, title: 'Common Pitfalls', duration: '1:20', completed: false },
    { id: 9, title: 'Practice Problems', duration: '2:00', completed: false },
    { id: 10, title: 'Advanced Patterns', duration: '1:50', completed: false },
  ],
  stats: {
    enrolled: '12.3K',
    rating: 4.8,
    reviews: 890
  }
};

export function MicroCourse({ theme }: MicroCourseProps) {
  const getThemeStyles = () => {
    switch (theme) {
      case 'cyberpunk':
        return {
          bg: 'bg-gradient-to-b from-black to-purple-950',
          card: 'bg-cyan-500/10 border-cyan-500/30',
          accent: 'text-cyan-400',
          button: 'bg-cyan-500 hover:bg-cyan-600',
          checkmark: 'text-cyan-400'
        };
      case 'retro':
        return {
          bg: 'bg-black',
          card: 'bg-red-500/10 border-red-600/30',
          accent: 'text-red-400',
          button: 'bg-red-600 hover:bg-red-700',
          checkmark: 'text-red-500'
        };
      case 'zen':
        return {
          bg: 'bg-gradient-to-b from-gray-50 to-gray-100',
          card: 'bg-white border-gray-200',
          accent: 'text-green-500',
          button: 'bg-green-500 hover:bg-green-600',
          checkmark: 'text-green-500'
        };
      default:
        return {
          bg: 'bg-gradient-to-b from-black to-gray-900',
          card: 'bg-white/5 border-white/10',
          accent: 'text-red-500',
          button: 'bg-red-600 hover:bg-red-700',
          checkmark: 'text-red-500'
        };
    }
  };

  const styles = getThemeStyles();
  const completedReels = course.reels.filter(r => r.completed).length;
  const progress = (completedReels / course.totalReels) * 100;

  const getDifficultyColor = () => {
    switch (course.difficulty) {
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

  return (
    <div className={`min-h-screen ${styles.bg} pb-24`}>
      <div className="max-w-2xl mx-auto">
        {/* Hero Section */}
        <div className={`p-8 ${theme === 'zen' ? 'bg-white border-b border-gray-200' : 'bg-gradient-to-b from-gray-900 to-transparent'}`}>
          <div className="flex items-start justify-between mb-4">
            <div className="flex-1">
              <h1 className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
                {course.title}
              </h1>
              <p className={`mt-2 ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                {course.description}
              </p>
            </div>
          </div>

          {/* Course Stats */}
          <div className="flex items-center gap-6 mb-6">
            <div className="flex items-center gap-2">
              <Play className={`w-4 h-4 ${styles.accent}`} />
              <span className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
                {course.totalReels} reels
              </span>
            </div>
            <div className="flex items-center gap-2">
              <Clock className={`w-4 h-4 ${styles.accent}`} />
              <span className={theme === 'zen' ? 'text-gray-800' : 'text-white'}>
                {course.totalDuration}
              </span>
            </div>
            <div className={`px-3 py-1 rounded-full ${getDifficultyColor()}`}>
              {course.difficulty}
            </div>
          </div>

          {/* Progress */}
          <div className="mb-6">
            <div className="flex items-center justify-between mb-2">
              <span className={`text-sm ${theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}`}>
                Your Progress
              </span>
              <span className={styles.accent}>
                {completedReels}/{course.totalReels} completed
              </span>
            </div>
            <div className={`h-2 ${theme === 'zen' ? 'bg-gray-200' : 'bg-gray-700'} rounded-full overflow-hidden`}>
              <div
                className={`h-full ${styles.button} transition-all duration-500`}
                style={{ width: `${progress}%` }}
              />
            </div>
          </div>

          {/* Stats */}
          <div className="flex items-center gap-6 text-sm">
            <div className={theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}>
              <BarChart3 className="w-4 h-4 inline mr-1" />
              {course.stats.enrolled} enrolled
            </div>
            <div className={theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}>
              ⭐ {course.stats.rating} ({course.stats.reviews} reviews)
            </div>
          </div>
        </div>

        {/* Reels List */}
        <div className="px-6 pt-6">
          <h3 className={`mb-4 ${theme === 'zen' ? 'text-gray-800' : 'text-white'}`}>
            Course Content
          </h3>
          
          <div className="space-y-3">
            {course.reels.map((reel, index) => (
              <div
                key={reel.id}
                className={`p-4 rounded-2xl border transition-all ${styles.card} ${
                  reel.completed ? '' : 'hover:scale-[1.02]'
                }`}
              >
                <div className="flex items-center gap-4">
                  {/* Number/Status */}
                  <div className={`w-10 h-10 rounded-xl ${reel.completed ? styles.button : theme === 'zen' ? 'bg-gray-100' : 'bg-white/5'} flex items-center justify-center flex-shrink-0`}>
                    {reel.completed ? (
                      <CheckCircle2 className="w-5 h-5 text-white" />
                    ) : (
                      <span className={theme === 'zen' ? 'text-gray-600' : 'text-gray-400'}>
                        {reel.id}
                      </span>
                    )}
                  </div>

                  {/* Content */}
                  <div className="flex-1 min-w-0">
                    <h4 className={`mb-1 ${theme === 'zen' ? 'text-gray-800' : 'text-white'} ${reel.completed ? 'opacity-70' : ''}`}>
                      {reel.title}
                    </h4>
                    <div className="flex items-center gap-2">
                      <Clock className={`w-3 h-3 ${theme === 'zen' ? 'text-gray-500' : 'text-gray-400'}`} />
                      <span className={`text-sm ${theme === 'zen' ? 'text-gray-500' : 'text-gray-400'}`}>
                        {reel.duration}
                      </span>
                      {reel.completed && (
                        <>
                          <span className={theme === 'zen' ? 'text-gray-400' : 'text-gray-600'}>•</span>
                          <span className={`text-sm ${styles.checkmark}`}>Completed</span>
                        </>
                      )}
                    </div>
                  </div>

                  {/* Play Button */}
                  {!reel.completed && (
                    <button className={`w-10 h-10 rounded-full ${styles.button} flex items-center justify-center flex-shrink-0`}>
                      <Play className="w-4 h-4 text-white fill-white" />
                    </button>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Sticky Bottom CTA */}
        <div className={`fixed bottom-20 left-0 right-0 p-6 ${theme === 'zen' ? 'bg-gradient-to-t from-gray-50' : 'bg-gradient-to-t from-black'}`}>
          <div className="max-w-2xl mx-auto">
            <button className={`w-full ${styles.button} text-white py-4 rounded-2xl shadow-lg flex items-center justify-center gap-2`}>
              <Play className="w-5 h-5" />
              {completedReels === 0 ? 'Start Course' : 'Continue Learning'}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
