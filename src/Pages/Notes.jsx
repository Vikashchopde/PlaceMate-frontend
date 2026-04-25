import React, { useState, useEffect, useRef } from "react";
import axios from "axios";

const PdfNotesSection = () => {
  const [notes, setNotes] = useState([]);
  const [file, setFile] = useState(null);
  const fileInputRef = useRef(null); // ✅ ref to reset input

  const userId = "665123456789abcd12345678";

  useEffect(() => {
    axios
      .get(`http://localhost:5000/api/notes/${userId}`)
      .then((res) => setNotes(res.data))
      .catch((err) => console.error(err));
  }, []);

  const uploadNote = async () => {
    if (!file) return alert("Select a PDF first!");

    const formData = new FormData();
    formData.append("pdf", file);
    formData.append("userId", userId);

    try {
      const res = await axios.post("http://localhost:5000/api/notes", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      });

      setNotes([res.data, ...notes]);
      setFile(null);

      // ✅ Reset file input visually
      if (fileInputRef.current) fileInputRef.current.value = "";
    } catch (err) {
      console.error("Upload failed:", err.response?.data || err.message);
      alert("Upload failed, check console");
    }
  };

  return (
    <section className="bg-white rounded-2xl shadow p-4">
      <h2 className="text-xl font-bold mb-2">PDF Notes</h2>

      <div className="flex gap-2 mb-3">
        <input
          type="file"
          accept="application/pdf"
          ref={fileInputRef} // ✅ attach ref
          onChange={(e) => setFile(e.target.files[0])}
          className="border p-1"
        />
        <button
          onClick={uploadNote}
          className="bg-blue-500 text-white px-3 py-1 rounded"
        >
          Upload
        </button>
      </div>

      {notes.map((note) => (
        <div
          key={note._id}
          className="flex justify-between items-center bg-gray-100 rounded p-2 mb-2"
        >
          <a
            href={`http://localhost:5000${note.fileUrl}`}
            target="_blank"
            rel="noopener noreferrer"
            className="text-blue-600 underline"
          >
            {note.filename}
          </a>
          <button
            onClick={async () => {
              await axios.delete(`http://localhost:5000/api/notes/${note._id}`);
              setNotes(notes.filter((n) => n._id !== note._id));
            }}
            className="text-red-500 cursor-pointer text-xs"
          >
            ❌
          </button>
        </div>
      ))}
    </section>
  );
};

export default PdfNotesSection;
