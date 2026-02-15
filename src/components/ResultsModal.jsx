import { X, Trophy, Target, Zap } from "lucide-react";

export default function ResultsModal({
  wpm,
  accuracy,
  charsTyped,
  timeLimit,
  onClose,
  onTryAgain,
  onNewTest,
}) {
  const getPerformanceMessage = () => {
    if (wpm >= 80)
      return {
        text: "Outstanding!",
        emoji: "🏆",
        color: "from-yellow-400 to-orange-500",
        message: "You're a typing master!",
      };
    if (wpm >= 60)
      return {
        text: "Excellent!",
        emoji: "🌟",
        color: "from-green-400 to-emerald-500",
        message: "Great typing speed!",
      };
    if (wpm >= 40)
      return {
        text: "Good Job!",
        emoji: "👍",
        color: "from-blue-400 to-indigo-500",
        message: "Keep up the good work!",
      };
    return {
      text: "Keep Practicing!",
      emoji: "💪",
      color: "from-purple-400 to-pink-500",
      message: "You'll get better with practice!",
    };
  };

  const performance = getPerformanceMessage();

  return (
    <div className="fixed inset-0 bg-black/50 dark:bg-black/70 backdrop-blur-sm flex items-center justify-center z-50 p-4 animate-fadeIn">
      <div className="bg-gradient-to-br from-white to-purple-50 dark:from-gray-800 dark:to-purple-900 border border-white/20 dark:border-gray-700/50 rounded-3xl max-w-lg w-full p-8 md:p-10 relative shadow-2xl animate-slideUp">
        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 p-2 rounded-full bg-gray-100 dark:bg-gray-700 hover:bg-gray-200 dark:hover:bg-gray-600 transition-all duration-200 hover:scale-110 active:scale-95"
        >
          <X size={20} className="text-gray-600 dark:text-gray-300" />
        </button>

        {/* Header */}
        <div className="text-center mb-8">
          <div className="text-7xl mb-4 animate-bounce">
            {performance.emoji}
          </div>
          <h2
            className={`text-4xl font-bold mb-2 font-poppins bg-gradient-to-r ${performance.color} bg-clip-text text-transparent`}
          >
            {performance.text}
          </h2>
          <p className="text-lg text-gray-600 dark:text-gray-300 font-inter">
            {performance.message}
          </p>
        </div>

        {/* Main Stats Card */}
        <div className="bg-white/80 dark:bg-gray-900/50 backdrop-blur-sm rounded-2xl p-6 mb-6 border border-gray-200 dark:border-gray-700 shadow-lg">
          <div className="flex items-center justify-center gap-3 mb-4">
            <div className="p-3 bg-gradient-to-br from-purple-500 to-pink-500 rounded-xl">
              <Trophy size={28} className="text-white" />
            </div>
            <div className="text-left">
              <div className="text-5xl font-bold text-gray-800 dark:text-white font-poppins">
                {wpm}
              </div>
              <div className="text-sm text-gray-500 dark:text-gray-400 font-inter">
                Words per minute
              </div>
            </div>
          </div>
        </div>

        {/* Additional Stats Grid */}
        <div className="grid grid-cols-2 gap-4 mb-6">
          <div className="bg-gradient-to-br from-green-50 to-emerald-50 dark:from-green-900/20 dark:to-emerald-900/20 rounded-2xl p-5 border border-green-200 dark:border-green-800">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-green-500 rounded-lg">
                <Target size={18} className="text-white" />
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold font-inter">
                ACCURACY
              </span>
            </div>
            <div className="text-3xl font-bold text-green-700 dark:text-green-400 font-poppins">
              {accuracy}%
            </div>
          </div>

          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 dark:from-blue-900/20 dark:to-indigo-900/20 rounded-2xl p-5 border border-blue-200 dark:border-blue-800">
            <div className="flex items-center gap-2 mb-2">
              <div className="p-2 bg-blue-500 rounded-lg">
                <Zap size={18} className="text-white" />
              </div>
              <span className="text-xs text-gray-600 dark:text-gray-400 font-semibold font-inter">
                CHARACTERS
              </span>
            </div>
            <div className="text-3xl font-bold text-blue-700 dark:text-blue-400 font-poppins">
              {charsTyped}
            </div>
          </div>
        </div>

        {/* Time Info */}
        <div className="text-center mb-6 p-4 bg-purple-100 dark:bg-purple-900/30 rounded-xl border border-purple-200 dark:border-purple-800">
          <span className="text-sm text-purple-700 dark:text-purple-300 font-semibold font-inter">
            ⏱️ Test Duration: {timeLimit} seconds
          </span>
        </div>

        {/* Action Buttons */}
        <div className="flex flex-col gap-3">
          <button
            onClick={onTryAgain}
            className="w-full py-4 px-6 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 hover:from-purple-600 hover:to-pink-600 text-white font-bold text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl font-inter"
          >
            🔄 Try Again
          </button>
          <button
            onClick={onNewTest}
            className="w-full py-4 px-6 rounded-2xl bg-white/80 dark:bg-gray-700/80 backdrop-blur-sm border border-gray-200 dark:border-gray-600 text-gray-700 dark:text-gray-200 font-bold text-lg transition-all duration-300 hover:scale-105 active:scale-95 shadow-lg hover:shadow-xl font-inter"
          >
            📝 New Paragraph
          </button>
        </div>
      </div>

      <style jsx global>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes slideUp {
          from {
            transform: translateY(30px) scale(0.95);
            opacity: 0;
          }
          to {
            transform: translateY(0) scale(1);
            opacity: 1;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.3s ease-out;
        }

        .animate-slideUp {
          animation: slideUp 0.4s cubic-bezier(0.34, 1.56, 0.64, 1);
        }
      `}</style>
    </div>
  );
}
