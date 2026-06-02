const { Configuration, OpenAIApi } = require('openai');
const { buildChatPrompt } = require('./utils/promptBuilder');

const configuration = process.env.OPENAI_API_KEY
  ? new Configuration({ apiKey: process.env.OPENAI_API_KEY })
  : null;
const openai = configuration ? new OpenAIApi(configuration) : null;

async function generateChatResponse(context) {
  if (!openai) {
    return localResponse(context);
  }

  const prompt = buildChatPrompt(context);
  const completion = await openai.createChatCompletion({
    model: 'gpt-4o-mini',
    messages: [
      { role: 'system', content: 'You are an AI assistant for camera rental package recommendations.' },
      { role: 'user', content: prompt }
    ],
    max_tokens: 300,
    temperature: 0.9
  });

  return completion.data.choices?.[0]?.message?.content?.trim() || localResponse(context);
}

function localResponse({ shootType, budget, duration, goal, recommendation }) {
  return `Recommended ${shootType} package for ${duration} day(s) at ₹${budget}:

${recommendation}

This kit fits your goal of ${goal} by balancing reliability with flexibility. Add a second battery and a spare memory card for smoother shooting, and consider a light kit upgrade if you need more control over mood and color. All rental rates are in Indian Rupees.`;
}

module.exports = { generateChatResponse };
