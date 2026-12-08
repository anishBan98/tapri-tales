# Tapri Tales — Production Roadmap

The release target remains the complete six-campaign game. Vertical slices are validation gates, not scope reductions.

## Stage 1 — Foundation (underway)
- [x] React + TypeScript application shell
- [x] Phaser 3 scene host with the first integrated painterly environment and character layers
- [x] Deterministic campaign state and reducer
- [x] Five-day campaign structure and phase progression
- [x] Three major actions per day and one free minor interaction
- [x] Local IndexedDB save/resume adapter
- [x] Campaign selection, tapri, town and diary screens
- [x] Story-led scrolling home, how-to-play flow, and board-style town map with day unlocks and action-costed visits
- [x] Six five-day campaign data sets
- [x] Initial ending evaluation and ambition cards
- [x] Core character and menu catalogues
- [x] Install dependencies, lock the graph and run the production build
- [x] Engine, campaign, demand and save-validation test suite
- [ ] Test IndexedDB persistence in desktop and mobile browsers

## Stage 2 — Business simulation
- [x] Menu price setting with action cost, margin and demand forecast
- [ ] Ingredient recipes and consumption: chai now consumes milk, tea and sugar; full menu production is still open
- [ ] Ingredient-level recipes and consumption
- [ ] Stock freshness, spoilage and wastage
- [ ] Supplier terms, reliability, credit and Kamla Mausi relationship
- [ ] Demand model using time, weather, event, preference, price, quality, reputation and competitor activity
- [x] Price-setting with demand forecast and unit-margin feedback
- [ ] Customer archetypes, queues and order prioritisation
- [ ] Equipment, storage, preparation capacity and stall upgrades
- [ ] End-of-day operating statement and five business-health dimensions

## Stage 3 — Arcade gameplay
- [x] Chai Master: first playable skill interaction and deterministic settlement
- [ ] Rush Hour: queue prioritisation and throughput
- [ ] Bhav Taal: supplier negotiation and term trade-offs
- [ ] Nashta Express: order sequencing and kitchen capacity
- [ ] Stock Master: validate before inclusion as a fifth mini-game
- [ ] Assisted / lower-pressure settings and skill difficulty curves

## Stage 4 — Narrative and campaign completeness
- [x] Six scenario outlines and five-day decision arcs
- [x] At least two visible choices on each authored day
- [x] Campaign-specific outcome resolver foundations
- [x] Three or more distinct resolved ending titles per campaign, covered by branch tests; authored depth and full combination coverage remain open
- [ ] Character arc state machines and knowledge boundaries
- [ ] Promises, debts, favours, secrets and unresolved conflict flags
- [ ] Curated everyday incident pool and seeded selection
- [ ] Campaign continuity and ambition compatibility validation
- [ ] Full authored fallback dialogue for every essential scene

## Stage 5 — Art, audio and presentation
- [x] First Lakshmi Tea Stall environment plate and two character layers integrated in Phaser (generated art; review required)
- [ ] Final Lakshmi shopfront environment: tiny street-facing recess, counter, prep nook, shelves and one/two stools
- [ ] Six final location illustrations; an interactive board map with day-gated locations and move costs is integrated
- [ ] Nine distinctive core character designs plus supporting cast
- [ ] Character expression/pose sheets and sprite atlases
- [ ] Food, ingredient, utensil and upgrade illustrations
- [ ] Environmental animations: custom home/game scenes animate kettle steam, stirring, ambient light/dust, rain and touch ripples; awning and street life remain open
- [ ] Soundscape, UI feedback and character voice texture
- [ ] Final typography and responsive layout polish

## Stage 6 — AI and persistence services
- [ ] Server-side bounded dialogue adapter
- [ ] Character memory summary and knowledge filtering
- [ ] Output schema validation, safety filters, timeouts and fallback
- [ ] Supabase account and cloud-save integration
- [ ] Save migrations, conflict handling and cross-device resume
- [ ] Optional telemetry with privacy-conscious event design

## Stage 7 — Balance, accessibility and QA
- [ ] Exhaustive campaign branch and ending tests
- [ ] Economy simulation over repeated campaign runs
- [ ] Deterministic seed replay and regression snapshots
- [ ] Mobile, tablet and desktop browser testing
- [ ] Keyboard, touch, focus, contrast and adjustable text support
- [ ] Reduced motion and mini-game difficulty assistance
- [ ] Playtests measuring completion, recall, decision comprehension and replay intent
- [ ] Performance, save reliability and recovery testing

## Stage 8 — Release preparation
- [ ] Production hosting and deployment pipeline
- [ ] Error monitoring and crash recovery
- [ ] Privacy policy, terms and data retention choices
- [ ] Browser/device support matrix
- [ ] Final content proofing and cultural authenticity review
- [ ] Release candidate and launch checklist

## Production gates
1. The foundation gate passes when a five-day campaign can be completed, saved, resumed and resolved.
2. The gameplay gate passes when operating, exploring, deciding and arcade activities form one coherent loop.
3. The narrative gate passes when all six campaigns have tested branches, coherent character arcs and authored endings.
4. The presentation gate passes when temporary block-ins are replaced by the final art system.
5. The release gate passes only after accessibility, balance, persistence and cross-device QA.
