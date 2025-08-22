import React from 'react';
import { useNavigate } from 'react-router-dom';
import { useRole } from '../context/RoleContext';

const ChooseRole = () => {
  const navigate = useNavigate();
  const { setRole } = useRole();

  const handleRoleSelection = (role, path) => {
    setRole(role);
    navigate(path);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-blue-500 to-purple-600 flex flex-col items-center justify-center text-white px-4 text-center">
      <h1 className="text-4xl md:text-5xl font-bold mb-4 animate-fade-in">
        Welcome to HostelMate System
      </h1>
      <h2 className="text-2xl md:text-3xl font-medium mb-10 animate-fade-in">
        from Brookstone University
      </h2>

      <div className="flex flex-col md:flex-row space-y-4 md:space-y-0 md:space-x-8 animate-slide-in-up">
        <button
          onClick={() => handleRoleSelection('student', '/student-login')}
          className="bg-white text-blue-600 px-6 py-3 rounded-xl font-semibold hover:bg-blue-100 transition shadow-lg"
        >
          I'm a Student
        </button>
        <button
          onClick={() => handleRoleSelection('admin', '/admin-login')}
          className="bg-white text-purple-600 px-6 py-3 rounded-xl font-semibold hover:bg-purple-100 transition shadow-lg"
        >
          I'm an Admin
        </button>
      </div>
    </div>
  );
};

export default ChooseRole;
