# AI Life Helper Backend

This Node.js project serves as the backend for the AI Life Helper chat tool. It connects securely to OpenAI, stores user conversations in MongoDB, and provides API routes for chat interaction.

## Setup Instructions

### 1. Install Dependencies
```
npm install
```

### 2. Create `.env` File
Duplicate `.env.example` and rename it `.env`. Then, paste your OpenAI API key:

```
OPENAI_API_KEY=your-real-key-here
```

### 3. Run the Server
```
node server.js
```

### 4. Connect to Frontend
Your frontend should make POST requests to:

```
POST /api/chat
Payload: { "userId": "user123", "message": "Hello" }
```

You can also add a GET route to retrieve past chats.

### 5. Deploy
Use services like Render, Railway, or Vercel to host this backend securely.
