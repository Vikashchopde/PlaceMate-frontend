// src/pages/CompanyPreparationPage.jsx
import React from "react";
import { useParams, Link } from "react-router-dom";

const CompanyPreparationPage = () => {
  const { company } = useParams();

  const companyName = company.replace("-", " ").toUpperCase();

  return (
    <div className="p-6 bg-white rounded-xl shadow-md">
      <h2 className="text-3xl font-bold mb-6 text-blue-800">
        {companyName} Preparation
      </h2>

      <div className="space-y-4">
        <Link
          to={`/company/${company}/aptitude`}
          className="block text-lg text-blue-600 underline hover:text-blue-800"
        >
          ➤ Aptitude Round
        </Link>

        <Link
          to={`/company/${company}/dsa`}
          className="block text-lg text-blue-600 underline hover:text-blue-800"
        >
          ➤ DSA / Coding Round
        </Link>

        <Link
          to={`/company/${company}/technical`}
          className="block text-lg text-blue-600 underline hover:text-blue-800"
        >
          ➤ Technical Interview
        </Link>

        <Link
          to={`/company/${company}/hr`}
          className="block text-lg text-blue-600 underline hover:text-blue-800"
        >
          ➤ HR Round
        </Link>
      </div>

      <Link
        to="/"
        className="inline-block mt-8 text-sm text-gray-500 hover:text-black"
      >
        ← Back to Dashboard
      </Link>
    </div>
  );
};

export default CompanyPreparationPage;
