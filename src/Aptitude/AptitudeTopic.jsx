import React from "react";
import { Link } from "react-router-dom";
// import AptitudeTopicsPage from "../Companies/AptitudeTopicsPage";

const topics = [
  { name: "Profit and Loss", key: "profit-and-loss" },
  { name: "Time and Work", key: "time-and-work" },
  { name: "Average", key: "average" },
  { name: "Percentage", key: "percentage" },
  { name: "Simple Interest", key: "simple-interest" },
  { name: "Compound Interest", key: "compound-interest" },
  { name: "Ratio & Proportion", key: "ratio-and-proportion" },
  { name: "Probability", key: "probability" },
];

const AptitudeTopics = () => {
  return (
    <div className="p-4">
      {/* <AptitudeTopicsPage/> */}
      <h2 className="text-xl font-bold mb-4">Aptitude Topics</h2>
      <ul className="space-y-2 mb-4">
        {topics.map((topic) => (
          <li key={topic.key}>
            <Link
              to={`/tasks/aptitude/${topic.key}`}
              className="bg-blue-100 p-2 rounded block"
            >
              {topic.name}
            </Link>
          </li>
        ))}
      </ul>
      <Link to="/" className="inline-block bg-gray-200 hover:bg-gray-300 text-black px-4 py-2 rounded">
  ← Back to Home
</Link>

    </div>
  );
};

export default AptitudeTopics;
