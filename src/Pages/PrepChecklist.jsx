import React from "react";
import { Link } from "react-router-dom";
import  companyList from "../Companies/companyList.js"
// src/pages/PrepChecklist.jsx
export default function PrepChecklist() {
    return (
      <>
      {/* <div>
        <h2 className="text-2xl font-bold text-gray-800 mb-4">Company Prep Checklist</h2>
        <p className="text-gray-600">📌 Select your company and track your preparation progress.</p>
      </div> */}
       <section className="bg-white rounded-2xl shadow p-4">
  <h2 className="text-xl font-bold mb-2">Company Preparation</h2>
  <div className="flex flex-wrap gap-2">
    {companyList.map((company) => (
      <Link
        key={company.route}
        to={`/company/${company.route}`}
        className="bg-gray-100 px-3 py-2 rounded hover:bg-blue-100 transition"
      >
        {company.name}
      </Link>
    ))}
  </div>
      </section>

      </>

    );
  };
  
