import React from 'react';
import { motion } from 'framer-motion';
import heroBackground from '../assets/time travel agency.png';

const Hero = ({ onExplore }) => {
  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.3,
        delayChildren: 0.2,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      initial="hidden"
      animate="visible"
      variants={containerVariants}
      className="min-h-screen flex flex-col items-center justify-center relative overflow-hidden px-4"
      style={{
        backgroundImage: `linear-gradient(to bottom, rgba(26, 26, 26, 0.7), rgba(26, 26, 26, 0.8)), url(${heroBackground})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center',
        backgroundAttachment: 'fixed',
      }}
    >
      {/* Background Elements */}
      <div className="absolute top-0 left-0 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(212, 175, 55, 0.05)' }}></div>
      <div className="absolute bottom-0 right-0 w-96 h-96 rounded-full blur-3xl" style={{ backgroundColor: 'rgba(212, 175, 55, 0.05)' }}></div>

      {/* Main Content */}
      <div className="relative z-10 text-center max-w-5xl mx-auto">
        <motion.p
          variants={itemVariants}
          className="font-inter text-base md:text-lg mb-12 max-w-2xl mx-auto leading-relaxed"
          style={{ color: '#b0b0b0' }}
        >
          Experience the most exclusive time travel journeys ever created. Visit pivotal moments in history with our curated luxury experiences.
        </motion.p>

        <motion.button
          variants={itemVariants}
          whileHover={{ scale: 1.05 }}
          whileTap={{ scale: 0.95 }}
          onClick={onExplore}
          className="px-10 py-4 font-bold text-lg rounded-lg transition-all duration-300"
          style={{
            backgroundColor: '#e8c547',
            color: '#1a1a1a',
            boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
          }}
          onMouseEnter={(e) => e.target.style.backgroundColor = '#d4af37'}
          onMouseLeave={(e) => e.target.style.backgroundColor = '#e8c547'}
        >
          Explore Destinations
        </motion.button>
      </div>

      {/* Scroll Indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ duration: 2, repeat: Infinity }}
        className="absolute bottom-8 left-1/2 transform -translate-x-1/2"
      >
        <div className="w-6 h-10 rounded-full flex justify-center" style={{ border: '2px solid #d4af37' }}>
          <div className="w-1 h-3 rounded-full mt-2" style={{ backgroundColor: '#d4af37' }}></div>
        </div>
      </motion.div>
    </motion.section>
  );
};

export default Hero;

