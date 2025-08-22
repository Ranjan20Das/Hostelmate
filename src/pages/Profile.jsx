import React, { useState } from "react";
import { useAuth } from "../context/AuthContext";
import { useNavigate } from "react-router-dom";
import defaultProfile from "../assets/default-profile.png"; // Ensure this image exists

const Profile = () => {
  const { user, logout } = useAuth();
  const navigate = useNavigate();
  const [selectedTab, setSelectedTab] = useState("personal");

  const handleLogout = () => {
    logout();
    navigate("/choose-role");
  };

  return (
    <div className="flex min-h-screen bg-gray-500">
      {/* Sidebar */}
      <div className="w-1/4 bg-indigo-400 shadow-lg p-6">
        <div className="flex flex-col items-center">
          <img
            src={defaultProfile}
            alt="Profile"
            className="w-24 h-24 rounded-full object-cover border-2 border-blue-500"
          />
          <h2 className="text-xl font-semibold mt-4">{user?.email || "Guest"}</h2>

          <div className="mt-6 w-full">
            <button
              onClick={() => setSelectedTab("personal")}
              className={`block w-full text-left px-4 py-2 rounded-md ${
                selectedTab === "personal"
                  ? "bg-blue-500 text-white"
                  : "hover:bg-gray-200"
              }`}
            >
              Personal Information
            </button>
            <button
              onClick={handleLogout}
              className="block w-full text-left px-4 py-2 mt-4 rounded-md bg-red-500 text-white hover:bg-red-600"
            >
              Logout
            </button>
          </div>
        </div>
      </div>

      {/* Content Area */}
      <div className="flex-1 p-10">
        {selectedTab === "personal" && (
          <div className="bg-white shadow-md rounded-lg p-8 max-w-2xl mx-auto">
            <h2 className="text-2xl font-semibold mb-6">Personal Information</h2>
            <form className="space-y-4">
              <div>
                <label className="block text-gray-700">Full Name</label>
                <input
                  type="text"
                  placeholder="Enter your full name"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-gray-700">Phone Number</label>
                <input
                  type="text"
                  placeholder="Enter your phone number"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                />
              </div>
              <div>
                <label className="block text-gray-700">Address</label>
                <textarea
                  rows="3"
                  placeholder="Enter your address"
                  className="w-full px-4 py-2 border rounded-md focus:outline-none focus:ring-2 focus:ring-blue-400"
                ></textarea>
              </div>
              <button
                type="submit"
                className="bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700"
              >
                Save Changes
              </button>
            </form>
          </div>
        )}
      </div>
    </div>
  );
};

export default Profile;
