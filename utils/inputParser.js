const SHOOT_TYPE_MAP = [
  { keywords: ['interview', 'corporate'], type: 'interview' },
  { keywords: ['music', 'concert', 'performance'], type: 'music' },
  { keywords: ['film', 'commercial'], type: 'film' },
  { keywords: ['travel', 'social', 'vlog'], type: 'social' },
  { keywords: ['documentary'], type: 'documentary' }
];

const DEFAULT_SHOOT_TYPE = 'interview';
const DEFAULT_BUDGET = 800;
const DEFAULT_DURATION = 1;

function normalizeShootType(shootType) {
  const normalized = shootType?.toLowerCase().trim() || '';
  const match = SHOOT_TYPE_MAP.find(entry =>
    entry.keywords.some(keyword => normalized.includes(keyword))
  );
  return match ? match.type : DEFAULT_SHOOT_TYPE;
}

function parseRequestInput(data) {
  return {
    shootType: normalizeShootType(data.shootType),
    budget: Number(data.budget) || DEFAULT_BUDGET,
    duration: Number(data.duration) || DEFAULT_DURATION,
    goal: data.goal || 'Build a complete rental kit for the shoot.'
  };
}

module.exports = { normalizeShootType, parseRequestInput, SHOOT_TYPE_MAP };
