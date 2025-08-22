import React from 'react';

const MaintenanceForm = () => {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Maintenance Request</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Student ID" className="w-full p-2 border rounded" />
        <select className="w-full p-2 border rounded">
          <option value="">Select Issue</option>
          <option value="furniture">Furniture</option>
          <option value="wifi">WiFi</option>
        </select>
        <textarea placeholder="Describe the issue" className="w-full p-2 border rounded" />
        <button type="submit" className="bg-yellow-500 text-white px-4 py-2 rounded">Request</button>
      </form>
    </div>
  );
};

export default MaintenanceForm;
