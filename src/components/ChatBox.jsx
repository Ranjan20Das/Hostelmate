import React, { useState } from 'react';

const ChatBox = () => {
  const [messages, setMessages] = useState([
    { from: 'admin', text: 'Hi! How can I help you?' },
  ]);
  const [input, setInput] = useState('');

  const handleSend = () => {
    if (!input.trim()) return;
    setMessages([...messages, { from: 'student', text: input }]);
    setInput('');
    // Simulate admin response (in real-world, you'd use WebSocket or Firebase)
    setTimeout(() => {
      setMessages(prev => [...prev, { from: 'admin', text: 'We will get back to you shortly.' }]);
    }, 1000);
  };

  return (
    <div className="bg-white rounded-xl shadow-xl max-w-md mx-auto mt-10 p-4">
      <h2 className="text-xl font-semibold mb-2 text-gray-800">Chat with Admin</h2>
      <div className="h-64 overflow-y-auto border rounded-md p-2 mb-3 bg-gray-50">
        {messages.map((msg, idx) => (
          <div
            key={idx}
            className={`mb-2 p-2 rounded-lg max-w-xs ${
              msg.from === 'admin' ? 'bg-blue-100 text-left' : 'bg-green-100 text-right ml-auto'
            }`}
          >
            <span className="block text-sm">{msg.text}</span>
          </div>
        ))}
      </div>
      <div className="flex space-x-2">
        <input
          type="text"
          className="flex-1 border px-3 py-2 rounded-md"
          placeholder="Type your message..."
          value={input}
          onChange={(e) => setInput(e.target.value)}
          onKeyDown={(e) => e.key === 'Enter' && handleSend()}
        />
        <button
          className="bg-blue-600 text-white px-4 py-2 rounded-md hover:bg-blue-700"
          onClick={handleSend}
        >
          Send
        </button>
      </div>
    </div>
  );
};

export default ChatBox;
