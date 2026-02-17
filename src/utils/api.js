import axios from 'axios';

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:3001';

export const chatAPI = {
  sendMessage: async (messages) => {
    try {
      const response = await axios.post(`${API_URL}/api/chat`, { messages });
      return response.data;
    } catch (error) {
      console.error('Chat API error:', error);
      throw error;
    }
  },
};

