import React from "react";
import { Link } from "react-router-dom";
import mockTests from "../data/MockTest.js";

const MockTestsPage = () => {
  return (
    <div className="p-4">
      <h2 className="text-xl font-bold mb-4">Available Mock Tests</h2>
      <ul className="space-y-2">
        {mockTests.map((test) => (
          <li
            key={test.id}
            className="bg-gray-100 p-2 rounded flex justify-between items-center"
          >
            <div>
              <h3 className="font-semibold">{test.name}</h3>
              <p>{test.questions.length} questions</p>
            </div>
            <Link
              to={`/tasks/mock/${test.id}`}
              className="bg-blue-500 text-white px-2 py-1 rounded"
            >
              Start Test
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default MockTestsPage;
