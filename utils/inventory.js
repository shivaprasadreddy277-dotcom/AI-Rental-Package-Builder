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

function chooseBest(items, shootType) {
  const candidates = items
    .filter(item => item.tags.includes('all') || item.tags.includes(shootType))
    .sort((a, b) => b.score - a.score || a.name.localeCompare(b.name));
  return candidates[0] || items[0];
}

module.exports = { inventory, chooseBest };
