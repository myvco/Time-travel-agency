import React, { useState, useRef } from 'react';
import Hero from './components/Hero';
import Destinations from './components/Destinations';
import BookingModal from './components/BookingModal';
import ChatWidget from './components/ChatWidget';
import CustomCursor from './components/CustomCursor';
import './styles/index.css';

function App() {
  const [showBookingModal, setShowBookingModal] = useState(false);
  const [selectedDestination, setSelectedDestination] = useState(null);
  const destinationsRef = useRef(null);

  const handleExplore = () => {
    destinationsRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  const handleBooking = (destination) => {
    setSelectedDestination(destination);
    setShowBookingModal(true);
  };

  const handleCloseBooking = () => {
    setShowBookingModal(false);
    setSelectedDestination(null);
  };

  return (
    <div className="bg-luxury-dark">
      <CustomCursor />
      <Hero onExplore={handleExplore} />
      <div ref={destinationsRef}>
        <Destinations onBooking={handleBooking} />
      </div>
      <BookingModal
        isOpen={showBookingModal}
        destination={selectedDestination}
        onClose={handleCloseBooking}
      />
      <ChatWidget />
    </div>
  );
}

export default App;