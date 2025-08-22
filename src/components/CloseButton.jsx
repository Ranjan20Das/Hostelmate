import React from 'react';
import { useNavigate } from 'react-router-dom';

const CloseButton = () => {
  const navigate = useNavigate();

  const handleClose = () => {
    navigate('/');
  };

  return (
    <button
      onClick={handleClose}
      className="fixed top-4 right-4 text-white bg-red-600 hover:bg-red-700 rounded-full w-8 h-8 flex items-center justify-center text-xl font-bold shadow-lg z-50"
      title="Back to Home"
    >
      &times;
    </button>
  );
};

export default CloseButton;
