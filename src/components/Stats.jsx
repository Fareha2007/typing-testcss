import { Zap, Target, Type, Clock } from "lucide-react";

export default function Stats({
  wpm,
  accuracy,
  charsTyped,
  timeRemaining,
  mode,
}) {
  const formatTime = (seconds) => {
    const mins = Math.floor(seconds / 60);
    const secs = seconds % 60;
    return `${mins}:${secs.toString().padStart(2, "0")}`;
  };

  const stats = [
    {
      label: "WPM",
      value: wpm,
      subtitle: "Words/min",
      icon: <Zap size={24} />,
      gradient: "from-yellow-400 to-orange-500",
      bg: "bg-yellow-50 dark:bg-yellow-900/20",
    },
    {
      label: "Accuracy",
      value: `${accuracy}%`,
      subtitle: "Correct",
      icon: <Target size={24} />,
      gradient: "from-green-400 to-emerald-500",
      bg: "bg-green-50 dark:bg-green-900/20",
    },
    {
      label: "Characters",
      value: charsTyped,
      subtitle: "Typed",
      icon: <Type size={24} />,
      gradient: "from-blue-400 to-indigo-500",
      bg: "bg-blue-50 dark:bg-blue-900/20",
    },
  ];

  if (mode === "time") {
    stats.push({
      label: "Time",
      value: formatTime(timeRemaining),
      subtitle: "Remaining",
      icon: <Clock size={24} />,
      gradient: "from-purple-400 to-pink-500",
      bg: "bg-purple-50 dark:bg-purple-900/20",
    });
  }

  return (
    <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 mb-8">
      {stats.map((stat, index) => (
        <div
          key={index}
          className="group relative bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/20 dark:border-gray-700/50 rounded-2xl p-6 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105"
        >
          {/* Icon with gradient background */}
          <div
            className={`inline-flex p-3 rounded-xl bg-gradient-to-br ${stat.gradient} text-white mb-3 shadow-md`}
          >
            {stat.icon}
          </div>

          {/* Value */}
          <div className="text-3xl md:text-4xl font-bold text-gray-800 dark:text-white mb-1 font-poppins">
            {stat.value}
          </div>

          {/* Label and subtitle */}
          <div className="text-sm font-medium text-gray-500 dark:text-gray-400 font-inter">
            {stat.label}
          </div>
          <div className="text-xs text-gray-400 dark:text-gray-500 font-inter">
            {stat.subtitle}
          </div>
        </div>
      ))}
    </div>
  );
}
