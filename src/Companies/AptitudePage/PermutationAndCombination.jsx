// src/Companies/aptitude/PermutationCombination.jsx
import React, { useState } from "react";
import permutationCombinationQuestions from "../AptitudeQuestionData/PermutationAndCombination.js";

const PermutationCombination = () => {
  const [current, setCurrent] = useState(0);
  const [selected, setSelected] = useState("");
  const [showAnswer, setShowAnswer] = useState(false);

  const currentQ = permutationCombinationQuestions[current];

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4">Permutation & Combination Questions</h2>

      <p className="mb-2 font-semibold">Q{current + 1}. {currentQ.question}</p>

      <div className="space-y-2 mb-4">
        {currentQ.options.map((opt, i) => (
          <label key={i} className="block">
            <input
              type="radio"
              name="option"
              value={opt}
              onChange={() => setSelected(opt)}
              className="mr-2"
              checked={selected === opt}
              disabled={showAnswer}
            />
            {opt}
          </label>
        ))}
      </div>

      {showAnswer ? (
        <>
          <p className="text-green-600 font-medium">
            ✅ Correct Answer: {currentQ.answer}
          </p>
          <p className="text-gray-700 italic">📘 Explanation: {currentQ.explanation}</p>

          <div className="mt-4 space-x-2">
            <button
              className="bg-gray-500 text-white px-4 py-2 rounded cursor-pointer"
              onClick={() => {
                setCurrent((prev) => prev - 1);
                setSelected("");
                setShowAnswer(false);
              }}
              disabled={current === 0}
            >
              Prev
            </button>

            <button
              className="bg-blue-500 text-white px-4 py-2 rounded cursor-pointer"
              onClick={() => {
                setCurrent((prev) => prev + 1);
                setSelected("");
                setShowAnswer(false);
              }}
              disabled={current + 1 >= permutationCombinationQuestions.length}
            >
              Next
            </button>
          </div>
        </>
      ) : (
        <button
          className="bg-green-500 text-white px-4 py-2 rounded cursor-pointer"
          onClick={() => setShowAnswer(true)}
          disabled={!selected}
        >
          Submit
        </button>
      )}
    </div>
  );
};

export default PermutationCombination;
