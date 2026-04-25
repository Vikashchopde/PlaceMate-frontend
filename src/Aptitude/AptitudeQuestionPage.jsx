// src/pages/AptitudeQuestionsPage.jsx
import React, { useState } from "react";
import { useParams, Link, useNavigate } from "react-router-dom";
import questionBank from "../data/questionBank.js";
import axios from "axios";

const AptitudeQuestionsPage = () => {
  const { topic } = useParams();
  const navigate = useNavigate();
  const userId = "665123456789abcd12345678";

  const questions = questionBank[topic];

  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedOption, setSelectedOption] = useState("");
  const [feedback, setFeedback] = useState("");
  const [isAnswered, setIsAnswered] = useState(false);

  if (!questions) {
    return (
      <div className="p-4">
        <h2 className="text-xl font-bold">Topic not found</h2>
        <Link to="/tasks/aptitude" className="text-blue-500">← Back to topics</Link>
      </div>
    );
  }

  const handleSubmit = () => {
    if (!selectedOption) {
      setFeedback("⚠️ Please select an option.");
      return;
    }

    if (selectedOption === questions[currentIndex].answer) {
      setFeedback("✅ Correct!");
      setIsAnswered(true);
    } else {
      setFeedback("❌ Wrong answer, please try again!");
      setIsAnswered(false);
    }
  };

  const percentage = Math.round(((currentIndex + 1) / questions.length) * 100);

  const handleNext = async () => {
    if (currentIndex < questions.length - 1) {
      setCurrentIndex(currentIndex + 1);
      setSelectedOption("");
      setFeedback("");
      setIsAnswered(false);
    } else {
      // on last question, push progress
      try {
        await axios.post(`http://localhost:5000/api/progress/${userId}`, {
          aptitudeProgress: percentage, // or a calculated score
        });
        console.log("Progress updated!");
      } catch (error) {
        console.error("Error updating progress", error);
      }
      navigate("/tasks/aptitude");
    }
  };

  const currentQuestion = questions[currentIndex];

  return (
    <div className="p-4">
      <h2 className="text-xl font-bold capitalize mb-4">{topic.replaceAll("-", " ")}</h2>
      <p className="font-semibold mb-2">
        Question {currentIndex + 1} of {questions.length}
      </p>

      <p className="mb-4">{currentQuestion.question}</p>

      <div className="space-y-2 mb-4">
        {currentQuestion.options.map((opt, idx) => (
          <label key={idx} className="block">
            <input
              type="radio"
              name="option"
              value={opt}
              checked={selectedOption === opt}
              onChange={() => setSelectedOption(opt)}
              disabled={isAnswered}
              className="mr-2"
            />
            {opt}
          </label>
        ))}
      </div>

      {feedback && <p className="mt-2 text-blue-600">{feedback}</p>}

      {!isAnswered ? (
        <button
          onClick={handleSubmit}
          className="bg-yellow-500 text-white px-4 py-2 rounded"
        >
          Submit
        </button>
      ) : (
        <button
          onClick={handleNext}
          className="bg-green-500 text-white px-4 py-2 rounded"
        >
          {currentIndex === questions.length - 1 ? "Finish" : "Next"}
        </button>
      )}

      <div className="mt-4">
        <Link to="/tasks/aptitude" className="text-blue-500">← Back to topics</Link>
      </div>
    </div>
  );
};

export default AptitudeQuestionsPage;
