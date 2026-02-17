import React from 'react';
import { motion } from 'framer-motion';

const DestinationCard = ({ destination, onBook, variants }) => {
  const getGradient = (color) => {
    const gradients = {
      'from-green-900 to-green-700': 'linear-gradient(to top, rgba(34, 97, 35, 0.8), rgba(22, 163, 74, 0.8))',
      'from-amber-900 to-amber-700': 'linear-gradient(to top, rgba(120, 53, 15, 0.8), rgba(217, 119, 6, 0.8))',
      'from-purple-900 to-purple-700': 'linear-gradient(to top, rgba(88, 28, 135, 0.8), rgba(126, 34, 206, 0.8))',
    };
    return gradients[color] || 'linear-gradient(to top, rgba(0, 0, 0, 0.6), rgba(0, 0, 0, 0.6))';
  };

  return (
    <motion.div
      variants={variants}
      whileHover={{ y: -10 }}
      className="relative group cursor-pointer overflow-hidden rounded-2xl"
    >
      {/* Image Container */}
      <div className="relative h-72 overflow-hidden rounded-2xl">
        <img
          src={destination.image}
          alt={destination.title}
          className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500"
        />
        <div
          className="absolute inset-0 opacity-60 group-hover:opacity-40 transition-opacity duration-500"
          style={{ background: getGradient(destination.color) }}
        ></div>
      </div>

      {/* Content */}
      <div className="glass-effect rounded-2xl p-8 -mt-16 relative z-10 backdrop-blur-md">
        <div className="mb-4">
          <span
            className="inline-block px-4 py-2 rounded-full text-sm font-semibold mb-3"
            style={{
              backgroundColor: 'rgba(232, 197, 71, 0.2)',
              color: '#e8c547',
            }}
          >
            {destination.era}
          </span>
          <h3 className="font-playfair text-3xl font-bold mb-2" style={{ color: '#ffffff' }}>
            {destination.title}
          </h3>
        </div>

        <p className="mb-6 text-sm leading-relaxed" style={{ color: '#c0c0c0' }}>
          {destination.description}
        </p>

        <div className="flex items-center justify-between">
          <div>
            <p className="text-sm" style={{ color: '#808080' }}>Starting from</p>
            <p className="font-playfair text-3xl font-bold" style={{ color: '#e8c547' }}>
              €{destination.price.toLocaleString()}
            </p>
          </div>
          <motion.button
            whileHover={{ scale: 1.05 }}
            whileTap={{ scale: 0.95 }}
            onClick={onBook}
            className="px-6 py-3 font-bold rounded-lg transition-all duration-300"
            style={{
              backgroundColor: '#e8c547',
              color: '#1a1a1a',
            }}
            onMouseEnter={(e) => e.target.style.backgroundColor = '#d4af37'}
            onMouseLeave={(e) => e.target.style.backgroundColor = '#e8c547'}
          >
            Book Now
          </motion.button>
        </div>
      </div>
    </motion.div>
  );
};

export default DestinationCard;
