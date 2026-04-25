import React, { useState } from "react";
import axios from "axios";

const ResumeAnalyzer = () => {
  const [resume, setResume] = useState(null);
  const [result, setResult] = useState(null);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState(null);

  const handleFileChange = (e) => setResume(e.target.files[0]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!resume) return alert("कृपया पहले एक PDF resume अपलोड करें");

    const formData = new FormData();
    formData.append("resume", resume); // backend field name must match

    try {
      setLoading(true);
      setError(null);
      setResult(null);

      const res = await axios.post("http://localhost:5000/resume/analyze", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });
      

      setResult(res.data);
    } catch (err) {
      console.error("Upload failed:", err);
      const msg = err?.response?.data?.error || "Resume analysis failed. Please try again.";
      setError(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="p-6 max-w-2xl mx-auto">
      <h2 className="text-2xl font-bold mb-4">📄 Resume Analyzer</h2>

      {/* File Upload Form */}
      <form onSubmit={handleSubmit} className="mb-6 flex gap-2">
        <input
          type="file"
          accept=".pdf"
          onChange={handleFileChange}
          className="border p-2 rounded w-full"
        />
        <button
          type="submit"
          disabled={loading}
          className="bg-blue-600 text-white px-4 py-2 rounded hover:bg-blue-700 disabled:bg-gray-400"
        >
          {loading ? "Analyzing..." : "Analyze"}
        </button>
      </form>

      {/* Error Message */}
      {error && (
        <div className="bg-red-100 text-red-800 p-3 rounded mb-4">
          {error}
        </div>
      )}

      {/* Analysis Result */}
      {result && (
        <div className="bg-gray-100 p-4 rounded shadow space-y-4">
          {/* If backend returns structured data */}
          {result.score && (
            <>
              <h3 className="text-lg font-semibold">
                Score: {result.score}/100
              </h3>

              {result.tips && result.tips.length > 0 && (
                <div>
                  <strong>✅ Tips:</strong>
                  <ul className="list-disc ml-5">
                    {result.tips.map((tip, idx) => (
                      <li key={idx}>{tip}</li>
                    ))}
                  </ul>
                </div>
              )}

              {result.mistakes && result.mistakes.length > 0 && (
                <div>
                  <strong>⚠️ Mistakes:</strong>
                  <ul className="list-disc ml-5">
                    {result.mistakes.map((mistake, idx) => (
                      <li key={idx}>{mistake}</li>
                    ))}
                  </ul>
                </div>
              )}
            </>
          )}

          {/* OpenAI AI Text Response */}
          {result.analysis && (
            <div>
              <h3 className="text-lg font-semibold mb-2">🧠 AI Analysis:</h3>
              <pre className="whitespace-pre-wrap bg-white p-2 rounded text-sm">
                {result.analysis}
              </pre>
            </div>
          )}

          {/* Raw Resume Text */}
          {result.raw && (
            <details className="mt-4">
              <summary className="cursor-pointer text-blue-600">
                Show Extracted Resume Text
              </summary>
              <pre className="bg-white p-2 rounded text-sm overflow-x-auto">
                {result.raw}
              </pre>
            </details>
          )}
        </div>
      )}
    </div>
  );
};

export default ResumeAnalyzer;
