const inventory = {
  cameras: [
    { name: 'Canon EOS R6', score: 9, tags: ['interview', 'corporate', 'documentary'] },
    { name: 'Sony A7 IV', score: 10, tags: ['commercial', 'music', 'events'] },
    { name: 'Blackmagic Pocket 6K', score: 8, tags: ['film', 'music', 'commercial'] },
    { name: 'Panasonic GH6', score: 7, tags: ['social', 'documentary', 'travel'] }
  ],
  lenses: [
    { name: '24-70mm f/2.8', score: 10, tags: ['all', 'commercial', 'interview'] },
    { name: '50mm f/1.8', score: 8, tags: ['interview', 'portrait', 'social'] },
    { name: '16-35mm f/4', score: 7, tags: ['documentary', 'travel', 'event'] },
    { name: '70-200mm f/2.8', score: 9, tags: ['sports', 'music', 'commercial'] }
  ],
  lights: [
    { name: 'LED Panel Kit', score: 10, tags: ['interview', 'documentary', 'commercial'] },
    { name: 'Softbox Kit', score: 8, tags: ['portrait', 'social', 'corporate'] },
    { name: 'RGB Accent Lights', score: 7, tags: ['music', 'social', 'creative'] }
  ],
  mics: [
    { name: 'Rode VideoMic Pro', score: 9, tags: ['interview', 'documentary', 'event'] },
    { name: 'Lavalier Kit', score: 8, tags: ['interview', 'corporate', 'music'] },
    { name: 'Shotgun Mic', score: 8, tags: ['film', 'documentary', 'music'] }
  ],
  tripods: [
    { name: 'Fluid Video Tripod', score: 10, tags: ['interview', 'documentary', 'commercial'] },
    { name: 'Lightweight Travel Tripod', score: 7, tags: ['social', 'travel', 'event'] },
    { name: 'Heavy-Duty Studio Tripod', score: 9, tags: ['film', 'music', 'commercial'] }
  ],
  accessories: [
    { name: 'Extra Battery Pack', price: 2500, tags: ['all'] },
    { name: 'Memory Card Bundle (256GB)', price: 2000, tags: ['all'] },
    { name: 'Gaffer Tape & Clamps Kit', price: 1200, tags: ['all'] },
    { name: 'Portable Audio Mixer', price: 3500, tags: ['music', 'film'] }
  ]
};

const baseBudgetLevels = [25500, 51000, 85000, 136000, 187000]; // INR

function chooseBest(items, type, shootType) {
  const candidates = items
    .filter(item => item.tags.includes('all') || item.tags.includes(shootType))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  return candidates[0] || items[0];
}

function estimateKitCost(budget) {
  // INR pricing for camera rental kits
  if (budget <= 34000) return 20400; // Budget kit
  if (budget <= 68000) return 38250; // Mid-range kit
  if (budget <= 110000) return 57800; // Premium kit
  if (budget <= 161000) return 79900; // High-end kit
  return 102000; // Luxury kit
}

function buildRecommendation({ shootType, budget, duration }) {
  const camera = chooseBest(inventory.cameras, 'camera', shootType);
  const lens = chooseBest(inventory.lenses, 'lens', shootType);
  const light = chooseBest(inventory.lights, 'light', shootType);
  const mic = chooseBest(inventory.mics, 'mic', shootType);
  const tripod = chooseBest(inventory.tripods, 'tripod', shootType);

  const packageCost = estimateKitCost(budget) + duration * 2500; // ₹2500/day rental
  const accessories = inventory.accessories.slice(0, 2).map(a => a.name);
  const upsellItems = [];
  if (budget >= 102000) {
    upsellItems.push('Portable Gimbal', 'ND Filter Set');
  } else if (budget >= 59500) {
    upsellItems.push('Extra Battery Pack', 'Memory Card Bundle (256GB)');
  } else {
    upsellItems.push('Memory Card Bundle (256GB)');
  }

  return {
    items: {
      camera: camera.name,
      lens: lens.name,
      lights: light.name,
      mic: mic.name,
      tripod: tripod.name,
      accessories
    },
    packageCost,
    upsellItems,
    summary: `Complete ${shootType} kit with ${camera.name}, ${lens.name}, ${light.name}, ${mic.name}, and ${tripod.name}. Includes ${accessories.join(', ')} for a smooth rental experience.`
  };
}

function normalizeShootType(shootType) {
  const normalized = shootType?.toLowerCase().trim() || '';
  if (normalized.includes('interview') || normalized.includes('corporate')) return 'interview';
  if (normalized.includes('music') || normalized.includes('concert') || normalized.includes('performance')) return 'music';
  if (normalized.includes('film') || normalized.includes('commercial')) return 'film';
  if (normalized.includes('travel') || normalized.includes('social') || normalized.includes('vlog')) return 'social';
  if (normalized.includes('documentary')) return 'documentary';
  return 'interview';
}

function buildResponse(data) {
  if (!data || typeof data !== 'object') {
    throw new Error('buildResponse requires a non-null data object.');
  }
  const shootType = normalizeShootType(data.shootType);
  const parsedBudget = Number(data.budget);
  const budget = !isNaN(parsedBudget) && parsedBudget > 0 ? parsedBudget : 800;
  const parsedDuration = Number(data.duration);
  const duration = !isNaN(parsedDuration) && parsedDuration >= 1 ? parsedDuration : 1;
  const recommendation = buildRecommendation({ shootType, budget, duration });

  return {
    shootType,
    budget,
    duration,
    recommendation,
    prompt: buildPromptText({ shootType, budget, duration, recommendation })
  };
}

function buildPromptText({ shootType, budget, duration, recommendation }) {
  return `Create a rental kit for a ${shootType} shoot on a ₹${budget} budget, ${duration} day rental.

Core items: ${recommendation.items.camera}, ${recommendation.items.lens}, ${recommendation.items.lights}, ${recommendation.items.mic}, ${recommendation.items.tripod}.

Accessories: ${recommendation.items.accessories.join(', ')}.`;
}

module.exports = { buildResponse };
