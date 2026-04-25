

// src/pages/DSAQuestionsPage.jsx
import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import dsaQuestions from "../data/DSAQuestionBank.js"; // adjust path
import axios from "axios";

const DSAQuestionsPage = () => {
  const { topic } = useParams();
  const navigate = useNavigate();
  const userId = "665123456789abcd12345678"; // hardcoded user

  const questions = dsaQuestions[topic];

  const [currentIndex, setCurrentIndex] = useState(0);

  if (!questions) {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold">Topic not found</h2>
        <Link to="/tasks/dsa" className="text-blue-500">
          ← Back to topics
        </Link>
      </div>
    );
  }

  const percentage = Math.round(((currentIndex + 1) / questions.length) * 100);

  const handleNext = async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      try {
        await axios.post(`http://localhost:5000/api/progress/${userId}`, {
          dsaProgress: percentage,
        });
        console.log("DSA progress updated!");
      } catch (err) {
        console.error("Failed to update DSA progress", err);
      }
      navigate("/tasks/dsa");
    }
  };

  const currentQuestion = questions[currentIndex];

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 capitalize">
        {topic.replaceAll("-", " ")}
      </h2>

      <p className="font-semibold mb-2">
        Question {currentIndex + 1} of {questions.length}
      </p>

      <p className="mb-4 font-medium">{currentQuestion.question}</p>

      <div className="space-y-3 mb-4">
        {currentQuestion.example.map((ex, idx) => (
          <div
            key={idx}
            className="border border-gray-300 rounded p-3 bg-gray-50"
          >
            <p>
              <strong>Input:</strong> {ex.input}
            </p>
            <p>
              <strong>Output:</strong> {ex.output}
            </p>
            <p>
              <strong>Explanation:</strong> {ex.explanation}
            </p>
          </div>
        ))}
      </div>

      <p className="text-sm mb-2">
        <strong>Company:</strong> {currentQuestion.company.join(", ")}
      </p>
      <p className="text-sm mb-4">
        <strong>Difficulty:</strong> {currentQuestion.difficulty}
      </p>

      <button
        onClick={handleNext}
        className="bg-green-500 text-white px-4 py-2 rounded"
      >
        {currentIndex === questions.length - 1 ? "Finish" : "Next"}
      </button>

      <div className="mt-4">
        <Link to="/tasks/dsa" className="text-blue-500">
          ← Back to topics
        </Link>
      </div>
    </div>
  );
};

export default DSAQuestionsPage;

