// src/Technical/TechnicalTopics.jsx
import React from "react";
import { Link, useParams } from "react-router-dom";

const technicalTopics = [
  { name: "OOPS Concepts", key: "oops-concepts" },
  { name: "DBMS", key: "dbms" },
  { name: "Operating System", key: "operating-system" },
  { name: "Computer Networks", key: "computer-networks" },
  { name: "Programming Fundamentals", key: "programming-fundamentals" },
  { name: "System Design Basics", key: "system-design" },
];

const TechnicalTopics = () => {
  const { company } = useParams(); // company name from the URL

  return (
    <div className="p-4">
      <h2 className="text-3xl capitalize font-bold mb-4">
        {company} - Technical Interview Topics
      </h2>
      <ul className="space-y-2">
        {technicalTopics.map((topic) => (
          <li key={topic.key}>
            <Link to={`/company/${company}/technical/${topic.key}`}

              className="block text-lg text-blue-600 underline hover:text-blue-800"
            >
              ➤ {topic.name}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        to={`/company/${company}`}
        className="inline-block mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Back to {company} Dashboard
      </Link>
    </div>
  );
};

export default TechnicalTopics;
