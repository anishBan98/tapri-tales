# Build Status — 8 December 2026

## Implemented in source
- React/TypeScript application shell with campaign selection and Tapri, Gulabganj, and Diary views.
- Story-led home with custom Yatra One / Mukta / Kalam typography, hand-painted stall and six campaign illustrations, animated steam/stirring, story and how-to-play sections, and campaign selection. Phaser uses the painted stall with kettle steam, ambient light/dust, campaign rain, dusk grading and tap ripples.
- Six five-day campaign definitions with authored daily scenes and choices, plus campaign-specific ending resolution and separate ambition evaluation.
- Deterministic reducer for phase rules, cash, inventory, ingredient restocking and sugar-aware chai recipes, bounded menu pricing, action points, relationships, memories, board visits, story flags, service settlement, and campaign resolution.
- Morning menu price and demand desk with action cost, campaign context, unit margin, and price-based chai revenue.
- Per-campaign Dexie/IndexedDB save/load and schema migration, filtered local saves, and all-or-nothing validated JSON archive import.
- A custom top-down Gulabganj game board is the explore-phase play surface, with an illustrated Aman pawn that moves between locations, location-specific situations and neighbor portraits, daily choices, a five-day story track and a four-phase day ribbon. Phaser is dynamically loaded only when the tapri scene mounts.
- Package lockfile and Vercel `npm ci` installation configuration.

## Verification performed
- `npm run build` passed with strict TypeScript compilation and a Vite production build after the board-play implementation.
- `npm test` passed: 22 tests across engine rules, campaign content, demand calculations, save validation, board visits, and six full five-day campaign simulations.
- Vite still flags the deferred Phaser chunk (~1.48 MB minified, ~340 KB gzip) as larger than 500 KB.
- `git diff --check` passed for the current implementation.

## Not verified yet
- The new map, pawn, and portraits have not been visually inspected in a live browser. The embedded browser could not reach the local Vite server.
- The current Vercel production URL still serves the earlier visual build; this art reset has not been deployed.
- Direct `git push` could not resolve GitHub from this shell. The GitHub connector is available as a fallback for the already-authorized `anishBan98/tapri-tales` repository.
- Vercel CLI is not on this shell PATH. Existing browser smoke checks apply only to the earlier production version, not this visual pass.
- New art assets need human cultural and art-direction review. Full character pose sets, additional location scenes, food/prop atlases, and audio remain open.

## Release scope still open
Integrated customer queues and orders, supplier terms, freshness/spoilage, remaining arcade activities, incident selection, complete character arcs and obligation tracking, accessibility controls, balance and browser QA, monitoring, privacy/release materials, and final Vercel deployment remain open. The production build and automated suite pass, but this build is not ready for public release.
