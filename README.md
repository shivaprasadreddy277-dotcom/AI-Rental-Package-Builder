# AI Rental Package Builder - India

A prototype web app that suggests complete camera rental kits based on shoot type, budget, duration, and customer goals. Designed for the Indian rental market to increase upselling of complete packages instead of single items.

## Features

- Chat-style recommendation interface
- Smart package builder for camera, lens, lights, mic, tripod, and accessories
- Budget-aware and duration-aware suggestions (prices in Indian Rupees)
- Optional OpenAI integration via `OPENAI_API_KEY`
- Local fallback recommendation engine when API key is unavailable
- India-specific rental inventory and pricing

## Run locally

1. Install dependencies:

```bash
npm install
```

2. Start the app:

```bash
npm start
```

3. Open `http://localhost:4000`

## API

- `POST /api/recommend` — returns a recommended rental package (₹ INR pricing)
- `POST /api/chat` — generates a chat-style package suggestion

## Currency

All prices, budgets, and costs are in Indian Rupees (₹).

## Notes

If you set `OPENAI_API_KEY`, the `/api/chat` endpoint will use OpenAI for richer text generation. Otherwise, the app uses local prompt templates and recommendation logic.

