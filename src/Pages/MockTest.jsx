import React, { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  Tooltip,
  CartesianGrid,
  PieChart,
  Pie,
  Cell,
} from "recharts";

const COLORS = ["#3b82f6", "#10b981", "#f59e0b", "#ef4444"];

export default function MockTestTracker() {
  const navigate = useNavigate();
  const [dashboard, setDashboard] = useState({ mockTests: [] });
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  // Fetch mock tests
  useEffect(() => {
    fetch("http://localhost:5000/api/mock-tests", { credentials: "include" })
      .then((res) => res.json())
      .then((data) => {
        if (Array.isArray(data)) {
          setDashboard({ mockTests: data });
        } else {
          setError("Unexpected response from server");
          setDashboard({ mockTests: [] });
        }
        setLoading(false);
      })
      .catch((err) => {
        console.error("Error fetching mock tests:", err);
        setError("Failed to fetch mock tests");
        setLoading(false);
      });
  }, []);

  // Start new test (dummy + refresh list)
  const handleNewTest = async () => {
    const test = {
      name: "Mock Aptitude Test",
      score: 85,
      total: 100,
      accuracy: 85,
      sectionWise: [
        { section: "Quant", value: 70 },
        { section: "Reasoning", value: 80 },
        { section: "English", value: 90 },
      ],
    };

    await fetch("http://localhost:5000/api/mock-tests", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      credentials: "include",
      body: JSON.stringify(test),
    });

    const updated = await fetch("http://localhost:5000/api/mock-tests", {
      credentials: "include",
    }).then((res) => res.json());

    setDashboard({ mockTests: updated });
  };

  // Navigate to attempt page
  const handleStartTest = () => {
    // start with test1 (first test)
    navigate("/tasks/mocktest");
  };

  return (
    <section className="bg-white rounded-2xl shadow p-4">
      {/* Header */}
      <div className="flex items-start justify-between">
        <div>
          <h2 className="text-xl font-bold mb-1">Mock Test Tracker</h2>
          <p className="text-sm text-gray-500">
            Review your past attempts and track progress.
          </p>
        </div>
        <button
          className="mb-2 bg-green-500 text-white px-3 py-1 rounded shadow-sm hover:bg-green-600 focus:outline-none focus:ring-2 focus:ring-green-300"
          onClick={handleNewTest}
        >
          Start New Test
        </button>
      </div>

      {/* Loading State */}
      {loading && (
        <div className="py-8 text-center text-sm text-gray-500">
          Loading attempts…
        </div>
      )}

      {/* Content */}
      {!loading && (
        <>
          {error && (
            <div className="my-2 text-xs text-yellow-700 bg-yellow-50 p-2 rounded">
              {error}
            </div>
          )}

          {dashboard.mockTests.length === 0 ? (
            <div className="py-8 text-center text-gray-500">
              <p className="mb-2">No mock test attempts yet.</p>
              <button
              className="bg-blue-500 text-white px-4 py-2 rounded"
              onClick={handleStartTest}
              >
              Start your first test 🚀
              </button>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-4">
              {/* Attempts List */}
              <div className="col-span-1">
                <h3 className="font-semibold mb-2">Attempts</h3>
                <ul className="space-y-3">
                  {dashboard.mockTests.map((test) => (
                    <li
                      key={test._id}
                      className="flex justify-between items-center bg-gray-50 p-3 rounded"
                    >
                      <div>
                        <p className="font-medium">{test.name}</p>
                        <p className="text-xs text-gray-500">
                          {new Date(test.date).toLocaleDateString()}
                        </p>
                      </div>
                      <div className="text-right">
                        <div className="text-sm font-semibold text-green-700">
                          {test.score}%
                        </div>
                        <div className="text-xs text-gray-500">
                          Accuracy {test.accuracy}%
                        </div>
                        <div className="w-28 mt-2 bg-gray-200 h-2 rounded overflow-hidden">
                          <div
                            className="h-2 rounded"
                            style={{
                              width: `${test.accuracy}%`,
                              background:
                                "linear-gradient(90deg,#10b981,#3b82f6)",
                            }}
                          />
                        </div>
                      </div>
                    </li>
                  ))}
                </ul>
              </div>

              {/* Score Trend + Section Breakdown */}
              <div className="col-span-1 md:col-span-2 bg-white">
                <h3 className="font-semibold mb-2">Score Trend</h3>
                <div style={{ width: "100%", height: 240 }}>
                  <ResponsiveContainer width="100%" height="100%">
                    <LineChart
                      data={dashboard.mockTests}
                      margin={{ top: 10, right: 20, left: -10, bottom: 0 }}
                    >
                      <CartesianGrid stroke="#eee" strokeDasharray="3 3" />
                      <XAxis dataKey="date" />
                      <YAxis domain={[0, 100]} />
                      <Tooltip />
                      <Line
                        type="monotone"
                        dataKey="score"
                        stroke="#3b82f6"
                        strokeWidth={2}
                        dot={{ r: 3 }}
                      />
                    </LineChart>
                  </ResponsiveContainer>
                </div>

                {/* Section Breakdown (latest attempt) */}
                <div className="mt-4">
                  <h4 className="font-medium">
                    Latest Attempt - Section Breakdown
                  </h4>
                  {dashboard.mockTests[0]?.sectionWise ? (
                    <div className="flex gap-4 mt-2 flex-wrap">
                      {dashboard.mockTests[0].sectionWise.map((s, i) => (
                        <div
                          key={i}
                          className="w-36 bg-gray-50 p-3 rounded shadow-sm"
                        >
                          <p className="text-sm font-medium mb-2">
                            {s.section}
                          </p>
                          <div style={{ width: 120, height: 100 }}>
                            <ResponsiveContainer width="100%" height="100%">
                              <PieChart>
                                <Pie
                                  data={[
                                    s,
                                    {
                                      section: "Remaining",
                                      value: 100 - s.value,
                                    },
                                  ]}
                                  dataKey="value"
                                  nameKey="section"
                                  innerRadius={30}
                                  outerRadius={40}
                                  paddingAngle={2}
                                >
                                  <Cell fill={COLORS[i % COLORS.length]} />
                                  <Cell fill="#e5e7eb" />
                                </Pie>
                                <Tooltip />
                              </PieChart>
                            </ResponsiveContainer>
                          </div>
                          <div className="text-xs text-gray-600 mt-1">
                            {s.value}%
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="text-sm text-gray-500 mt-2">
                      No section data for the latest attempt.
                    </div>
                  )}
                </div>
              </div>
            </div>
          )}
        </>
      )}
    </section>
  );
}
