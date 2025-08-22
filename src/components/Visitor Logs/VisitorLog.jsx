import React from 'react';

const VisitorLog = () => {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Visitor Entry</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Visitor Name" className="w-full p-2 border rounded" />
        <input type="text" placeholder="Student ID" className="w-full p-2 border rounded" />
        <input type="text" placeholder="Visitor ID No." className="w-full p-2 border rounded" />
        <button type="submit" className="bg-green-600 text-white px-4 py-2 rounded">Log Visitor</button>
      </form>
    </div>
  );
};

export default VisitorLog;
