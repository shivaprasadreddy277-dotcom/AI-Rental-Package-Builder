# AI Rental Package Builder

A prototype web app that suggests complete camera rental kits based on shoot type, budget, duration, and customer goals. Designed for upselling full packages instead of single items.

## Features

- Chat-style recommendation interface
- Smart package builder for camera, lens, lights, mic, tripod, and accessories
- Budget-aware and duration-aware suggestions
- Optional OpenAI integration via `OPENAI_API_KEY`
- Local fallback recommendation engine when API key is unavailable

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

- `POST /api/recommend` — returns a recommended rental package
- `POST /api/chat` — generates a chat-style package suggestion

## Notes

If you set `OPENAI_API_KEY`, the `/api/chat` endpoint will use OpenAI for richer text generation. Otherwise, the app uses local prompt templates and recommendation logic.
