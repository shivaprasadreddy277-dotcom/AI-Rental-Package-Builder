const shootTypeInput = document.getElementById('shootType');
const budgetInput = document.getElementById('budget');
const durationInput = document.getElementById('duration');
const goalInput = document.getElementById('goal');
const responseArea = document.getElementById('responseArea');
const recommendBtn = document.getElementById('recommendBtn');
const chatBtn = document.getElementById('chatBtn');

const apiCall = async (endpoint) => {
  const payload = {
    shootType: shootTypeInput.value,
    budget: budgetInput.value,
    duration: durationInput.value,
    goal: goalInput.value || 'Build a complete rental kit for the shoot.'
  };

  responseArea.textContent = 'Generating recommendation...';

  const response = await fetch(endpoint, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(payload)
  });

  const result = await response.json();
  if (!result.success) {
    responseArea.textContent = 'Sorry, something went wrong. Please try again.';
    return;
  }

  const data = result.data;

  if (endpoint.endsWith('/chat')) {
    responseArea.textContent = data.chat;
    return;
  }

  const rec = data.recommendation;
  responseArea.textContent = `Package recommendation for ${data.shootType} (${data.duration} day(s), $${data.budget} budget):\n\n` +
    `Camera: ${rec.items.camera}\n` +
    `Lens: ${rec.items.lens}\n` +
    `Lights: ${rec.items.lights}\n` +
    `Mic: ${rec.items.mic}\n` +
    `Tripod: ${rec.items.tripod}\n` +
    `Accessories: ${rec.items.accessories.join(', ')}\n\n` +
    `Estimated package cost: $${rec.packageCost}\n` +
    `Upsell suggestions: ${rec.upsellItems.join(', ')}\n\n` +
    `Summary: ${rec.summary}`;
};

recommendBtn.addEventListener('click', () => apiCall('/api/recommend'));
chatBtn.addEventListener('click', () => apiCall('/api/chat'));
