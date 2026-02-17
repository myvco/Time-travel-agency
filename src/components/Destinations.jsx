import React from 'react';
import { motion } from 'framer-motion';
import DestinationCard from './DestinationCard';
import florenceImage from '../assets/florence.png';
import cretaceImage from '../assets/cretace.png';

const Destinations = ({ onBooking }) => {
  const destinations = [
    {
      id: 1,
      title: 'Cretaceous Period',
      era: '70 Million Years Ago',
      description: 'Witness the majesty of prehistoric Earth. Observe magnificent dinosaurs in their natural habitat, lush ancient forests, and experience the raw power of nature untamed.',
      price: 11900,
      image: cretaceImage,
      color: 'from-green-900 to-green-700',
    },
    {
      id: 2,
      title: 'Florence Renaissance',
      era: '1504',
      description: 'Step into the heart of the Italian Renaissance. Meet master artists, witness the unveiling of iconic artworks, and immerse yourself in one of history\'s greatest cultural awakenings.',
      price: 9900,
      image: florenceImage,
      color: 'from-amber-900 to-amber-700',
    },
    {
      id: 3,
      title: 'Paris Exposition',
      era: '1889',
      description: 'Experience Belle Époque Paris at its finest. Attend the grand opening of the Eiffel Tower, explore the Universal Exposition, and dine with the era\'s most influential minds.',
      price: 7900,
      image: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=800&q=80',
      color: 'from-purple-900 to-purple-700',
    },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: {
        staggerChildren: 0.2,
        delayChildren: 0.3,
      },
    },
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 40 },
    visible: {
      opacity: 1,
      y: 0,
      transition: { duration: 0.8, ease: 'easeOut' },
    },
  };

  return (
    <motion.section
      initial={{ opacity: 0 }}
      whileInView={{ opacity: 1 }}
      transition={{ duration: 0.6 }}
      viewport={{ once: true, margin: '-100px' }}
      className="min-h-screen py-20 px-4"
      style={{ backgroundColor: '#1a1a1a' }}
    >
      <div className="max-w-7xl mx-auto">
        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="text-center mb-16"
        >
          <motion.h2
            variants={itemVariants}
            className="font-playfair text-5xl md:text-6xl font-bold mb-6"
            style={{ color: '#ffffff' }}
          >
            Legendary Destinations
          </motion.h2>
          <motion.p
            variants={itemVariants}
            className="font-inter text-lg max-w-2xl mx-auto"
            style={{ color: '#b0b0b0' }}
          >
            Select your journey through time and experience history as never before.
          </motion.p>
        </motion.div>

        <motion.div
          variants={containerVariants}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true, margin: '-100px' }}
          className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8"
        >
          {destinations.map((destination) => (
            <DestinationCard
              key={destination.id}
              destination={destination}
              onBook={() => onBooking(destination)}
              variants={itemVariants}
            />
          ))}
        </motion.div>
      </div>
    </motion.section>
  );
};

export default Destinations;

