const express = require('express');
const cors = require('cors');
const helmet = require('helmet');
const rateLimit = require('express-rate-limit');
const path = require('path');
const { buildResponse } = require('./recommendations');
const { generateChatResponse } = require('./ai');

const app = express();
const port = process.env.PORT || 4000;

// Security headers
app.use(helmet());

// CORS — restrict to known origins (default: same-origin only)
const allowedOrigins = process.env.CORS_ORIGINS
  ? process.env.CORS_ORIGINS.split(',')
  : [];
app.use(
  cors({
    origin(origin, callback) {
      // Allow same-origin requests (origin is undefined) and whitelisted origins
      if (!origin || allowedOrigins.includes(origin)) {
        return callback(null, true);
      }
      callback(new Error('Not allowed by CORS'));
    },
  })
);

// Body size limit — prevent oversized payloads
app.use(express.json({ limit: '100kb' }));

// Rate limiting
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100,
  standardHeaders: true,
  legacyHeaders: false,
  message: { success: false, error: 'Too many requests, please try again later.' },
});
app.use('/api/', apiLimiter);

app.use(express.static(path.join(__dirname, 'public')));

// --- Input validation helper ---
function validateInput(body) {
  const errors = [];
  if (typeof body.shootType !== 'string' || body.shootType.length > 100) {
    errors.push('shootType must be a string (max 100 chars)');
  }
  if (body.budget !== undefined && (typeof body.budget !== 'number' || body.budget < 0 || body.budget > 100_000_000)) {
    errors.push('budget must be a number between 0 and 100000000');
  }
  if (body.duration !== undefined && (typeof body.duration !== 'number' || body.duration < 1 || body.duration > 365)) {
    errors.push('duration must be a number between 1 and 365');
  }
  if (body.goal !== undefined && (typeof body.goal !== 'string' || body.goal.length > 500)) {
    errors.push('goal must be a string (max 500 chars)');
  }
  return errors;
}

// Strip characters that could manipulate LLM prompts
function sanitizeForPrompt(str) {
  if (typeof str !== 'string') return '';
  return str.replace(/[\r\n]+/g, ' ').replace(/[{}\[\]<>]/g, '').trim();
}

app.post('/api/recommend', (req, res) => {
  try {
    const errors = validateInput(req.body);
    if (errors.length) {
      return res.status(400).json({ success: false, error: errors.join('; ') });
    }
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
    const errors = validateInput(req.body);
    if (errors.length) {
      return res.status(400).json({ success: false, error: errors.join('; ') });
    }
    const { shootType, budget, duration, goal } = req.body;
    const result = buildResponse({ shootType, budget, duration, goal });
    const message = await generateChatResponse({
      shootType: result.shootType,
      budget: result.budget,
      duration: result.duration,
      goal: sanitizeForPrompt(goal) || 'Create a strong rental package',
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
