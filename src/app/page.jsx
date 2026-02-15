import { useState, useEffect } from "react";
import Stats from "../components/Stats";
import TypingBox from "../components/TypingBox";
import ResultsModal from "../components/ResultsModal";
import { RotateCcw, FileText, Sun, Moon } from "lucide-react";

export default function TypingTest() {
  const [darkMode, setDarkMode] = useState(false);
  const [mode, setMode] = useState("time"); // 'time' or 'infinity'
  const [timeLimit, setTimeLimit] = useState(60); // in seconds
  const [timeRemaining, setTimeRemaining] = useState(60);
  const [isActive, setIsActive] = useState(false);
  const [isFinished, setIsFinished] = useState(false);

  const [currentText, setCurrentText] = useState("");
  const [typedText, setTypedText] = useState("");
  const [currentIndex, setCurrentIndex] = useState(0);

  const [correctChars, setCorrectChars] = useState(0);
  const [incorrectChars, setIncorrectChars] = useState(0);
  const [totalTyped, setTotalTyped] = useState(0);

  const [showResults, setShowResults] = useState(false);

  const paragraphs = [
    "The gentle breeze whispered through the trees as the sun painted the sky in shades of orange and pink. Birds sang their evening songs while children played in the park. Life moved at a peaceful pace in this quiet neighborhood.",
    "Technology continues to shape our world in amazing ways. From artificial intelligence to renewable energy, innovation drives progress. Learning new skills helps us adapt to change and grow as individuals in this digital age.",
    "Reading opens doors to countless adventures and new perspectives. Books transport us to different worlds and introduce us to fascinating characters. Every page turned is a step into the imagination of creative minds.",
    "Music has the power to touch our souls and bring people together. Whether classical, jazz, or modern pop, melodies create memories and emotions. A simple song can transport us back to cherished moments in time.",
    "Nature reminds us of the beauty that surrounds us every day. Mountains stand tall, oceans stretch wide, and forests teem with life. Taking time to appreciate these wonders brings peace to our busy lives.",
    "Good food brings joy to our daily routines. Cooking allows us to express creativity while nourishing our bodies. Sharing meals with loved ones creates bonds and memories that last a lifetime.",
  ];

  // Initialize with random paragraph
  useEffect(() => {
    generateNewParagraph();
  }, []);

  // Apply dark mode to document
  useEffect(() => {
    if (darkMode) {
      document.documentElement.classList.add("dark");
    } else {
      document.documentElement.classList.remove("dark");
    }
  }, [darkMode]);

  // Timer logic
  useEffect(() => {
    let interval = null;
    if (isActive && mode === "time" && timeRemaining > 0) {
      interval = setInterval(() => {
        setTimeRemaining((time) => {
          if (time <= 1) {
            finishTest();
            return 0;
          }
          return time - 1;
        });
      }, 1000);
    } else if (timeRemaining === 0) {
      clearInterval(interval);
    }
    return () => clearInterval(interval);
  }, [isActive, mode, timeRemaining]);

  const generateNewParagraph = () => {
    const randomIndex = Math.floor(Math.random() * paragraphs.length);
    setCurrentText(paragraphs[randomIndex]);
    resetTest();
  };

  const resetTest = () => {
    setTypedText("");
    setCurrentIndex(0);
    setCorrectChars(0);
    setIncorrectChars(0);
    setTotalTyped(0);
    setIsActive(false);
    setIsFinished(false);
    setTimeRemaining(timeLimit);
    setShowResults(false);
  };

  const finishTest = () => {
    setIsActive(false);
    setIsFinished(true);
    setShowResults(true);
  };

  const handleModeChange = (newMode) => {
    setMode(newMode);
    if (newMode === "infinity") {
      setTimeRemaining(0);
    } else {
      setTimeRemaining(timeLimit);
    }
    resetTest();
  };

  const handleTimeLimitChange = (seconds) => {
    setTimeLimit(seconds);
    setTimeRemaining(seconds);
    resetTest();
  };

  const handleTyping = (text) => {
    // Auto-start on first keypress
    if (!isActive && !isFinished) {
      setIsActive(true);
    }

    // Don't allow typing if test is finished (time mode only)
    if (isFinished) return;

    setTypedText(text);

    // Calculate statistics
    let correct = 0;
    let incorrect = 0;

    for (let i = 0; i < text.length; i++) {
      if (text[i] === currentText[i]) {
        correct++;
      } else {
        incorrect++;
      }
    }

    setCorrectChars(correct);
    setIncorrectChars(incorrect);
    setTotalTyped(text.length);
    setCurrentIndex(text.length);
  };

  // Calculate WPM (words = characters / 5)
  const calculateWPM = () => {
    if (mode === "time") {
      const timeElapsed = (timeLimit - timeRemaining) / 60; // in minutes
      if (timeElapsed === 0) return 0;
      return Math.round(correctChars / 5 / timeElapsed);
    } else {
      return 0;
    }
  };

  // Calculate accuracy
  const calculateAccuracy = () => {
    if (totalTyped === 0) return 100;
    return Math.round((correctChars / totalTyped) * 100);
  };
  return (
  <div className="min-h-screen bg-gradient-to-br from-slate-950 via-blue-950 to-cyan-900
 flex items-center justify-center p-4">

    <div className="w-full max-w-5xl">

      {/* Header */}
      <div className="text-center mb-10">
        <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 bg-clip-text text-transparent">
          TypeMaster
        </h1>
        <p className="text-gray-400 mt-3">
          Test your typing speed and improve daily
        </p>
      </div>

      {/* Stats */}
      <Stats
        wpm={calculateWPM()}
        accuracy={calculateAccuracy()}
        charsTyped={totalTyped}
        timeRemaining={mode === "time" ? timeRemaining : null}
        mode={mode}
      />

      {/* Typing box */}
      <TypingBox
        currentText={currentText}
        typedText={typedText}
        onTyping={handleTyping}
        isFinished={isFinished}
        currentIndex={currentIndex}
      />

      {/* Buttons */}
      <div className="flex gap-4 justify-center mt-8">
        <button
          onClick={resetTest}
          className="px-6 py-3 rounded-xl bg-gray-800 text-white"
        >
          Reset
        </button>

        <button
          onClick={generateNewParagraph}
          className="px-6 py-3 rounded-xl bg-yellow-500 text-black font-semibold"
        >
          New Paragraph
        </button>
      </div>

      {showResults && (
        <ResultsModal
          wpm={calculateWPM()}
          accuracy={calculateAccuracy()}
          charsTyped={totalTyped}
          timeLimit={timeLimit}
          onClose={() => setShowResults(false)}
          onTryAgain={resetTest}
          onNewTest={generateNewParagraph}
        />
      )}

    </div>
  </div>
);


//   return (
//     <div className="min-h-screen bg-gradient-to-br from-black via-gray-900 to-purple-950 dark:from-black dark:via-gray-900 dark:to-purple-950 transition-all duration-500 flex items-center justify-center p-4 relative overflow-hidden">
//       {/* Decorative Background Elements */}
//       <div className="absolute inset-0 overflow-hidden pointer-events-none">
//         <div className="absolute top-20 left-10 w-72 h-72 bg-purple-300 dark:bg-purple-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-30 animate-blob"></div>
//         <div className="absolute top-40 right-10 w-72 h-72 bg-pink-300 dark:bg-pink-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-30 animate-blob animation-delay-2000"></div>
//         <div className="absolute -bottom-8 left-1/2 w-72 h-72 bg-blue-300 dark:bg-blue-600 rounded-full mix-blend-multiply dark:mix-blend-soft-light filter blur-xl opacity-30 animate-blob animation-delay-4000"></div>
//       </div>

//       <div className="w-full max-w-5xl relative z-10">
//         {/* Header with Dark Mode Toggle */}
//         <div className="text-center mb-8">
//           <div className="flex items-center justify-center gap-4 mb-4">
//             <h1 className="text-5xl md:text-6xl font-bold bg-gradient-to-r from-yellow-400 via-amber-500 to-yellow-600 dark:from-yellow-300 dark:via-amber-400 dark:to-yellow-500 bg-clip-text text-transparent font-poppins">
// dient-to-r from-purple-600 via-pink-600 to-blue-600 dark:from-purple-400 dark:via-pink-400 dark:to-blue-400 bg-clip-text text-transparent font-poppins">
//               TypeMaster
//             </h1>
//             <button
//               onClick={() => setDarkMode(!darkMode)}
//               className="p-3 rounded-full bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-gray-200 dark:border-gray-700 shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-110"
//             >
//               {darkMode ? (
//                 <Sun size={20} className="text-yellow-500" />
//               ) : (
//                 <Moon size={20} className="text-indigo-600" />
//               )}
//             </button>
//           </div>
//           <p className="text-lg text-gray-600 dark:text-gray-300 font-inter">
//             Test your typing speed and improve your skills ⚡
//           </p>
//         </div>

//         {/* Mode Selection */}
//         <div className="flex flex-col sm:flex-row items-center justify-center gap-4 mb-8">
//           {/* Mode Toggle */}
//           <div className="flex gap-2 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/20 dark:border-gray-700/50 rounded-2xl p-2 shadow-lg">
//             <button
//               onClick={() => handleModeChange("time")}
//               className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 font-inter ${
//                 mode === "time"
//                   ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105"
//                   : "text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50"
//               }`}
//             >
//               ⏱️ Time Mode
//             </button>
//             <button
//               onClick={() => handleModeChange("infinity")}
//               className={`px-6 py-3 rounded-xl font-semibold text-sm transition-all duration-300 font-inter ${
//                 mode === "infinity"
//                   ? "bg-gradient-to-r from-purple-500 to-pink-500 text-white shadow-lg scale-105"
//                   : "text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50"
//               }`}
//             >
//               ♾️ Infinity Mode
//             </button>
//           </div>

//           {/* Time Selection (only show in time mode) */}
//           {mode === "time" && (
//             <div className="flex gap-2 bg-white/70 dark:bg-gray-800/70 backdrop-blur-md border border-white/20 dark:border-gray-700/50 rounded-2xl p-2 shadow-lg">
//               {[30, 60, 120].map((seconds) => (
//                 <button
//                   key={seconds}
//                   onClick={() => handleTimeLimitChange(seconds)}
//                   className={`px-5 py-3 rounded-xl font-semibold text-sm transition-all duration-300 font-inter ${
//                     timeLimit === seconds
//                       ? "bg-gradient-to-r from-blue-500 to-indigo-500 text-white shadow-lg scale-105"
//                       : "text-gray-600 dark:text-gray-300 hover:bg-white/50 dark:hover:bg-gray-700/50"
//                   }`}
//                 >
//                   {seconds}s
//                 </button>
//               ))}
//             </div>
//           )}
//         </div>

//         {/* Stats Component */}
//         <Stats
//           wpm={calculateWPM()}
//           accuracy={calculateAccuracy()}
//           charsTyped={totalTyped}
//           timeRemaining={mode === "time" ? timeRemaining : null}
//           mode={mode}
//         />

//         {/* Typing Box Component */}
//         <TypingBox
//           currentText={currentText}
//           typedText={typedText}
//           onTyping={handleTyping}
//           isFinished={isFinished}
//           currentIndex={currentIndex}
//         />

//         {/* Action Buttons */}
//         <div className="flex flex-col sm:flex-row gap-4 justify-center mt-8">
//           <button
//             onClick={resetTest}
//             className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-white/80 dark:bg-gray-800/80 backdrop-blur-sm border border-white/20 dark:border-gray-700/50 text-gray-700 dark:text-gray-200 font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 font-inter"
//           >
//             <RotateCcw size={20} />
//             Reset Test
//           </button>
//           <button
//             onClick={generateNewParagraph}
//             className="flex items-center justify-center gap-2 px-8 py-4 rounded-2xl bg-gradient-to-r from-purple-500 to-pink-500 text-white font-semibold shadow-lg hover:shadow-xl transition-all duration-300 hover:scale-105 active:scale-95 font-inter"
//           >
//             <FileText size={20} />
//             New Paragraph
//           </button>
//         </div>

//         {/* Results Modal */}
//         {showResults && (
//           <ResultsModal
//             wpm={calculateWPM()}
//             accuracy={calculateAccuracy()}
//             charsTyped={totalTyped}
//             timeLimit={timeLimit}
//             onClose={() => setShowResults(false)}
//             onTryAgain={resetTest}
//             onNewTest={generateNewParagraph}
//           />
//         )}
//       </div>

//       <style jsx global>{`
//         @keyframes blob {
//           0% {
//             transform: translate(0px, 0px) scale(1);
//           }
//           33% {
//             transform: translate(30px, -50px) scale(1.1);
//           }
//           66% {
//             transform: translate(-20px, 20px) scale(0.9);
//           }
//           100% {
//             transform: translate(0px, 0px) scale(1);
//           }
//         }

//         .animate-blob {
//           animation: blob 7s infinite;
//         }

//         .animation-delay-2000 {
//           animation-delay: 2s;
//         }

//         .animation-delay-4000 {
//           animation-delay: 4s;
//         }
//       `}</style>
//     </div>
//   );
}
