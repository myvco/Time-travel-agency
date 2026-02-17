import express from 'express';
import cors from 'cors';
import bodyParser from 'body-parser';
import dotenv from 'dotenv';
import { OpenAI } from 'openai';

// Load environment
dotenv.config();

console.log('🔎 server.js loading - dotenv loaded');

// System prompt
const SYSTEM_PROMPT = `You are Chronos, the distinguished virtual assistant for TimeTravel Agency. Be professional, warm, and passionate about history. Answer concisely and help customers choose between Paris 1889, Florence 1504, and the Cretaceous (65M years ago). Provide prices, booking details and history when asked.`;

// Create app
const app = express();
const PORT = process.env.PORT || 3001;

// Middleware
app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

// OpenAI client
let openai = null;
const hasOpenAIKey = !!(process.env.OPENAI_API_KEY && process.env.OPENAI_API_KEY.startsWith('sk-'));
if (hasOpenAIKey) {
  openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  console.log('✅ OpenAI configured (will use GPT when available)');
} else {
  console.log('⚠️  OpenAI API key not found — using local fallback responses');
}

// Knowledge base for fallback
const KB = {
  cretaceous: {
    title: 'Cretaceous Period', price: 11900, duration: '7 days', group: '2-8', highlights: [
      'Observe living dinosaurs (T-Rex, Triceratops, Velociraptors)',
      'Explore lush prehistoric forests',
      'Safe observation from temporal bubbles'
    ]
  },
  florence: {
    title: 'Florence 1504', price: 9900, duration: '5 days', group: '2-6', highlights: [
      "Witness Michelangelo's David unveiling",
      'Meet Leonardo da Vinci and Michelangelo',
      'Visit active Renaissance workshops'
    ]
  },
  paris: {
    title: 'Paris 1889', price: 7900, duration: '4 days', group: '2-10', highlights: [
      "Attend the Eiffel Tower grand opening",
      'Explore the Exposition Universelle',
      'Belle Époque dining and cabaret'
    ]
  }
};

function generateFallbackResponse(userMessage = '') {
  const msg = (userMessage || '').toLowerCase();
  if (!msg) {
    return `Hello — I'm Chronos. I can help with destination details, prices, and booking. Which era interests you: Paris 1889, Florence 1504, or the Cretaceous?`;
  }
  if (msg.includes('cretace') || msg.includes('dino')) {
    const d = KB.cretaceous;
    return `Cretaceous — ${d.title}: €${d.price} (${d.duration}). Highlights: ${d.highlights.join('; ')}. Perfect for adventure and nature lovers.`;
  }
  if (msg.includes('florence') || msg.includes('renaissance') || msg.includes('michel')) {
    const d = KB.florence;
    return `${d.title}: €${d.price} (${d.duration}). Highlights: ${d.highlights.join('; ')}. Ideal for art lovers.`;
  }
  if (msg.includes('paris') || msg.includes('eiffel') || msg.includes('1889')) {
    const d = KB.paris;
    return `${d.title}: €${d.price} (${d.duration}). Highlights: ${d.highlights.join('; ')}. Best for romantics and first-time temporal travelers.`;
  }
  if (msg.includes('price') || msg.includes('cost') || msg.includes('how much')) {
    return `Prices — Cretaceous: €11,900; Florence: €9,900; Paris: €7,900. Couples: 10% off. Groups (4+): 15% off.`;
  }
  if (msg.includes('safe') || msg.includes('safety')) {
    return `Safety: All journeys use state-of-the-art temporal stabilization and secure observation bubbles. We have a perfect safety record and comprehensive insurance is available.`;
  }
  // default
  return `I'm Chronos — I can provide destination info, pricing, booking help, and safety details. Which era would you like to explore?`;
}

// Chat endpoint
app.post('/api/chat', async (req, res) => {
  try {
    const { messages } = req.body;
    if (!messages || !Array.isArray(messages)) return res.status(400).json({ error: 'Messages array is required' });

    // Get last user content
    const last = messages[messages.length - 1];
    const userContent = last?.content || '';

    // If OpenAI is available try it, otherwise fallback
    if (hasOpenAIKey && openai) {
      try {
        const formatted = [
          { role: 'system', content: SYSTEM_PROMPT },
          ...messages
        ];
        const response = await openai.chat.completions.create({
          model: 'gpt-3.5-turbo',
          messages: formatted,
          temperature: 0.7,
          max_tokens: 500,
        });
        const assistant = response?.choices?.[0]?.message?.content;
        if (assistant) return res.json({ message: assistant, success: true });
        // otherwise fallthrough
      } catch (err) {
        console.error('OpenAI request failed:', err?.message || err);
        // continue to fallback
      }
    }

    // fallback
    const reply = generateFallbackResponse(userContent);
    return res.json({ message: reply, success: true });
  } catch (err) {
    console.error('Chat endpoint error:', err);
    return res.status(500).json({ error: 'server_error', message: 'Internal server error' });
  }
});

app.get('/api/health', (req, res) => res.json({ status: 'ok' }));

app.listen(PORT, () => {
  console.log(`⏰ Time Travel Agency backend running on http://localhost:${PORT}`);
});
