import React from "react";
import { Link, useNavigate } from "react-router-dom";

export default function TopNavbar() {
  const navigate = useNavigate();
  const token = localStorage.getItem("accessToken");
  const userEmail = localStorage.getItem("userEmail"); // you can set this in login response later

  const handleLogout = () => {
    localStorage.removeItem("accessToken");
    localStorage.removeItem("userEmail");
    navigate("/auth"); // redirect to login page
  };

  return (
    <header className="flex justify-between items-center bg-white shadow px-6 py-4">
      <h1 className="text-xl font-semibold text-gray-800">Welcome Back 👋</h1>

      <div className="flex items-center gap-4">
        {token ? (
          // ✅ If logged in → show user info
          <>
            <span className="text-sm text-gray-600">{userEmail}</span>
            <img
              src="https://i.pravatar.cc/40"
              alt="profile"
              className="w-10 h-10 rounded-full"
            />
            <button
              onClick={handleLogout}
              className="bg-red-500 text-white px-3 py-1 rounded hover:bg-red-600 text-sm"
            >
              Logout
            </button>
          </>
        ) : (
          // ❌ If not logged in → show Signup/Login button
          <Link
            to="/auth"
            className="bg-blue-500 text-white px-3 py-1 rounded hover:bg-blue-600 text-sm"
          >
            Signup / Login
          </Link>
        )}
      </div>
    </header>
  );
}
