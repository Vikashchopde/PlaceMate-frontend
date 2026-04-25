import React from "react";
import { Link, useParams } from "react-router-dom";

const DSATopicsPage = () => {
  const { company } = useParams();

  const dsaTopics = [
    "Arrays",
    "Strings",
    "Linked List",
    "Stack & Queue",
    "Recursion & Backtracking",
    "Searching & Sorting",
    "Hashing",
    "Binary Trees",
    "Binary Search Trees",
    "Graphs",
    "Heap & Priority Queue",
    "Dynamic Programming",
    "Greedy Algorithms",
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 capitalize">
        {company.replace("-", " ")} – DSA Round
      </h2>

      {/* DSA Section */}
      <div>
        <h3 className="text-xl font-semibold mb-2">💻 Data Structures & Algorithms</h3>
        <ul className="grid grid-cols-2 gap-2">
          {dsaTopics.map((topic, idx) => (
            <li key={idx}>
              <Link
                to={`/company/${company}/dsa/${topic.toLowerCase().replaceAll(" ", "-")}`}
                className="block bg-purple-100 hover:bg-purple-200 px-3 py-2 rounded"
              >
                {topic}
              </Link>
            </li>
          ))}
        </ul>
      </div>
    </div>
  );
};

export default DSATopicsPage;
