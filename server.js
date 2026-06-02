const express = require('express');
const cors = require('cors');
const path = require('path');
const { buildResponse } = require('./recommendations');
const { generateChatResponse } = require('./ai');
const { asyncRouteHandler } = require('./utils/responseHandler');

const app = express();
const port = process.env.PORT || 4000;

app.use(cors());
app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

app.post('/api/recommend', asyncRouteHandler((req) => {
  return buildResponse(req.body);
}));

app.post('/api/chat', asyncRouteHandler(async (req) => {
  const result = buildResponse(req.body);
  const message = await generateChatResponse({
    shootType: result.shootType,
    budget: result.budget,
    duration: result.duration,
    goal: req.body.goal || 'Create a strong rental package',
    recommendation: result.recommendation.summary
  });
  return { ...result, chat: message };
}));

app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

app.listen(port, () => {
  console.log(`AI Rental Package Builder running at http://localhost:${port}`);
});
