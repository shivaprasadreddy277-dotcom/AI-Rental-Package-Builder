const { inventory, chooseBest } = require('./utils/inventory');
const { parseRequestInput } = require('./utils/inputParser');
const { formatKitItems, buildRecommendationPrompt } = require('./utils/promptBuilder');

const EQUIPMENT_CATEGORIES = [
  { category: 'cameras', label: 'camera' },
  { category: 'lenses', label: 'lens' },
  { category: 'lights', label: 'lights' },
  { category: 'mics', label: 'mic' },
  { category: 'tripods', label: 'tripod' }
];

function estimateKitCost(budget) {
  if (budget <= 34000) return 20400;
  if (budget <= 68000) return 38250;
  if (budget <= 110000) return 57800;
  if (budget <= 161000) return 79900;
  return 102000;
}

function selectUpsellItems(budget) {
  if (budget >= 102000) return ['Portable Gimbal', 'ND Filter Set'];
  if (budget >= 59500) return ['Extra Battery Pack', 'Memory Card Bundle (256GB)'];
  return ['Memory Card Bundle (256GB)'];
}

function buildRecommendation({ shootType, budget, duration }) {
  const items = {};
  for (const { category, label } of EQUIPMENT_CATEGORIES) {
    items[label] = chooseBest(inventory[category], shootType).name;
  }
  items.accessories = inventory.accessories.slice(0, 2).map(a => a.name);

  const packageCost = estimateKitCost(budget) + duration * 2500;
  const upsellItems = selectUpsellItems(budget);

  return {
    items,
    packageCost,
    upsellItems,
    summary: `Complete ${shootType} kit with ${formatKitItems(items)}. Includes ${items.accessories.join(', ')} for a smooth rental experience.`
  };
}

function buildResponse(data) {
  const { shootType, budget, duration } = parseRequestInput(data);
  const recommendation = buildRecommendation({ shootType, budget, duration });

  return {
    shootType,
    budget,
    duration,
    recommendation,
    prompt: buildRecommendationPrompt({ shootType, budget, duration, recommendation })
  };
}

module.exports = { buildResponse };
