import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import companyList from "../Companies/companyList.js";
import { CircularProgressbar, buildStyles } from "react-circular-progressbar";
import "react-circular-progressbar/dist/styles.css";
import ResumeAnalyzer from "../Pages/ResumeAnalyzer.jsx";
import PdfNotesSection from "./Notes.jsx";
import {
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  ResponsiveContainer,
} from "recharts";

const Dashboard = () => {
  const [dashboard, setDashboard] = useState({
    overallProgress: 0,
    dailyStreak: 0,
    todayTasks: {},
    mockTests: [],
  });

  const userId = localStorage.getItem("userId");

  // 🔥 Fetch dashboard only (single source of truth)
  const fetchDashboard = async () => {
    if (!userId) return;

    try {
      const res = await axios.get(
        `http://localhost:5000/api/dashboard/${userId}`
      );

      if (res.data) {
        setDashboard(res.data);
      }
    } catch (err) {
      console.error("Error fetching dashboard:", err);
    }
  };

  useEffect(() => {
    fetchDashboard();
  }, [userId]);

  return (
    <div className="p-4 space-y-6 bg-gray-50 min-h-screen">
      {/* Dashboard Summary */}
      <section className="bg-white rounded-2xl shadow p-4 grid grid-cols-1 md:grid-cols-2 gap-4">
        <div className="flex flex-col items-center justify-center">
          <h2 className="text-xl font-bold mb-2">Overall Progress</h2>

          <div className="w-32 h-32">
            <CircularProgressbar
              value={dashboard.overallProgress ?? 0}
              text={`${dashboard.overallProgress ?? 0}%`}
              styles={buildStyles({
                pathTransitionDuration: 0.5,
                textColor: "#000",
                pathColor: "#3b82f6",
                trailColor: "#e5e7eb",
              })}
            />
          </div>

          <p className="mt-2 text-sm text-gray-600">
            Daily Streak:{" "}
            <span className="font-semibold">
              {dashboard.dailyStreak ?? 0} days
            </span>
          </p>
        </div>

        <div className="flex flex-col justify-center space-y-2">
          <h2 className="text-xl font-bold">Today's Tasks</h2>
          <ul className="space-y-2">
            <li className="flex justify-between items-center">
              <Link
                to="/tasks/aptitude"
                className="text-blue-600 hover:underline"
              >
                Aptitude Questions
              </Link>
              <span>{dashboard.todayTasks?.aptitude ?? 0}</span>
            </li>

            <li className="flex justify-between items-center">
              <Link to="/tasks/dsa" className="text-blue-600 hover:underline">
                Solve DSA Problem
              </Link>
              <span>
                {dashboard.todayTasks?.dsaSolved ? "✔️" : "❌"}
              </span>
            </li>

            <li className="flex justify-between items-center">
              <Link
                to="/tasks/mocktest"
                className="text-blue-600 hover:underline"
              >
                Take Mock Test
              </Link>
              <span>{dashboard.todayTasks?.mockTest ?? 0}</span>
            </li>
          </ul>
        </div>
      </section>

      {/* Resume Analyzer */}
      <section className="bg-white rounded-2xl shadow p-4">
        <h2 className="text-xl font-semibold mb-2">Resume Analyzer</h2>
        <ResumeAnalyzer />
      </section>

      {/* Company Preparation */}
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

      {/* Notes */}
      <section className="bg-white rounded-2xl shadow p-4">
        <h2 className="text-xl font-bold mb-2">Notes</h2>
        <PdfNotesSection />
      </section>

      {/* Mock Test Tracker + Chart */}
      <section className="bg-white rounded-2xl shadow p-4">
        <h2 className="text-xl font-bold mb-2">Mock Test Tracker</h2>

        <Link
          to="/tasks/mocktest"
          className="mb-2 bg-green-500 text-white px-3 py-1 rounded inline-block"
        >
          Start New Test
        </Link>

        <ul className="text-sm space-y-1">
          {dashboard.mockTests?.map((test, idx) => (
            <li key={idx}>
              {test.name} — {test.score}% (
              {new Date(test.date).toLocaleDateString()})
            </li>
          ))}
        </ul>

        <div className="mt-4">
          <h3 className="font-semibold mb-2">Score Trend</h3>
          <ResponsiveContainer width="100%" height={200}>
            <LineChart data={dashboard.mockTests ?? []}>
              <CartesianGrid stroke="#eee" />
              <XAxis
                dataKey="date"
                tickFormatter={(date) =>
                  new Date(date).toLocaleDateString()
                }
              />
              <YAxis domain={[0, 100]} />
              <Tooltip
                labelFormatter={(label) =>
                  new Date(label).toLocaleDateString()
                }
              />
              <Line
                type="monotone"
                dataKey="score"
                stroke="#3b82f6"
              />
            </LineChart>
          </ResponsiveContainer>
        </div>
      </section>
    </div>
  );
};

export default Dashboard;
