import React from "react";
import { Link, useParams } from "react-router-dom";

const AptitudeTopicsPage = () => {
  const { company } = useParams();

  const quantitativeTopics = [
    "Number System",
    "Time, Speed & Distance",
    "Work & Time",
    "Profit & Loss",
    "Percentage",
    "Ratio & Proportion",
    "Simple & Compound Interest",
    "Mixtures & Alligation",
    "LCM & HCF",
    "Permutations & Combinations",
    "Probability",
    "Mensuration",
    "Progressions",
    "Data Interpretation",
    "Clocks & Calendars",
  ];

  const reasoningTopics = [
    "Number Series",
    "Coding-Decoding",
    "Blood Relations",
    "Seating Arrangement",
    "Syllogism",
    "Puzzles",
    "Data Sufficiency",
    "Direction Sense",
    "Analogy",
    "Logical Statements",
    "Reading Comprehension",
    "Synonyms & Antonyms",
    "Fill in the Blanks",
  ];

  return (
    <div className="p-6">
      <h2 className="text-2xl font-bold mb-4 capitalize">
        {company.replace("-", " ")} – Aptitude Round
      </h2>

      {/* Quantitative Section */}
      <div className="mb-6">
        <h3 className="text-xl font-semibold mb-2">📘 Quantitative Aptitude</h3>
        <ul className="grid grid-cols-2 gap-2">
          {quantitativeTopics.map((topic, idx) => (
            <li key={idx}>
              <Link
                to={`/company/${company}/aptitude/${topic.toLowerCase().replaceAll(" ", "-")}`}
                className="block bg-yellow-100 hover:bg-yellow-200 px-3 py-2 rounded"
              >
                {topic}
              </Link>
            </li>
          ))}
        </ul>
      </div>

      {/* Reasoning Section */}
      <div>
        <h3 className="text-xl font-semibold mb-2">🧠 Logical Reasoning & Verbal</h3>
        <ul className="grid grid-cols-2 gap-2">
          {reasoningTopics.map((topic, idx) => (
            <li key={idx}>
              <Link
                to={`/company/${company}/reasoning/${topic.toLowerCase().replaceAll(" ", "-")}`}
                className="block bg-blue-100 hover:bg-blue-200 px-3 py-2 rounded"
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

export default AptitudeTopicsPage;
