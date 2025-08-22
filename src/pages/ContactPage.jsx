import React from 'react';
import {
  FaFacebookF,
  FaInstagram,
  FaTwitter,
  FaEnvelope,
  FaPhoneAlt,
  FaMapMarkerAlt,
} from 'react-icons/fa';

const ContactPage = () => {
  return (
    <div className="min-h-screen w-full bg-gradient-to-br from-indigo-100 to-blue-200 text-gray-800 overflow-x-hidden">
      {/* Heading */}
      <div className="text-center pt-12">
        <h1 className="text-4xl font-bold text-indigo-800 animate-fade-in-down">
          Contact Our Hostel Team
        </h1>
        <p className="text-lg text-gray-600 mt-2 animate-fade-in-up">
          We’re here to assist with any hostel inquiries.
        </p>
      </div>

      {/* Image 1 */}
      <div className="w-full h-82 mt-8 overflow-hidden">
        <img
          src="/hostel-contact1.jpg"
          alt="Hostel Front View"
          className="w-full h-full object-cover animate-slide-in-left rounded shadow-lg"
        />
      </div>

      {/* Contact Info + Form */}
      <div className="w-full max-w-4xl mx-auto mt-10 px-6 space-y-10">
        {/* Info */}
        <div className="space-y-4 text-center animate-fade-in">
          <div className="flex justify-center items-center gap-3">
            <FaMapMarkerAlt className="text-indigo-600 text-xl" />
            <span>Brookstone University Hostel Campus, Kolkata</span>
          </div>
          <div className="flex justify-center items-center gap-3">
            <FaPhoneAlt className="text-indigo-600 text-xl" />
            <span>+91 99073 00447</span>
          </div>
          <div className="flex justify-center items-center gap-3">
            <FaEnvelope className="text-indigo-600 text-xl" />
            <span>hostel@brookstoneuniversity.ac.in</span>
          </div>
        </div>

        {/* Form */}
        <form className="bg-white p-8 rounded-xl shadow-xl space-y-6 animate-slide-in-up">
          <input
            type="text"
            placeholder="Your Name"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <input
            type="email"
            placeholder="Your Email"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500"
          />
          <textarea
            rows="4"
            placeholder="Your Message"
            className="w-full border border-gray-300 px-4 py-2 rounded-lg focus:ring-2 focus:ring-indigo-500"
          ></textarea>
          <button
            type="submit"
            className="bg-indigo-600 text-white px-6 py-2 rounded-lg hover:bg-indigo-700 transition"
          >
            Send Message
          </button>
        </form>
      </div>

      {/* Image 2 */}
      {/* <div className="w-full h-64 mt-12 overflow-hidden">
        <img
          src="/hostel-contact2.jpg"
          alt="Hostel View"
          className="w-full h-full object-cover animate-slide-in-right rounded shadow-lg"
        />
      </div> */}

      {/* Footer */}
      <footer className="w-full bg-indigo-800 text-white py-6 mt-12 text-center animate-fade-in-up">
        <div className="flex justify-center space-x-6 mb-3 text-xl">
          <a href="#" className="hover:text-blue-300"><FaFacebookF /></a>
          <a href="#" className="hover:text-pink-300"><FaInstagram /></a>
          <a href="#" className="hover:text-blue-400"><FaTwitter /></a>
        </div>
        <p className="text-sm">© {new Date().getFullYear()} Brookstone University Hostel. All rights reserved.</p>
      </footer>
    </div>
  );
};

export default ContactPage;
