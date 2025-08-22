import React from 'react';

const RoomAllocation = () => {
  return (
    <div className="max-w-md mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-xl font-bold mb-4">Room Allocation</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Student ID" className="w-full p-2 border rounded" />
        <input type="text" placeholder="Block Preference" className="w-full p-2 border rounded" />
        <input type="text" placeholder="Room Type (AC/Non-AC)" className="w-full p-2 border rounded" />
        <button type="submit" className="bg-blue-600 text-white px-4 py-2 rounded">Allocate</button>
      </form>
    </div>
  );
};

export default RoomAllocation;
