import React from "react";
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaWifi,
  FaBed,
  FaUtensils,
  FaUserShield,
} from "react-icons/fa";

const HostelHome = () => {
  return (
    <div className="w-full min-h-screen flex flex-col bg-white text-gray-900">
      {/* Hero Section */}
      <section className="h-screen bg-[url('/hostel1.jpg')] bg-cover bg-center text-white flex flex-col justify-center items-center text-center mt-0">
          <h1 className="text-5xl font-bold drop-shadow-lg mb-4 animate-fade-in">
            Welcome to HostelMate
          </h1>
          <p className="text-xl max-w-xl animate-fade-in delay-200">
            A Smart Hostel Management System by Brookstone University
          </p>
      </section>
      {/* Features */}
      <section className="w-full py-20 bg-gray-100 text-center">
        <h2 className="text-4xl font-bold mb-12">Why Choose Us?</h2>
        <div className="grid grid-cols-1 md:grid-cols-4 gap-10 px-10">
          <div className="flex flex-col items-center animate-slide-in-up">
            <FaBed className="text-5xl text-indigo-700 mb-4" />
            <h3 className="text-xl font-semibold">Comfortable Rooms</h3>
            <p>Spacious, ventilated, and secure hostel rooms.</p>
          </div>
          <div className="flex flex-col items-center animate-slide-in-up delay-100">
            <FaWifi className="text-5xl text-indigo-700 mb-4" />
            <h3 className="text-xl font-semibold">Free Wi-Fi</h3>
            <p>24x7 high-speed internet access for all students.</p>
          </div>
          <div className="flex flex-col items-center animate-slide-in-up delay-200">
            <FaUtensils className="text-5xl text-indigo-700 mb-4" />
            <h3 className="text-xl font-semibold">Hygienic Mess</h3>
            <p>Nutritious and hygienic food served daily.</p>
          </div>
          <div className="flex flex-col items-center animate-slide-in-up delay-300">
            <FaUserShield className="text-5xl text-indigo-700 mb-4" />
            <h3 className="text-xl font-semibold">24/7 Security</h3>
            <p>Safe campus with CCTV and wardens.</p>
          </div>
        </div>
      </section>

      {/* Image Gallery */}
      <section className="w-full py-20 bg-white text-center">
        <h2 className="text-4xl font-bold mb-12">Our Hostel Life</h2>
        <div className="flex flex-wrap justify-center gap-8 px-6">
          <img
            src="/hostel4.jpg"
            alt="Hostel 1"
            className="w-80 h-56 rounded-lg shadow-lg transition-transform hover:scale-105"
          />
          <img
            src="/hostel2.jpg"
            alt="Hostel 2"
            className="w-80 h-56 rounded-lg shadow-lg transition-transform hover:scale-105"
          />
          <img
            src="/hhostel3.jpg"
            alt="Hostel 3"
            className="w-80 h-56 rounded-lg shadow-lg transition-transform hover:scale-105"
          />
        </div>
      </section>

      {/* Facilities Grid */}
      <section className="w-full py-16 bg-indigo-50">
        <h2 className="text-3xl font-bold text-center mb-10">
          Facilities at a Glance
        </h2>
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-8 px-10">
          {[
            "Common Room with TV",
            "Laundry Services",
            "Clean Washrooms",
            "Visitor Log Management",
            "Student Complaint Portal",
            "Event Management Board",
            "Study Lounges",
            "Power Backup",
            "Fire Safety",
          ].map((item, index) => (
            <div
              key={index}
              className="bg-white p-6 rounded-lg shadow hover:shadow-xl transition duration-300"
            >
              <h3 className="text-lg font-semibold text-indigo-700">{item}</h3>
            </div>
          ))}
        </div>
      </section>

      {/* Footer */}
      <footer className="w-full bg-[#0a1a3a] text-white py-8 px-4 flex flex-col items-center space-y-3">
        <p className="text-center text-sm">
          © {new Date().getFullYear()} Brookstone University. All rights
          reserved.
        </p>
        <div className="flex space-x-5 text-xl">
          <a
            href="https://facebook.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaFacebookF className="hover:text-blue-400 transition" />
          </a>
          <a
            href="https://instagram.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaInstagram className="hover:text-pink-500 transition" />
          </a>
          <a
            href="https://twitter.com"
            target="_blank"
            rel="noopener noreferrer"
          >
            <FaTwitter className="hover:text-blue-300 transition" />
          </a>
        </div>
      </footer>
    </div>
  );
};

export default HostelHome;
