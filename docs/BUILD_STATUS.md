# Build Status — 8 December 2026

## Implemented in source
- React/TypeScript application shell with campaign selection and Tapri, Gulabganj, and Diary views.
- Story-led scrolling home with original vector scene art, custom Aman/Raghu Kaka illustration, animated steam/stirring, story and how-to-play sections, and campaign selection. Phaser reuses the scene art with character idle motion, kettle steam, ambient light/dust, campaign rain, dusk grading and tap ripples. Original authored SVGs are in runtime; generated exploration sources are archived only.
- Six five-day campaign definitions with authored daily scenes and choices, plus campaign-specific ending resolution and separate ambition evaluation.
- Deterministic reducer for phase rules, cash, inventory, ingredient restocking and sugar-aware chai recipes, bounded menu pricing, action points, relationships, memories, board visits, story flags, service settlement, and campaign resolution.
- Morning menu price and demand desk with action cost, campaign context, unit margin, and price-based chai revenue.
- Per-campaign Dexie/IndexedDB save/load and schema migration, filtered local saves, and all-or-nothing validated JSON archive import.
- Phaser is dynamically loaded only when the gameplay scene mounts.
- Package lockfile and Vercel `npm ci` installation configuration.

## Verification performed
- `npm ci` completed cleanly with zero reported vulnerabilities.
- `npm run build` passed with strict TypeScript compilation and a Vite production build.
- `npm test` passed: 22 tests across engine rules, campaign content, demand calculations, save validation, board visits, and six full five-day campaign simulations.
- Initial app JavaScript is 346 KB minified (112 KB gzip); the deferred Phaser chunk is 1.48 MB minified (340 KB gzip). Vite flags the deferred Phaser chunk as larger than 500 KB.
- Campaign branch tests continue to verify at least three distinct resolved ending titles per campaign.

## Not verified yet
- Browser rendering, interaction, mobile layout, IndexedDB behavior, and end-to-end save/resume have not been smoke-tested. The embedded browser cannot reach this workspace's local server.
- GitHub destination is confirmed as `anishBan98/tapri-tales` (the owner reports public visibility, and the user approved that visibility). No local Git repository exists yet, shell GitHub authentication is absent, and Vercel CLI authentication is not set up.
- The custom vector art needs human art-direction and cultural review, then final hand-painted production art. Other locations, cast members, food/object illustrations, expressive animation poses, and audio remain open.

## Release scope still open
Integrated customer queues and orders, supplier terms, freshness/spoilage, remaining arcade activities, incident selection, complete character arcs and obligation tracking, accessibility controls, balance and browser QA, monitoring, privacy/release materials, and production deployment remain on the roadmap. The production build and automated suite pass, but this build is not ready for public release.
