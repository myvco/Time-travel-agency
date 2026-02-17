import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BookingModal = ({ isOpen, destination, onClose }) => {
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    departureDate: '',
    returnDate: '',
    travelers: '1',
    destination: destination?.title || '',
  });

  const [errors, setErrors] = useState({});
  const [submitted, setSubmitted] = useState(false);
  const [touched, setTouched] = useState({});

  const validateForm = () => {
    const newErrors = {};

    if (!formData.fullName.trim()) {
      newErrors.fullName = 'Full name is required';
    } else if (formData.fullName.length < 3) {
      newErrors.fullName = 'Full name must be at least 3 characters';
    }

    if (!formData.email.trim()) {
      newErrors.email = 'Email is required';
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email';
    }

    if (!formData.departureDate) {
      newErrors.departureDate = 'Departure date is required';
    } else {
      const selectedDate = new Date(formData.departureDate);
      const today = new Date();
      today.setHours(0, 0, 0, 0);
      if (selectedDate < today) {
        newErrors.departureDate = 'Departure date must be in the future';
      }
    }

    if (!formData.returnDate) {
      newErrors.returnDate = 'Return date is required';
    } else {
      const departureDate = new Date(formData.departureDate);
      const returnDate = new Date(formData.returnDate);
      if (returnDate <= departureDate) {
        newErrors.returnDate = 'Return date must be after departure date';
      }
    }

    if (!formData.travelers || parseInt(formData.travelers) < 1) {
      newErrors.travelers = 'At least 1 traveler is required';
    } else if (parseInt(formData.travelers) > 10) {
      newErrors.travelers = 'Maximum 10 travelers per booking';
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value,
    }));
    // Revalidate field when user changes it
    if (touched[name]) {
      validateForm();
    }
  };

  const handleBlur = (e) => {
    const { name } = e.target;
    setTouched(prev => ({
      ...prev,
      [name]: true,
    }));
    validateForm();
  };

  const calculateTotalPrice = () => {
    if (!destination) return 0;
    const travelers = parseInt(formData.travelers) || 1;
    return (destination.price * travelers).toLocaleString();
  };

  const handleSubmit = (e) => {
    e.preventDefault();

    if (validateForm()) {
      setSubmitted(true);
      setTimeout(() => {
        setSubmitted(false);
        onClose();
        setFormData({
          fullName: '',
          email: '',
          departureDate: '',
          returnDate: '',
          travelers: '1',
          destination: destination?.title || '',
        });
        setErrors({});
        setTouched({});
      }, 2000);
    }
  };

  const backdropVariants = {
    hidden: { opacity: 0 },
    visible: { opacity: 1 },
    exit: { opacity: 0 },
  };

  const modalVariants = {
    hidden: { opacity: 0, scale: 0.9, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', damping: 25, stiffness: 300 },
    },
    exit: {
      opacity: 0,
      scale: 0.9,
      y: 20,
      transition: { duration: 0.2 },
    },
  };

  const successVariants = {
    hidden: { opacity: 0, scale: 0.8 },
    visible: {
      opacity: 1,
      scale: 1,
      transition: { duration: 0.3 },
    },
    exit: {
      opacity: 0,
      scale: 0.8,
      transition: { duration: 0.3 },
    },
  };

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          variants={backdropVariants}
          initial="hidden"
          animate="visible"
          exit="exit"
          className="fixed inset-0 bg-black bg-opacity-70 z-50 flex items-center justify-center px-4"
          onClick={onClose}
        >
          <motion.div
            variants={modalVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="rounded-2xl p-8 max-w-md w-full glass-effect backdrop-blur-xl overflow-y-auto max-h-[90vh]"
            style={{
              backgroundColor: '#2a2a2a',
              border: '1px solid rgba(212, 175, 55, 0.2)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
            }}
            onClick={e => e.stopPropagation()}
          >
            <AnimatePresence mode="wait">
              {!submitted ? (
                <motion.div
                  key="form"
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  exit={{ opacity: 0 }}
                >
                  <div className="flex justify-between items-center mb-6">
                    <h2 className="font-playfair text-3xl font-bold" style={{ color: '#ffffff' }}>
                      Book Journey
                    </h2>
                    <button
                      onClick={onClose}
                      className="transition-colors text-2xl"
                      style={{ color: '#707070' }}
                      onMouseEnter={(e) => e.target.style.color = '#e8c547'}
                      onMouseLeave={(e) => e.target.style.color = '#707070'}
                    >
                      ×
                    </button>
                  </div>

                  <p className="mb-6 font-semibold" style={{ color: '#e8c547' }}>
                    {destination?.title}
                  </p>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    {/* Full Name */}
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: '#b0b0b0' }}>
                        Full Name *
                      </label>
                      <input
                        type="text"
                        name="fullName"
                        value={formData.fullName}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors"
                        placeholder="Enter your name"
                        style={{
                          backgroundColor: '#1a1a1a',
                          border: errors.fullName && touched.fullName ? '2px solid #ff6b6b' : '1px solid rgba(212, 175, 55, 0.3)',
                        }}
                        onFocus={(e) => {
                          if (!errors.fullName) e.target.style.borderColor = '#d4af37';
                        }}
                      />
                      {errors.fullName && touched.fullName && (
                        <p style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '4px' }}>
                          ⚠️ {errors.fullName}
                        </p>
                      )}
                    </div>

                    {/* Email */}
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: '#b0b0b0' }}>
                        Email *
                      </label>
                      <input
                        type="email"
                        name="email"
                        value={formData.email}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full px-4 py-3 rounded-lg text-white placeholder-gray-500 focus:outline-none transition-colors"
                        placeholder="your.email@example.com"
                        style={{
                          backgroundColor: '#1a1a1a',
                          border: errors.email && touched.email ? '2px solid #ff6b6b' : '1px solid rgba(212, 175, 55, 0.3)',
                        }}
                        onFocus={(e) => {
                          if (!errors.email) e.target.style.borderColor = '#d4af37';
                        }}
                      />
                      {errors.email && touched.email && (
                        <p style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '4px' }}>
                          ⚠️ {errors.email}
                        </p>
                      )}
                    </div>

                    {/* Departure Date */}
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: '#b0b0b0' }}>
                        Departure Date *
                      </label>
                      <input
                        type="date"
                        name="departureDate"
                        value={formData.departureDate}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full px-4 py-3 rounded-lg text-white focus:outline-none transition-colors"
                        style={{
                          backgroundColor: '#1a1a1a',
                          border: errors.departureDate && touched.departureDate ? '2px solid #ff6b6b' : '1px solid rgba(212, 175, 55, 0.3)',
                        }}
                        onFocus={(e) => {
                          if (!errors.departureDate) e.target.style.borderColor = '#d4af37';
                        }}
                      />
                      {errors.departureDate && touched.departureDate && (
                        <p style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '4px' }}>
                          ⚠️ {errors.departureDate}
                        </p>
                      )}
                    </div>

                    {/* Return Date */}
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: '#b0b0b0' }}>
                        Return Date *
                      </label>
                      <input
                        type="date"
                        name="returnDate"
                        value={formData.returnDate}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        className="w-full px-4 py-3 rounded-lg text-white focus:outline-none transition-colors"
                        style={{
                          backgroundColor: '#1a1a1a',
                          border: errors.returnDate && touched.returnDate ? '2px solid #ff6b6b' : '1px solid rgba(212, 175, 55, 0.3)',
                        }}
                        onFocus={(e) => {
                          if (!errors.returnDate) e.target.style.borderColor = '#d4af37';
                        }}
                      />
                      {errors.returnDate && touched.returnDate && (
                        <p style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '4px' }}>
                          ⚠️ {errors.returnDate}
                        </p>
                      )}
                    </div>

                    {/* Number of Travelers */}
                    <div>
                      <label className="block text-sm font-semibold mb-2" style={{ color: '#b0b0b0' }}>
                        Number of Travelers (1-10) *
                      </label>
                      <input
                        type="number"
                        name="travelers"
                        value={formData.travelers}
                        onChange={handleChange}
                        onBlur={handleBlur}
                        min="1"
                        max="10"
                        className="w-full px-4 py-3 rounded-lg text-white focus:outline-none transition-colors"
                        style={{
                          backgroundColor: '#1a1a1a',
                          border: errors.travelers && touched.travelers ? '2px solid #ff6b6b' : '1px solid rgba(212, 175, 55, 0.3)',
                        }}
                        onFocus={(e) => {
                          if (!errors.travelers) e.target.style.borderColor = '#d4af37';
                        }}
                      />
                      {errors.travelers && touched.travelers && (
                        <p style={{ color: '#ff6b6b', fontSize: '12px', marginTop: '4px' }}>
                          ⚠️ {errors.travelers}
                        </p>
                      )}
                    </div>

                    {/* Price Display */}
                    {formData.departureDate && formData.returnDate && formData.travelers && (
                      <motion.div
                        initial={{ opacity: 0, y: -10 }}
                        animate={{ opacity: 1, y: 0 }}
                        className="p-4 rounded-lg"
                        style={{
                          backgroundColor: 'rgba(232, 197, 71, 0.1)',
                          border: '1px solid rgba(232, 197, 71, 0.3)',
                        }}
                      >
                        <div className="flex justify-between items-center">
                          <span style={{ color: '#b0b0b0' }}>Total Price:</span>
                          <span style={{ color: '#e8c547', fontSize: '18px', fontWeight: 'bold' }}>
                            €{calculateTotalPrice()}
                          </span>
                        </div>
                      </motion.div>
                    )}

                    <div className="pt-4">
                      <motion.button
                        whileHover={{ scale: 1.02 }}
                        whileTap={{ scale: 0.98 }}
                        type="submit"
                        className="w-full py-3 font-bold rounded-lg transition-all duration-300"
                        style={{
                          backgroundColor: '#e8c547',
                          color: '#1a1a1a',
                        }}
                        onMouseEnter={(e) => e.target.style.backgroundColor = '#d4af37'}
                        onMouseLeave={(e) => e.target.style.backgroundColor = '#e8c547'}
                      >
                        Confirm Booking
                      </motion.button>
                    </div>
                  </form>
                </motion.div>
              ) : (
                <motion.div
                  key="success"
                  variants={successVariants}
                  initial="hidden"
                  animate="visible"
                  exit="exit"
                  className="text-center py-12"
                >
                  <motion.div
                    animate={{ scale: [0, 1.2, 1] }}
                    transition={{ duration: 0.6 }}
                    className="w-20 h-20 mx-auto mb-6 rounded-full flex items-center justify-center"
                    style={{ backgroundColor: '#e8c547' }}
                  >
                    <span className="text-3xl" style={{ color: '#1a1a1a' }}>✓</span>
                  </motion.div>
                  <h3 className="font-playfair text-2xl font-bold mb-2" style={{ color: '#ffffff' }}>
                    Booking Confirmed!
                  </h3>
                  <p className="mb-4" style={{ color: '#c0c0c0' }}>
                    Your journey through time is confirmed.
                  </p>
                  <p className="font-semibold" style={{ color: '#e8c547' }}>
                    Confirmation email sent to {formData.email}
                  </p>
                </motion.div>
              )}
            </AnimatePresence>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default BookingModal;

