const express = require('express');
const { Configuration, OpenAIApi } = require('openai');
const ChatHistory = require('../models/ChatHistory');

const router = express.Router();

const configuration = new Configuration({
  apiKey: process.env.OPENAI_API_KEY,
});
const openai = new OpenAIApi(configuration);

const SYSTEM_PROMPT = "You are a supportive, friendly AI assistant who helps people with everyday life challenges — such as budgeting, motivation, stress, and relationships. Keep your answers helpful, practical, and encouraging.";

router.post('/', async (req, res) => {
  const { userId, message } = req.body;

  if (!userId || !message) {
    return res.status(400).json({ error: 'Missing userId or message' });
  }

  try {
    const completion = await openai.createChatCompletion({
      model: 'gpt-4',
      messages: [
        { role: 'system', content: SYSTEM_PROMPT },
        { role: 'user', content: message },
      ],
    });

    const reply = completion.data.choices[0].message.content;

    // Save to DB
    await ChatHistory.create({ userId, message, response: reply });

    res.json({ reply });
  } catch (error) {
    console.error(error);
    res.status(500).json({ error: 'Failed to fetch AI response' });
  }
});

module.exports = router;
