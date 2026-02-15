import { useEffect, useRef } from "react";

export default function TypingBox({
  currentText,
  typedText,
  onTyping,
  isFinished,
  currentIndex,
}) {
  const textareaRef = useRef(null);

  useEffect(() => {
    // Auto-focus on mount
    if (textareaRef.current && !isFinished) {
      textareaRef.current.focus();
    }
  }, [isFinished]);

  const handleChange = (e) => {
    if (!isFinished) {
      onTyping(e.target.value);
    }
  };

  const handleKeyDown = (e) => {
    // Prevent backspace beyond current position
    if (e.key === "Backspace" && typedText.length === 0) {
      e.preventDefault();
    }
  };

  const renderText = () => {
    return currentText.split("").map((char, index) => {
      let className = "text-gray-400 dark:text-gray-500"; // untyped

      if (index < typedText.length) {
        if (typedText[index] === char) {
          className =
            "text-green-600 dark:text-green-400 bg-green-100 dark:bg-green-900/30 rounded px-0.5"; // correct
        } else {
          className =
            "text-red-600 dark:text-red-400 bg-red-100 dark:bg-red-900/30 rounded px-0.5"; // incorrect
        }
      }

      // Add cursor indicator with animation
      const isCursor = index === typedText.length;

      return (
        <span
          key={index}
          className={`${className} ${isCursor ? "border-l-4 border-purple-500 dark:border-pink-400 animate-pulse" : ""} transition-all duration-150`}
        >
          {char}
        </span>
      );
    });
  };

  return (
    <div className="bg-white/80 dark:bg-gray-800/80 backdrop-blur-md border border-white/20 dark:border-gray-700/50 rounded-3xl p-8 md:p-10 mb-6 shadow-xl">
      {/* Display Text with Highlighting */}
      <div className="text-2xl md:text-3xl leading-relaxed font-inter mb-8 select-none min-h-[240px] font-medium">
        {renderText()}
      </div>

      {/* Hidden Textarea for Input */}
      <textarea
        ref={textareaRef}
        value={typedText}
        onChange={handleChange}
        onKeyDown={handleKeyDown}
        disabled={isFinished}
        placeholder={
          !isFinished
            ? "Click here and start typing to begin..."
            : "Test finished! 🎉"
        }
        className="w-full h-28 p-5 bg-gradient-to-br from-purple-50 to-pink-50 dark:from-gray-900 dark:to-purple-900/30 border-2 border-purple-200 dark:border-purple-700 rounded-2xl text-gray-800 dark:text-white font-inter text-lg resize-none focus:outline-none focus:border-purple-500 dark:focus:border-pink-500 focus:ring-4 focus:ring-purple-200 dark:focus:ring-purple-900/50 transition-all duration-300 placeholder-gray-400 dark:placeholder-gray-500 shadow-inner"
        autoComplete="off"
        autoCorrect="off"
        autoCapitalize="off"
        spellCheck="false"
      />

      <div className="mt-4 text-center text-sm text-gray-500 dark:text-gray-400 font-inter">
        {isFinished ? (
          <span className="inline-flex items-center gap-2 px-4 py-2 bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 rounded-full font-semibold">
            <span className="text-xl">✅</span>
            Test completed! Check your results
          </span>
        ) : (
          <span>💡 Start typing in the text area to begin your test</span>
        )}
      </div>
    </div>
  );
}
