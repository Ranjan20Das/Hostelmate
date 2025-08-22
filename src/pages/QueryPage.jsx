import React from 'react';
import ChatBox from '../components/ChatBox';

const QueryPage = () => {
  return (
    <div className="min-h-screen py-10 px-4 bg-gradient-to-br from-blue-200 to-purple-200 flex justify-center">
      <div className="w-full max-w-lg">
        <ChatBox />
      </div>
    </div>
  );
};

export default QueryPage;
