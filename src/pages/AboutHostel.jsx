import React from 'react';
import {
  FaWifi,
  FaBed,
  FaUtensils,
  FaUserShield,
  FaFacebookF,
  FaInstagram,
  FaTwitter,
} from 'react-icons/fa';

const AboutHostel = () => {
  return (
    <div className="min-w-screen min-h-screen bg-gradient-to-br from-blue-50 to-indigo-100 text-gray-800  animate-fade-in flex flex-col justify-between">
      <div className="max-w-6xl mx-auto">
        {/* HEADER */}
        <div className="text-center mb-12 animate-slide-in-up">
          <h1 className="text-5xl font-bold text-indigo-800 mb-4">About Our Hostel</h1>
          <p className="text-lg max-w-2xl mx-auto">
            Discover a modern living experience built for students at <span className="font-semibold text-indigo-700">Brookstone University</span>.
            We combine comfort, convenience, and community for a perfect hostel life.
          </p>
        </div>

        {/* AMENITIES SECTION */}
        <div className="grid md:grid-cols-4 gap-6 text-center mb-16">
          <div className="bg-white rounded-xl p-6 shadow-md hover:scale-105 transition">
            <FaBed className="text-indigo-600 text-3xl mx-auto mb-2" />
            <h3 className="font-semibold text-lg">Spacious Rooms</h3>
            <p className="text-sm">Clean, ventilated, and well-furnished rooms.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md hover:scale-105 transition">
            <FaUtensils className="text-indigo-600 text-3xl mx-auto mb-2" />
            <h3 className="font-semibold text-lg">Healthy Mess</h3>
            <p className="text-sm">Nutritious food with hygienic kitchen facilities.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md hover:scale-105 transition">
            <FaWifi className="text-indigo-600 text-3xl mx-auto mb-2" />
            <h3 className="font-semibold text-lg">24/7 Wi-Fi</h3>
            <p className="text-sm">Unlimited internet access in all hostel areas.</p>
          </div>
          <div className="bg-white rounded-xl p-6 shadow-md hover:scale-105 transition">
            <FaUserShield className="text-indigo-600 text-3xl mx-auto mb-2" />
            <h3 className="font-semibold text-lg">Security</h3>
            <p className="text-sm">Round-the-clock security and surveillance system.</p>
          </div>
        </div>

        {/* IMAGE GALLERY */}
        <div className="mb-16 animate-slide-in-up">
          <h2 className="text-3xl font-semibold mb-6 text-center text-indigo-800">Glimpses of Our Hostel</h2>
          <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
            <img src="/about1.jpg" alt="Hostel 1" className="rounded-xl shadow-md hover:scale-105 transition" />
            <img src="/about2.jpg" alt="Hostel 2" className="rounded-xl shadow-md hover:scale-105 transition" />
            <img src="/about3.jpg" alt="Hostel 3" className="rounded-xl shadow-md hover:scale-105 transition" />
          </div>
        </div>

        {/* TESTIMONIAL */}
        <div className="bg-white p-8 rounded-xl shadow-lg mb-16 max-w-4xl mx-auto text-center animate-fade-in">
          <p className="text-xl italic text-gray-700 mb-4">
            “Staying at the Brookstone Hostel was the best part of my college journey! It truly felt like home.”
          </p>
          <h4 className="text-indigo-800 font-semibold">— Manotosh Maity, CSE Student</h4>
        </div>

        {/* CONTACT SECTION */}
        <div className="bg-indigo-700 text-white p-10 rounded-xl text-center shadow-lg animate-fade-in">
          <h2 className="text-2xl font-bold mb-2">Need More Info?</h2>
          <p className="mb-4">Reach out to our hostel office at:</p>
          <p><strong>Email:</strong> hostel@brookstoneuniversity.ac.in</p>
          <p><strong>Phone:</strong> +91 99073 00447</p>
        </div>
      </div>

      {/* FOOTER */}
      <footer className="w-full mt-16 bg-indigo-900 text-white py-6 text-center animate-fade-in-up">
        <div className="flex justify-center gap-6 mb-3 text-xl">
          <a href="#" className="hover:text-blue-300 transition"><FaFacebookF /></a>
          <a href="#" className="hover:text-pink-400 transition"><FaInstagram /></a>
          <a href="#" className="hover:text-blue-400 transition"><FaTwitter /></a>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} Brookstone University Hostel. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default AboutHostel;
