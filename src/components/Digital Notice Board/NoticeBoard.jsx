import React from 'react';

const NoticeBoard = () => {
  const notices = [
    { title: "Maintenance Schedule", body: "All blocks will be inspected next week." },
    { title: "Event", body: "TechFest 2025 registrations open now!" }
  ];

  return (
    <div className="max-w-xl mx-auto p-6 bg-white rounded shadow">
      <h2 className="text-2xl font-bold mb-4">Notice Board</h2>
      <ul className="space-y-4">
        {notices.map((notice, idx) => (
          <li key={idx} className="border-l-4 border-blue-500 p-4 bg-gray-100 rounded">
            <h3 className="font-semibold">{notice.title}</h3>
            <p>{notice.body}</p>
          </li>
        ))}
      </ul>
    </div>
  );
};

export default NoticeBoard;
