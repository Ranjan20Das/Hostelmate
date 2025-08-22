import React from 'react';

const CompatibilityForm = () => {
  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Compatibility Form</h2>
      <form className="space-y-4">
        <input type="text" placeholder="Student ID" className="w-full p-2 border rounded" />
        <select className="w-full p-2 border rounded" defaultValue="">
          <option disabled value="">Sleep Schedule</option>
          <option value="early">Early Bird</option>
          <option value="night">Night Owl</option>
        </select>
        <select className="w-full p-2 border rounded" defaultValue="">
          <option disabled value="">Cleanliness</option>
          <option value="neat">Neat</option>
          <option value="moderate">Moderate</option>
          <option value="messy">Messy</option>
        </select>
        <select className="w-full p-2 border rounded" defaultValue="">
          <option disabled value="">Noise Tolerance</option>
          <option value="high">High</option>
          <option value="medium">Medium</option>
          <option value="low">Low</option>
        </select>
        <select className="w-full p-2 border rounded" defaultValue="">
          <option disabled value="">Dietary preferences</option>
          <option value="veg">veg</option>
          <option value="Non-veg">Non-veg</option>
        </select>
        <select className="w-full p-2 border rounded" defaultValue="">
          <option disabled value="">Study habits</option>
          <option value="group">group</option>
          <option value="solo">solo</option>
        </select>
        <select className="w-full p-2 border rounded" defaultValue="">
          <option disabled value="">Social Behaviour</option>
          <option value="Introvert">Introvert</option>
          <option value="Extrovert">Extrovert</option>
        </select>
        <select className="w-full p-2 border rounded" defaultValue="">
          <option disabled value="">Hobby</option>
          <option value="Singing">Singing</option>
          <option value="Dancing">Dancing</option>
          <option value="Reading">Reading Books</option>
        </select>
        <select className="w-full p-2 border rounded" defaultValue="">
          <option disabled value="">Shared items</option>
          <option value="yes">yes</option>
          <option value="No">No</option>
        </select>
        <button type="submit" className="bg-purple-600 text-white px-4 py-2 rounded">Submit</button>
      </form>
    </div>
  );
};

export default CompatibilityForm;
