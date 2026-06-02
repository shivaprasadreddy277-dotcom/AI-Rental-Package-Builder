const express = require('express');
const cors = require('cors');
const path = require('path');
const { buildResponse } = require('./recommendations');
const { generateChatResponse } = require('./ai');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/recommend', (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object') {
      return res.status(400).json({ success: false, error: 'Request body must be a JSON object.' });
    }
    const { shootType, budget, duration, goal } = req.body;
    if (!shootType) {
      return res.status(400).json({ success: false, error: 'Missing required field: shootType.' });
    }
    if (budget !== undefined && (isNaN(Number(budget)) || Number(budget) < 0)) {
      return res.status(400).json({ success: false, error: 'Budget must be a non-negative number.' });
    }
    if (duration !== undefined && (isNaN(Number(duration)) || Number(duration) < 1)) {
      return res.status(400).json({ success: false, error: 'Duration must be a positive number.' });
    }
    const result = buildResponse({ shootType, budget, duration, goal });
    res.json({ success: true, data: result });
  } catch (error) {
    console.error('POST /api/recommend error:', error);
    res.status(500).json({ success: false, error: `Recommendation engine failed: ${error.message}` });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    if (!req.body || typeof req.body !== 'object') {
      return res.status(400).json({ success: false, error: 'Request body must be a JSON object.' });
    }
    const { shootType, budget, duration, goal } = req.body;
    if (!shootType) {
      return res.status(400).json({ success: false, error: 'Missing required field: shootType.' });
    }
    if (budget !== undefined && (isNaN(Number(budget)) || Number(budget) < 0)) {
      return res.status(400).json({ success: false, error: 'Budget must be a non-negative number.' });
    }
    if (duration !== undefined && (isNaN(Number(duration)) || Number(duration) < 1)) {
      return res.status(400).json({ success: false, error: 'Duration must be a positive number.' });
    }
    const result = buildResponse({ shootType, budget, duration, goal });
    const message = await generateChatResponse({
      shootType: result.shootType,
      budget: result.budget,
      duration: result.duration,
      goal: goal || 'Create a strong rental package',
      recommendation: result.recommendation.summary
    });
    res.json({ success: true, data: { ...result, chat: message } });
  } catch (error) {
    console.error('POST /api/chat error:', error);
    res.status(500).json({ success: false, error: `Chat response generation failed: ${error.message}` });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`AI Rental Package Builder running at http://localhost:${port}`);
});
