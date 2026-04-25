import React, { useState, useEffect } from "react";
import { useParams, useNavigate } from "react-router-dom";
import mockTests from "../data/MockTest.js";
import axios from "axios";

const MockTestAttemptPage = () => {
  const { id } = useParams();
  const navigate = useNavigate();
  const userId = localStorage.getItem("userId");

  const test = mockTests.find((t) => t.id === id);
  const [current, setCurrent] = useState(0);
  const [answers, setAnswers] = useState(test ? Array(test.questions.length).fill(null) : []);
  const [selected, setSelected] = useState(null);
  const [feedback, setFeedback] = useState("");
  const [allowNext, setAllowNext] = useState(false);
  const [timer, setTimer] = useState(150);

  // ---------------- TIMER ----------------
  useEffect(() => {
    if (timer <= 0) {
      setFeedback("⏰ Time's up!");
      setAllowNext(true);
      return;
    }
    const interval = setInterval(() => setTimer((t) => t - 1), 1000);
    return () => clearInterval(interval);
  }, [timer]);

  // ---------------- HANDLE SELECT ----------------
  const handleSelect = (option) => setSelected(option);

  // ---------------- HANDLE SUBMIT ----------------
  const handleSubmit = async () => {
    if (selected === null) return;

    const newAnswers = [...answers];
    newAnswers[current] = selected;
    setAnswers(newAnswers);

    // Feedback
    if (selected === test.questions[current].answer) {
      setFeedback("✅ Correct!");
      setAllowNext(true);
    } else {
      setFeedback("❌ Wrong! Try again.");
      setAllowNext(false);
    }

    // Update mockProgress in backend
    try {
      await axios.post(`http://localhost:5000/api/progress/update/${userId}`, {
        type: "mockProgress",
        increment: 1,
      });
    } catch (err) {
      console.error("Failed to update progress:", err);
    }
  };

  // ---------------- SAVE RESULT ----------------
  const saveResult = async () => {
    if (!userId) return;
  
    // ✅ calculate score and section-wise data
    const correctCount = answers.filter((a, idx) => a === test.questions[idx].answer).length;
    const attempted = answers.filter((a) => a !== null).length;
    const percentage = attempted ? Math.round((correctCount / attempted) * 100) : 0;
  
    const sectionWise = {};
    test.questions.forEach((q, idx) => {
      const sec = q.section || "General";
      if (!sectionWise[sec]) sectionWise[sec] = { correct: 0, total: 0 };
      sectionWise[sec].total++;
      if (answers[idx] === q.answer) sectionWise[sec].correct++;
    });
  
    const sectionData = Object.keys(sectionWise).map((sec) => ({
      section: sec,
      value: Math.round((sectionWise[sec].correct / sectionWise[sec].total) * 100),
    }));
  
    try {
      // 1️⃣ Save test result
      await axios.post("http://localhost:5000/api/mock-tests", {
        userId,
        name: test.name,
        score: percentage,
        total: 100,
        accuracy: percentage,
        sectionWise: sectionData,
      });
  
      // 2️⃣ Update progress bar
      await axios.put(`http://localhost:5000/api/progress/update/${userId}`, {
        type: "mock",   
        increment: percentage, // ✅ backend correct key
      });
      
  
    } catch (err) {
      console.error("Failed to save mock test or update progress", err);
    }
  };
  

  // ---------------- NEXT QUESTION ----------------
  const handleNext = async () => {
    if (current < test.questions.length - 1) {
      setCurrent(current + 1);
      setSelected(null);
      setFeedback("");
      setAllowNext(false);
      setTimer(150);
    } else {
      await saveResult();
      navigate("/tasks/mock");
    }
  };

  // ---------------- EXIT TEST ----------------
  const handleExit = async () => {
    if (window.confirm("Exit test? Your progress will be saved.")) {
      await saveResult();
      navigate("/tasks/mock");
    }
  };

  if (!test) {
    return (
      <div className="p-4">
        <h2>Test not found</h2>
        <button className="bg-blue-500 text-white px-2 py-1 rounded" onClick={() => navigate("/tasks/mock")}>
          Back to Tests
        </button>
      </div>
    );
  }

  // ---------------- RENDER ----------------
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">{test.name}</h2>
      <p className="mb-2 font-semibold">
        Question {current + 1} of {test.questions.length}
      </p>
      <p className="mb-2 text-red-500">⏳ Time left: {timer}s</p>
      <p className="mb-4">{test.questions[current].question}</p>

      <div className="space-y-2 mb-4">
        {test.questions[current].options.map((opt, i) => (
          <button
            key={i}
            onClick={() => handleSelect(opt)}
            className={`block w-full text-left px-2 py-1 rounded ${selected === opt ? "bg-blue-300" : "bg-gray-200"}`}
          >
            {opt}
          </button>
        ))}
      </div>

      {feedback && <p className={`mt-2 ${feedback.includes("Correct") ? "text-green-600" : "text-red-600"}`}>{feedback}</p>}

      <div className="space-y-4 mt-4">
        <button onClick={handleSubmit} disabled={!selected} className="bg-yellow-500 text-white px-2 py-1 rounded">
          Submit Answer
        </button>
        <button onClick={handleNext} disabled={!allowNext} className="bg-green-500 text-white px-2 py-1 rounded">
          {current === test.questions.length - 1 ? "Finish Test" : "Next"}
        </button>
        <button onClick={handleExit} className="bg-red-500 text-white px-2 py-1 rounded">
          Exit Test
        </button>
      </div>
    </div>
  );
};

export default MockTestAttemptPage;
