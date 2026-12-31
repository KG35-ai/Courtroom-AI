# Courtroom AI

A Gemini-powered prototype for case preparation.

## Features
- Case analysis: strengths, weaknesses, strategy and an estimated success score
- Legal research with Google Search grounding and source links
- Mock trial against a judge, opposing counsel or hostile witness, with optional coaching
- Drafting of openings, motions, memos and more
- Case list saved in the browser

## Stack
React 19, TypeScript, Vite, Google Gemini API.

## Run locally
```bash
npm install
echo "GEMINI_API_KEY=your-key" > .env.local
npm run dev:api   # terminal 1, API on :8080
npm run dev       # terminal 2, http://localhost:3000
```

## Deploy
The Express server holds the key and serves the built app. A `Dockerfile` is included for Cloud Run. Supply `GEMINI_API_KEY` from Secret Manager.

The API has no authentication, only a basic per-IP rate limit. Add auth before sharing it widely.

## Limitations
- Not legal advice. Verify every citation; AI can invent cases.
- The success score is a model estimate, not a statistical prediction.
- Research jurisdictions do not yet include South Africa.
- Do not enter real client information.

Scaffolded with Google AI Studio.
