import React, { useState } from 'react';
import { useQueries } from '../context/QueryContext';

const ChatBox = () => {
  const { addQuery } = useQueries();
  const [text, setText] = useState('');

  const handleSubmit = (e) => {
    e.preventDefault();
    if (text.trim()) addQuery(text.trim());
    setText('');
  };

  return (
    <form onSubmit={handleSubmit} className="bg-white p-4 rounded shadow-md">
      <textarea
        className="w-full p-2 border rounded mb-2"
        value={text}
        onChange={(e) => setText(e.target.value)}
        placeholder="Enter your query..."
        required
      />
      <button type="submit" className="px-4 py-2 bg-blue-600 text-white rounded">
        Submit Query
      </button>
    </form>
  );
};

export default ChatBox;
