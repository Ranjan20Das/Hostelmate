import React, { useState, useRef, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import { Menu } from "lucide-react";
import { useRole } from "./context/RoleContext";

const Navbar = () => {
  const [menuOpen, setMenuOpen] = useState(false);
  const menuRef = useRef();
  const { role } = useRole();
  const navigate = useNavigate();

  useEffect(() => {
    const handleClickOutside = (e) => {
      if (menuRef.current && !menuRef.current.contains(e.target)) {
        setMenuOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  return (
    <nav className="bg-[#0a1a3a] text-white shadow-md">
      <div className="max-w-7xl mx-auto px-4 py-3 flex items-center justify-between">
        <div className="flex items-center space-x-3">
          {/* Hamburger Menu */}
          <div className="relative right-20" ref={menuRef}>
            <button onClick={() => setMenuOpen(!menuOpen)} className="focus:outline-none">
              <Menu className="h-6 w-6 text-white" />
            </button>
            {menuOpen && (
              <div className="absolute mt-2 left-0 bg-white text-black rounded-md shadow-lg w-44 z-50">
                <Link to="/profile" className="block px-4 py-2 hover:bg-gray-100">Profile</Link>
                <Link to="/about" className="block px-4 py-2 hover:bg-gray-100">About</Link>
                <Link to="/contact" className="block px-4 py-2 hover:bg-gray-100">Contact</Link>
                <Link to="/query" className="block px-4 py-2 hover:bg-gray-100">
                  {role === "admin" ? "Review Query" : "Query"}
                </Link>
              </div>
            )}
          </div>

          {/* Logo + Title */}
          <div className="flex items-center space-x-3">
            <img src="/university-logo.png" alt="Logo" className="h-10 w-10 rounded-full" />
            <div className="leading-tight">
              <span className="text-lg font-bold">Brookstone University</span>
              <br />
              <span className="text-sm text-gray-200 ">Smart Hostel System</span>
            </div>
          </div>
        </div>

        {/* Right side nav links */}
        <div className="flex items-center space-x-6">
          <Link to="/notice" className="hover:underline font-medium">Notice Board</Link>
          <Link to="/" className="hover:underline font-medium">Home</Link>
          <button
            onClick={() => navigate("/choose-role")}
            className="bg-white text-blue-900 px-4 py-1 rounded hover:bg-blue-100 text-sm"
          >
            Choose Role
          </button>
        </div>
      </div>
    </nav>
  );
};

export default Navbar;





