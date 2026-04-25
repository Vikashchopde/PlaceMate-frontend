// src/Companies/reasoning/ReadingComprehension.jsx
import React, { useState } from "react";
import questions from "../ReasoningQuestions/ReadingCompehension.js";

const ReadingComprehension = () => {
  const [index, setIndex] = useState(0);
  const [selected, setSelected] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);

  const current = questions[index];

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Reading Comprehension</h2>

      {/* Passage */}
      <div className="bg-gray-100 p-3 rounded mb-3">
        <p className="text-gray-800 whitespace-pre-line">{current.passage}</p>
      </div>

      {/* Question */}
      <p className="mb-2 font-medium">
        Q{index + 1}. {current.question}
      </p>

      {/* Options */}
      <div className="space-y-2 mb-4">
        {current.options.map((opt, i) => (
          <label key={i} className="block">
            <input
              type="radio"
              value={opt}
              checked={selected === opt}
              onChange={() => setSelected(opt)}
              disabled={showAnswer}
              className="mr-2"
            />
            {opt}
          </label>
        ))}
      </div>

      {/* Answer & Explanation */}
      {showAnswer && (
        <div>
          <p className="text-green-700 font-medium">
            ✅ Correct: {current.answer}
          </p>
          <p className="text-gray-600 italic">📘 {current.explanation}</p>
        </div>
      )}

      {/* Buttons */}
      <div className="mt-4 space-x-2">
        {!showAnswer ? (
          <button
            onClick={() => setShowAnswer(true)}
            disabled={!selected}
            className="bg-green-600 text-white px-4 py-2 rounded"
          >
            Submit
          </button>
        ) : (
          <button
            onClick={() => {
              setIndex(index + 1);
              setSelected("");
              setShowAnswer(false);
            }}
            disabled={index + 1 >= questions.length}
            className="bg-blue-600 text-white px-4 py-2 rounded"
          >
            Next
          </button>
        )}
      </div>
    </div>
  );
};

export default ReadingComprehension;
