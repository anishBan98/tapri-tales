# Tapri Tales — Technical Architecture

## Runtime
- React + TypeScript owns responsive interface, navigation, dialogue and campaign presentation.
- Phaser 3 owns the 2D canvas, environmental animation, character movement and arcade scenes.
- The deterministic TypeScript engine is the sole authority for cash, inventory, demand, relationships, action points, campaign progression and endings.
- Zustand mirrors engine state into the UI. Reducers are pure and testable.
- Dexie / IndexedDB stores independent campaign saves, supports schema migration and allows JSON archive export/import. Supabase is reserved for a later account/cloud-save workstream.
- AI dialogue is an optional server-side adapter, never a rules engine. Authored dialogue remains the fallback.

## Domain boundaries
`src/game/engine` contains types and deterministic transitions. `src/game/content` contains data-driven campaigns. `src/game/persistence` handles local save/load. `src/game/rendering` contains Phaser scenes. `src/components` contains reusable gameplay UI. `src/app` composes the experience.

## Save policy
A save contains the campaign ID, day, phase, cash, stock, business-health dimensions, relationship state, story flags, decisions, journal and deterministic seed. Schema version is explicit for future migrations.

## Production asset pipeline
- Source art: layered PSD/Krita/Procreate files, 2D hand-painted, warm paper/ochre/terracotta/faded green palette.
- Export: transparent PNG sprites, WebP backgrounds, SVG UI icons; consistent pivot/anchor metadata.
- Phaser atlas: one atlas per environment/character family, with animation JSON.
- Naming: `environment/location/asset_variant`, `character/name/emotion`, `food/product/state`.
- Every final asset must preserve readable silhouettes at desktop and mobile scale. Temporary vector block-ins are clearly marked and must not ship as final art.

## Build order
1. Engine and save foundation.
2. First complete five-day campaign loop and core service mechanic.
3. Shared planning, inventory, pricing, suppliers, relationships, map and diary systems.
4. Four mini-games and their simulation integration.
5. Six authored campaigns, endings, character arcs and event pool.
6. Final art, animation, audio, accessibility, balance and release preparation.
