import React from "react";

const Profile = () => {
  // Local dummy data
  const user = {
    name: "Vikas Chopde",
    email: "vikas@example.com",
    bio: "Final Year BCA Student | MERN & AI Learner",
    avatar: "https://plus.unsplash.com/premium_photo-1676736592730-bfd847c0c8c8?w=600&auto=format&fit=crop&q=60&ixlib=rb-4.1.0&ixid=M3wxMjA3fDB8MHxzZWFyY2h8N3x8Ym95fGVufDB8fDB8fHww",
  };

  return (
    <div className="p-4 bg-gray-50 min-h-screen">
      <div className="bg-white rounded-2xl shadow p-6 max-w-md mx-auto">
        <img
          src={user.avatar}
          alt="profile"
          className="w-24 h-24 rounded-full mx-auto mb-4"
        />
        <h2 className="text-xl font-bold text-center">{user.name}</h2>
        <p className="text-gray-600 text-center">{user.email}</p>
        <p className="mt-2 text-sm text-center">{user.bio}</p>
      </div>
    </div>
  );
};

export default Profile;
