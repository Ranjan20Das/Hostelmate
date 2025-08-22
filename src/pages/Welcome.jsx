// src/pages/Welcome.jsx
import React from 'react';
import { Link } from 'react-router-dom';

const Welcome = () => {
  return (
    <div className="h-screen w-screen bg-gradient-to-br from-[#0a1a3a] to-indigo-500 flex items-center justify-center text-white">
      <div className="text-center p-8 rounded-2xl shadow-xl backdrop-blur-md bg-white/10 animate-fade-in-scale">
        <h1 className="text-4xl md:text-5xl font-bold mb-4">Welcome to</h1>
        <h2 className="text-3xl md:text-4xl font-semibold">HostelMate System</h2>
        <p className="text-xl mt-2 mb-6">from Brookstone University</p>
        <Link to="/student-dashboard">
          <button className="mt-4 px-6 py-3 bg-white text-indigo-700 font-semibold rounded-xl hover:bg-indigo-100 transition duration-300 animate-slide-up">
            Get Started
          </button>
        </Link>
      </div>
    </div>
  );
};

export default Welcome;
