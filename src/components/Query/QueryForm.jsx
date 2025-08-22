import React, { useState } from 'react';
import { useQueries } from '../../context/QueryContext';

const QueryForm = () => {
  const { addQuery } = useQueries();
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) {
      addQuery(text.trim());
      setText('');
    }
  };

  return (
    <div className="bg-white rounded-xl shadow-md p-6 max-w-xl w-full mx-auto">
      <h2 className="text-xl font-semibold text-gray-800 mb-4">Submit Your Query</h2>
      <form onSubmit={handleSubmit}>
        <textarea
          value={text}
          onChange={(e) => setText(e.target.value)}
          className="w-full border border-gray-300 rounded-md p-3 text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none"
          placeholder="Type your query here..."
          rows={4}
          required
        />
        <button
          type="submit"
          className="mt-4 bg-blue-600 text-white px-6 py-2 rounded hover:bg-blue-700 transition"
        >
          Submit Query
        </button>
      </form>
    </div>
  );
};

export default QueryForm;
