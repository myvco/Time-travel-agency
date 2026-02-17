# 🔐 Environment Variables Guide

This guide explains all environment variables used in the Time Travel Agency application.

## Frontend Variables

### `VITE_API_URL`
- **Description**: Base URL for the backend API
- **Default**: `http://localhost:3001`
- **Usage**: Used for API calls from the React frontend
- **Example**:
  ```
  VITE_API_URL=http://localhost:3001
  ```

## Backend Variables

### `OPENAI_API_KEY`
- **Description**: API key for OpenAI's GPT models
- **Required**: Yes (for chatbot functionality)
- **How to get it**:
  1. Go to https://platform.openai.com
  2. Sign up or log in
  3. Navigate to API keys section
  4. Create a new secret key
  5. Copy the key (you won't be able to see it again!)
- **Example**:
  ```
  OPENAI_API_KEY=sk-proj-xxxxxxxxxxxxxxxxxxxx
  ```

### `PORT`
- **Description**: Port on which the backend server runs
- **Default**: `3001`
- **Usage**: Express.js server will listen on this port
- **Example**:
  ```
  PORT=3001
  ```

## Setup Instructions

1. **Copy the example file**:
   ```bash
   cp .env.example .env
   ```

2. **Open `.env` in your editor**:
   ```bash
   nano .env
   # or
   code .env
   ```

3. **Fill in your actual values**:
   ```
   VITE_API_URL=http://localhost:3001
   OPENAI_API_KEY=sk-proj-your-actual-key-here
   PORT=3001
   ```

4. **Save and close**

## Security Notes

⚠️ **IMPORTANT**: Never commit your `.env` file to version control!

- The `.env` file is already in `.gitignore`
- Never share your OpenAI API key publicly
- If you accidentally expose your key:
  1. Go to https://platform.openai.com/account/api-keys
  2. Delete the compromised key immediately
  3. Create a new key

## Development vs Production

### Development
```
VITE_API_URL=http://localhost:3001
OPENAI_API_KEY=sk-proj-your-dev-key
PORT=3001
```

### Production
```
VITE_API_URL=https://api.yourdomain.com
OPENAI_API_KEY=sk-proj-your-prod-key
PORT=3001  # or whatever your hosting provides
```

## Troubleshooting

**Chatbot not working?**
- Check that `OPENAI_API_KEY` is set correctly in `.env`
- Verify the key has available credits
- Check that the backend is running on the correct port

**API calls failing?**
- Ensure `VITE_API_URL` matches the backend URL
- Check if the backend server is running
- Look at browser console for error messages

**Port already in use?**
- Change the `PORT` variable to a different number
- Or kill the process using the port

## Additional Resources

- [OpenAI API Documentation](https://platform.openai.com/docs)
- [Environment Variables in Vite](https://vitejs.dev/guide/env-and-mode.html)
- [Express.js Environment Variables](https://expressjs.com/en/advanced/best-practice-performance.html#set-node_env-to-production)

