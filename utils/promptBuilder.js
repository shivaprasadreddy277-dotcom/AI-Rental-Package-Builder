function formatKitItems(items) {
  return `${items.camera}, ${items.lens}, ${items.lights}, ${items.mic}, ${items.tripod}`;
}

function buildChatPrompt({ shootType, budget, duration, goal, recommendation }) {
  return `You are a rental package assistant in India. Propose a complete production kit for a ${shootType} shoot with a budget of ₹${budget} and a rental duration of ${duration} day(s).

Customer goal: ${goal}

Recommendation:
${recommendation}

Summarize why this package is ideal, include upsell suggestions, and keep the tone friendly and professional. Use Indian Rupees for all pricing.`;
}

function buildRecommendationPrompt({ shootType, budget, duration, recommendation }) {
  return `Create a rental kit for a ${shootType} shoot on a ₹${budget} budget, ${duration} day rental.

Core items: ${formatKitItems(recommendation.items)}.

Accessories: ${recommendation.items.accessories.join(', ')}.`;
}

module.exports = { formatKitItems, buildChatPrompt, buildRecommendationPrompt };
