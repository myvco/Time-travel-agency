import React, { useState, useRef, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { chatAPI } from '../utils/api';

const ChatWidget = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [messages, setMessages] = useState([
    {
      id: 1,
      text: 'Welcome to Time Travel Agency! ✨ I can help you with destination information, pricing, and booking. What would you like to know?',
      sender: 'bot',
      timestamp: new Date(),
    },
  ]);
  const [inputValue, setInputValue] = useState('');
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(true);
  const messagesEndRef = useRef(null);

  const suggestedQuestions = [
    "Tell me about the destinations",
    "Which destination for first-timers?",
    "What's included in the package?",
    "How much does Cretaceous cost?",
  ];

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(() => {
    scrollToBottom();
  }, [messages]);

  const handleSuggestedQuestion = (question) => {
    setInputValue(question);
    // Automatically send the suggested question
    handleSendMessage({ preventDefault: () => {}, target: { value: question } }, question);
  };

  const handleSendMessage = async (e, messageText = null) => {
    e.preventDefault?.();
    const textToSend = messageText || inputValue;
    if (!textToSend.trim()) return;

    // Hide suggestions when user sends a message
    setShowSuggestions(false);

    // Add user message
    const userMessage = {
      id: messages.length + 1,
      text: textToSend,
      sender: 'user',
      timestamp: new Date(),
    };
    setMessages(prev => [...prev, userMessage]);
    setInputValue('');
    setIsLoading(true);

    try {
      // Send to API
      const response = await chatAPI.sendMessage([
        ...messages.map(m => ({
          role: m.sender === 'bot' ? 'assistant' : 'user',
          content: m.text,
        })),
        {
          role: 'user',
          content: textToSend,
        },
      ]);

      // Add bot response
      const botMessage = {
        id: messages.length + 2,
        text: response.message || 'I apologize, but I could not process your request. Please try again.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, botMessage]);
    } catch (error) {
      console.error('Error sending message:', error);
      const errorMessage = {
        id: messages.length + 2,
        text: 'Sorry, I encountered an error. Please try again later or contact our support team.',
        sender: 'bot',
        timestamp: new Date(),
      };
      setMessages(prev => [...prev, errorMessage]);
    } finally {
      setIsLoading(false);
    }
  };

  const containerVariants = {
    hidden: { opacity: 0, scale: 0, y: 20 },
    visible: {
      opacity: 1,
      scale: 1,
      y: 0,
      transition: { type: 'spring', damping: 25, stiffness: 300 },
    },
    exit: {
      opacity: 0,
      scale: 0,
      y: 20,
      transition: { duration: 0.2 },
    },
  };

  return (
    <div className="fixed bottom-6 right-6 z-40 font-inter">
      <AnimatePresence mode="wait">
        {isOpen ? (
          <motion.div
            key="chat"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            className="glass-effect rounded-2xl overflow-hidden w-96 h-96 md:h-[500px] flex flex-col backdrop-blur-xl"
            style={{
              border: '1px solid rgba(212, 175, 55, 0.2)',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
            }}
          >
            {/* Header */}
            <div
              className="px-6 py-4 flex items-center justify-between"
              style={{
                backgroundImage: 'linear-gradient(to right, rgba(232, 197, 71, 0.2), rgba(212, 175, 55, 0.2))',
                borderBottom: '1px solid rgba(212, 175, 55, 0.2)',
              }}
            >
              <div>
                <h3 className="font-playfair text-lg font-bold" style={{ color: '#ffffff' }}>
                  Time Travel Assistant
                </h3>
                <p className="text-xs" style={{ color: '#b0b0b0' }}>Always here to help</p>
              </div>
              <button
                onClick={() => setIsOpen(false)}
                className="transition-colors text-xl font-bold"
                style={{ color: '#707070' }}
                onMouseEnter={(e) => e.target.style.color = '#e8c547'}
                onMouseLeave={(e) => e.target.style.color = '#707070'}
              >
                ×
              </button>
            </div>

            {/* Messages */}
            <div
              className="flex-1 overflow-y-auto p-4 space-y-4"
              style={{
                backgroundImage: 'linear-gradient(to bottom, #2a2a2a, #1a1a1a)',
              }}
            >
              {messages.map((message) => (
                <motion.div
                  key={message.id}
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className={`flex ${message.sender === 'user' ? 'justify-end' : 'justify-start'}`}
                >
                  <div
                    className="max-w-xs px-4 py-2 rounded-lg"
                    style={{
                      backgroundColor: message.sender === 'user' ? '#e8c547' : '#3a3a3a',
                      color: message.sender === 'user' ? '#1a1a1a' : '#d0d0d0',
                      fontWeight: message.sender === 'user' ? '600' : '400',
                    }}
                  >
                    {message.text}
                  </div>
                </motion.div>
              ))}

              {/* Suggested Questions */}
              {showSuggestions && messages.length === 1 && (
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="flex flex-col gap-2 mt-4"
                >
                  <p style={{ fontSize: '12px', color: '#808080', marginBottom: '8px' }}>
                    Try asking:
                  </p>
                  {suggestedQuestions.map((question, index) => (
                    <motion.button
                      key={index}
                      whileHover={{ scale: 1.02 }}
                      whileTap={{ scale: 0.98 }}
                      onClick={() => handleSuggestedQuestion(question)}
                      className="text-left px-3 py-2 rounded-lg text-sm transition-all"
                      style={{
                        backgroundColor: 'rgba(232, 197, 71, 0.1)',
                        border: '1px solid rgba(232, 197, 71, 0.3)',
                        color: '#e8c547',
                      }}
                      onMouseEnter={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(232, 197, 71, 0.2)';
                      }}
                      onMouseLeave={(e) => {
                        e.currentTarget.style.backgroundColor = 'rgba(232, 197, 71, 0.1)';
                      }}
                    >
                      {question}
                    </motion.button>
                  ))}
                </motion.div>
              )}

              {isLoading && (
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  className="flex justify-start"
                >
                  <div className="px-4 py-2 rounded-lg" style={{ backgroundColor: '#3a3a3a' }}>
                    <div className="flex space-x-2">
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce"></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.2s' }}></div>
                      <div className="w-2 h-2 bg-gray-400 rounded-full animate-bounce" style={{ animationDelay: '0.4s' }}></div>
                    </div>
                  </div>
                </motion.div>
              )}
              <div ref={messagesEndRef} />
            </div>

            {/* Input */}
            <form
              onSubmit={handleSendMessage}
              className="p-4 flex gap-2"
              style={{
                backgroundColor: '#2a2a2a',
                borderTop: '1px solid rgba(212, 175, 55, 0.2)',
              }}
            >
              <input
                type="text"
                value={inputValue}
                onChange={(e) => setInputValue(e.target.value)}
                placeholder="Ask about destinations..."
                className="flex-1 px-3 py-2 rounded-lg text-white placeholder-gray-500 focus:outline-none text-sm transition-colors"
                disabled={isLoading}
                style={{
                  backgroundColor: '#1a1a1a',
                  border: '1px solid rgba(212, 175, 55, 0.3)',
                }}
                onFocus={(e) => e.target.style.borderColor = '#d4af37'}
                onBlur={(e) => e.target.style.borderColor = 'rgba(212, 175, 55, 0.3)'}
              />
              <motion.button
                whileHover={{ scale: 1.05 }}
                whileTap={{ scale: 0.95 }}
                type="submit"
                disabled={isLoading}
                className="px-4 py-2 font-bold rounded-lg transition-all duration-300 disabled:opacity-50"
                style={{
                  backgroundColor: '#e8c547',
                  color: '#1a1a1a',
                }}
                onMouseEnter={(e) => e.target.style.backgroundColor = '#d4af37'}
                onMouseLeave={(e) => e.target.style.backgroundColor = '#e8c547'}
              >
                Send
              </motion.button>
            </form>
          </motion.div>
        ) : (
          <motion.button
            key="fab"
            variants={containerVariants}
            initial="hidden"
            animate="visible"
            exit="exit"
            onClick={() => setIsOpen(true)}
            className="w-16 h-16 rounded-full text-2xl transition-all duration-300 flex items-center justify-center"
            style={{
              backgroundImage: 'linear-gradient(to bottom right, #e8c547, #d4af37)',
              color: '#1a1a1a',
              fontWeight: 'bold',
              boxShadow: '0 20px 60px rgba(0, 0, 0, 0.8)',
            }}
            whileHover={{ scale: 1.1 }}
            whileTap={{ scale: 0.95 }}
            onMouseEnter={(e) => e.target.style.boxShadow = '0 25px 70px rgba(0, 0, 0, 0.9)'}
            onMouseLeave={(e) => e.target.style.boxShadow = '0 20px 60px rgba(0, 0, 0, 0.8)'}
          >
            💬
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
};

export default ChatWidget;

