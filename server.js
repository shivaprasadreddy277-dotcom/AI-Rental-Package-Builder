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
    const { shootType, budget, duration, goal } = req.body;
    const result = buildResponse({ shootType, budget, duration, goal });
    res.json({ success: true, data: result });
  } catch (error) {
    console.error(error);
    res.status(500).json({ success: false, error: 'Recommendation engine failed.' });
  }
});

app.post('/api/chat', async (req, res) => {
  try {
    const { shootType, budget, duration, goal } = req.body;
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
    console.error(error);
    res.status(500).json({ success: false, error: 'Chat response generation failed.' });
  }
});

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`AI Rental Package Builder running at http://localhost:${port}`);
});
