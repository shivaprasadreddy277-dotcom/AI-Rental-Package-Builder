const OpenAI = require('openai');
let openai = null;
try {
  if (process.env.OPENAI_API_KEY) {
    openai = new OpenAI({ apiKey: process.env.OPENAI_API_KEY });
  }
} catch (err) {
  console.error('Failed to initialize OpenAI client:', err.message);
}

const buildMessagePrompt = ({ shootType, budget, duration, goal, recommendation }) => {
  return `You are a rental package assistant in India. Propose a complete production kit for a ${shootType} shoot with a budget of ₹${budget} and a rental duration of ${duration} day(s).

Customer goal: ${goal}

Recommendation:
${recommendation}

Summarize why this package is ideal, include upsell suggestions, and keep the tone friendly and professional. Use Indian Rupees for all pricing.`;
};

async function generateChatResponse(context) {
  if (!openai) {
    return localResponse(context);
  }

  try {
    const prompt = buildMessagePrompt(context);
    const completion = await openai.chat.completions.create({
      model: 'gpt-4o-mini',
      messages: [
        { role: 'system', content: 'You are an AI assistant for camera rental package recommendations.' },
        { role: 'user', content: prompt }
      ],
      max_tokens: 300,
      temperature: 0.9
    });

    const content = completion.choices?.[0]?.message?.content?.trim();
    if (!content) {
      console.warn('OpenAI returned an empty response, falling back to local response.');
      return localResponse(context);
    }
    return content;
  } catch (err) {
    console.error('OpenAI API error:', err.message);
    return localResponse(context);
  }
}

function localResponse({ shootType, budget, duration, goal, recommendation }) {
  return `Recommended ${shootType} package for ${duration} day(s) at ₹${budget}:

${recommendation}

This kit fits your goal of ${goal} by balancing reliability with flexibility. Add a second battery and a spare memory card for smoother shooting, and consider a light kit upgrade if you need more control over mood and color. All rental rates are in Indian Rupees.`;
}

module.exports = { generateChatResponse, buildMessagePrompt };
