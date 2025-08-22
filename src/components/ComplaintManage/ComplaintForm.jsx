import React from 'react';

const ComplaintForm = () => {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Complaint Form</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Student ID" className="w-full p-2 border rounded" />
        <select className="w-full p-2 border rounded">
          <option value="">Select Complaint Type</option>
          <option value="electricity">Electricity</option>
          <option value="plumbing">Plumbing</option>
        </select>
        <textarea placeholder="Describe your issue..." className="w-full p-2 border rounded" />
        <button type="submit" className="bg-red-500 text-white px-4 py-2 rounded">Submit</button>
      </form>
    </div>
  );
};

export default ComplaintForm;
