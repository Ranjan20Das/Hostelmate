// src/components/Gallery.jsx
import React from 'react';

const images = [
'/assets/gallery/img1.jpg',
'/assets/gallery/img2.jpg',
'/assets/gallery/img3.jpg',
];

const Gallery = () => {
  return (
    <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 animate-fade-in-up">
      {images.map((src, index) => (
        <div
          key={index}
          className="overflow-hidden rounded-xl shadow-lg transform hover:scale-105 transition duration-500 ease-in-out"
        >
          <img
            src={src}
            alt={`Gallery ${index + 1}`}
            className="w-full h-64 object-cover"
          />
        </div>
      ))}
    </div>
  );
};

export default Gallery;
