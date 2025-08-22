
// src/pages/StudentDashboard.jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const StudentDashboard = () => {
  return (
    <div
      className="relative w-full min-h-screen bg-cover bg-center animate-fade-in-up"
      style={{ backgroundImage: "url('/assets/dashboard-bg.png')" }} // Ensure image is in public/assets
    >
      <div className="backdrop-blur-md bg-white/70 min-h-screen p-8">
        <div className="flex flex-col md:flex-row space-y-6 md:space-y-0 md:space-x-6">
          {/* Sidebar */}
          <aside className="md:w-1/4 space-y-4 bg-green-100 p-4 rounded-xl shadow-md">
            <h2 className="text-xl font-semibold mb-2 text-green-900">Student Menu</h2>
            <ul className="space-y-2">
              <li>
                <Link to="compatibility" className="text-green-800 hover:underline">Match Preferences</Link>
              </li>
              <li>
                <Link to="complaints" className="text-green-800 hover:underline">Submit Complaint</Link>
              </li>
            </ul>
          </aside>

          {/* Main content area */}
          <section className="flex-1 bg-white p-6 rounded-xl shadow-md animate-fade-in">
            <Outlet />
          </section>
        </div>
      </div>
    </div>
  );
};

export default StudentDashboard;
