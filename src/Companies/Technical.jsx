// src/pages/Technical.jsx
import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import technicalQuestions from "../data/TechnicalQuestionBank.js";

const Technical = () => {
  const { company, topic } = useParams(); // company aur topic dono read karenge
  const navigate = useNavigate();

  const questions = technicalQuestions[topic];

  const [currentIndex, setCurrentIndex] = useState(0);

  if (!questions) {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold">Topic not found</h2>
        <Link to={`/company/${company}/technical`} className="text-blue-500">
          ← Back to Technical Topics
        </Link>
      </div>
    );
  }

  const currentQuestion = questions[currentIndex];
  const percentage = Math.round(((currentIndex + 1) / questions.length) * 100);

  const handleNext = () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
    } else {
      // Last question, navigate back to Technical Topics for the same company
      navigate(`/company/${company}/technical`);
    }
  };

  const handlePrevious = () => {
    if (currentIndex > 0) {
      setCurrentIndex(currentIndex - 1);
    }
  };

  return (
    <div className="p-4">
      <h2 className="text-2xl font-bold mb-4 capitalize">
        {topic.replaceAll("-", " ")} – Technical Questions
      </h2>
      <p className="font-semibold mb-2">
        Company: <span className="font-bold">{company}</span>
      </p>
      <p className="font-semibold mb-2">
        Question {currentIndex + 1} of {questions.length} ({percentage}%)
      </p>

      <div className="bg-gray-100 p-4 rounded mb-4 shadow">
        <p className="mb-2 font-medium">{currentQuestion.question}</p>
        <p className="text-green-700 mb-2">
          <span className="font-bold">Answer:</span> {currentQuestion.answer}
        </p>
        <p className="text-sm text-gray-600">
          <span className="font-bold">Asked in:</span>{" "}
          {currentQuestion.company.join(", ")}
        </p>
      </div>

      <div className="flex gap-4">
        <button
          onClick={handlePrevious}
          disabled={currentIndex === 0}
          className="bg-gray-400 text-white px-4 py-2 rounded disabled:opacity-50"
        >
          Previous
        </button>

        <button
          onClick={handleNext}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          {currentIndex === questions.length - 1 ? "Finish" : "Next"}
        </button>
      </div>

      <div className="mt-4">
        <Link to={`/company/${company}/technical`} className="text-blue-500">
          ← Back to Technical Topics
        </Link>
      </div>
    </div>
  );
};

export default Technical;
