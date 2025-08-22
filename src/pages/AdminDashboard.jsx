// src/pages/AdminDashboard.jsx
import React from 'react';
import { Link, Outlet } from 'react-router-dom';

const AdminDashboard = () => {
  return (
    <div className="flex space-x-6">
      {/* Sidebar */}
      <aside className="w-1/4 space-y-4 bg-blue-100 p-4 rounded">
        <h2 className="text-xl font-semibold mb-2">Admin Menu</h2>
        <ul className="space-y-2">
          <li><Link to="room" className="text-blue-800 hover:underline">Room Allocation</Link></li>
          <li><Link to="complaints" className="text-blue-800 hover:underline">Complaints</Link></li>
          <li><Link to="visitors" className="text-blue-800 hover:underline">Visitor Logs</Link></li>
          <li><Link to="maintenance" className="text-blue-800 hover:underline">Maintenance</Link></li>
          {/* <li><Link to="notices" className="text-blue-800 hover:underline">Notice Board</Link></li> */}
          <li><Link to="events" className="text-blue-800 hover:underline">Events</Link></li>
        </ul>
      </aside>

      {/* Render Selected Component */}
      <section className="w-3/4 bg-white p-4 rounded shadow">
        <Outlet />
      </section>
    </div>
  );
};

export default AdminDashboard;
