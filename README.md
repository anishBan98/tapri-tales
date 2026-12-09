# Tapri Tales

Story-led strategy game for MBA students. You are Aman, running Raghu Kaka's **Lakshmi Tea Stall** in Gulabganj, 2001.

## Play / deploy
- The playable game is the static site in `game/` (no build step). Vercel serves it via `vercel.json` (`outputDirectory: game`).
- Run locally: `cd game && python3 -m http.server 8765`, then open http://localhost:8765
- 6 five-day campaigns, painted comic art, rush-hour service, Bhav Taal haggling, Ludo-style board, ledger with bar charts.
- Engine check: `node scripts/sim.mjs`

The earlier Vite prototype (`src/`) is kept for reference only.

---

# Tapri Tales — Development Build 0.1.0

A story-driven strategy arcade game set in Gulabganj, 2001.

## Public deployment

This project is configured for Vercel. See [`docs/VERCEL_DEPLOYMENT.md`](docs/VERCEL_DEPLOYMENT.md). The Vercel build uses `npm run build` and publishes the `dist/` directory. Players access the deployed game in a browser; they do not install the project.

## Run locally

```bash
npm install
npm run dev
```

## Build and test

```bash
npm run build
npm test
```

Vercel uses `npm ci` against the committed `package-lock.json` for repeatable installs.

## Implemented in this build
- React + TypeScript responsive application shell.
- A story-led scrolling introduction with original hand-authored stall and character illustration, atmospheric steam/stirring animation, a how-to-play journey, and a board-style Gulabganj map.
- Phaser 3 scene integration with responsive character idle motion, kettle steam, campaign weather, ambient lighting and touch feedback.
- Six five-day campaign content sets with authored daily scenes and decisions.
- At least three distinct campaign-ending paths per campaign.
- Deterministic state engine for phases, cash, inventory, reputation, loyalty, operations, growth, action points, relationships, memories, story flags and ambition outcomes.
- Three major actions per day plus one free minor interaction; stall service is a separate phase.
- Chai Master skill interaction with deterministic settlement and repeat protection.
- Fifteen menu products, nine core character definitions, supporting cast, seven ambition cards and twelve everyday incident definitions.
- Deterministic demand forecast and unit-margin calculation.
- Morning menu pricing with bounded prices, action cost, demand forecasts and price-based chai revenue.
- Per-campaign Dexie / IndexedDB save-resume, schema migration, and save archive export/import.
- Campaign selection, Tapri, Gulabganj and Diary views.
- Architecture, product decisions, asset pipeline, asset manifest and production roadmap.

## Not yet complete
Additional hand-painted locations and character art, character sprites and animation, integrated customer queues, complete inventory freshness and supplier simulation, remaining launch mini-games, integrated everyday incident selection, complete character arc state machines, optional AI dialogue endpoint, cloud saves, accessibility settings, balancing, browser QA and production deployment.

This is a real implementation foundation and a first development build, not a polished release. The full six-campaign product scope remains unchanged.
