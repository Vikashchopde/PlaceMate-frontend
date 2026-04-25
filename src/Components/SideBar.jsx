// src/components/Sidebar.jsx
import { Link, useLocation } from "react-router-dom";
import React from "react";

const navItems = [
  { name: "Dashboard", path: "/" },
  { name: "Resume Analyzer", path: "/resume" },
  { name: "Company Prep", path: "/checklist" },
  { name: "Notes", path: "/flashcards" },
  { name: "Mock Tests", path: "/mock-tests" },
];

export default function SideBar() {
  const { pathname } = useLocation();

  return (
    <aside className="w-64 bg-white shadow h-screen sticky top-0 flex flex-col">
      <div className="p-6 text-2xl font-bold text-blue-600 tracking-tight">
        PlaceMate
      </div>
      <nav className="flex flex-col gap-1 px-2 mt-2">
        {navItems.map((item) => (
          <Link
            key={item.name}
            to={item.path}
            className={`px-4 py-2 rounded-lg transition text-base ${
              pathname === item.path
                ? "bg-blue-100 text-blue-700 font-semibold"
                : "hover:bg-gray-100"
            }`}
          >
            {item.name}
          </Link>
        ))}
      </nav>
    </aside>
  );
}
