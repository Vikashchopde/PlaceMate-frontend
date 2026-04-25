// src/DSA/DsaTopics.jsx
import React from "react";
import { Link } from "react-router-dom";

const dsaTopics = [
  { name: "Arrays", key: "arrays" },
  { name: "Strings", key: "strings" },
  { name: "Linked List", key: "linked-list" },
  { name: "Stack & Queue", key: "stack-queue" },
  { name: "Recursion & Backtracking", key: "recursion-backtracking" },
  { name: "Searching & Sorting", key: "searching-sorting" },
  { name: "Hashing", key: "hashing" },
  { name: "Binary Trees", key: "binary-trees" },
  { name: "Binary Search Trees", key: "binary-search-trees" },
  { name: "Graphs", key: "graphs" },
  { name: "Heap & Priority Queue", key: "heap-priority-queue" },
  { name: "Dynamic Programming", key: "dynamic-programming" },
  { name: "Greedy Algorithms", key: "greedy-algorithms" },
];

const DsaTopics = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">DSA Topics</h2>
      <ul className="space-y-2">
        {dsaTopics.map((topic) => (
          <li key={topic.key}>
            <Link
              to={`/tasks/dsa/${topic.key}`}
              className="bg-green-100 p-2 rounded block"
            >
              {topic.name}
            </Link>
          </li>
        ))}
      </ul>
      <Link
        to="/"
        className="inline-block mt-4 bg-blue-500 text-white px-4 py-2 rounded"
      >
        Back to Dashboard
      </Link>
    </div>
  );
};

export default DsaTopics;
