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
npm run dev   # http://localhost:3000
```

## Security warning
`vite.config.ts` places the API key in the browser bundle. **Do not deploy a build made with a real key.** Move the Gemini calls to a server first.

## Limitations
- Not legal advice. Verify every citation; AI can invent cases.
- The success score is a model estimate, not a statistical prediction.
- Research jurisdictions do not yet include South Africa.
- Do not enter real client information.

Scaffolded with Google AI Studio.
