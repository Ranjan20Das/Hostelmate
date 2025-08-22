import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

const AdminRegister = () => {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleRegister = (e) => {
    e.preventDefault();
    const emailRegex = /^[a-zA-Z0-9._%+-]+@brookstoneuniversityadmin\.ac\.in$/;

    if (!emailRegex.test(formData.email)) {
      alert('Invalid admin email. Use a valid brookstoneuniversityadmin.ac.in address.');
      return;
    }

    localStorage.setItem('adminCredentials', JSON.stringify(formData));
    navigate('/admin-login');
  };

  return (
    <div className="min-h-screen flex items-center justify-center bg-purple-100">
      <form
        onSubmit={handleRegister}
        className="bg-white p-8 rounded-xl shadow-lg w-full max-w-md space-y-6 animate-fade-in"
      >
        <h2 className="text-2xl font-bold text-center text-purple-700">Admin Register</h2>

        <input
          type="email"
          name="email"
          placeholder="Admin Email"
          value={formData.email}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded-md"
        />

        <input
          type="password"
          name="password"
          placeholder="Password"
          value={formData.password}
          onChange={handleChange}
          required
          className="w-full px-4 py-2 border rounded-md"
        />

        <button
          type="submit"
          className="w-full bg-purple-600 text-white py-2 rounded-md hover:bg-purple-700"
        >
          Register
        </button>

        <p className="text-sm text-center text-gray-600">
          Already registered?{' '}
          <span
            className="text-purple-700 hover:underline cursor-pointer"
            onClick={() => navigate('/admin-login')}
          >
            Login here
          </span>
        </p>
      </form>
    </div>
  );
};

export default AdminRegister;
