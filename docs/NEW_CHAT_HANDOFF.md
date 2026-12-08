# Tapri Tales — New Chat Handoff

## Purpose of this handoff

This document transfers the essential decisions and context from the Tapri Tales brainstorming and game-design conversation into a new development chat. The full game blueprint is a separate companion file: `Tapri_Tales_Full_Game_Development_Blueprint_v2.0.md`.

**In the new chat, attach both this handoff and the full blueprint.** Treat the blueprint and this handoff as the source of truth for decisions already made. Do not restart ideation or ask the user to repeat settled decisions. If something is genuinely unresolved, make a reasoned recommendation and explain the trade-off rather than asking a long list of questions.

## What we are building

**Tapri Tales** is an online, single-player, story-led strategy game for MBA students. It should feel like a genuinely engaging game—not a conventional MBA/business simulation dressed up with an Indian theme. It combines a warm, nostalgic small-town setting, memorable characters, meaningful choices, light business management, arcade-style interactions, and consequences that unfold over time.

The intended product is the **full game**, not a prototype-only deliverable. Development can be staged, but the product vision and scope must remain the complete game described in the blueprint.

## Locked world and premise

- Fictional North Indian tier-2 town: **Gulabganj**.
- Establishment: **Lakshmi Tea Stall**.
- Time period: **2001**, before smartphones and app-based commerce.
- It is a tiny, permanent, street-facing hole-in-the-wall tea corner in an old bazaar building—not a large cart, café, or restaurant.
- Raghu Kaka originally started with a mobile tea cart in 1979 and eventually established the small shopfront.
- The player takes charge of Raghu Kaka’s existing tapri and gradually makes it their own.
- Protagonist: **Aman**, age 27. The story concept is that he returns to Gulabganj after losing his job in Kolkata and Raghu Kaka gives him an opportunity to run the stall. His exact relationship to Raghu Kaka remains an open story decision.

## Locked campaign structure

- Standard campaign length: **5 in-game days**.
- Target playtime: approximately **12–18 minutes per in-game day**, or **60–90 minutes per campaign**.
- Initial full release: six campaigns.
- Five-day narrative rhythm:
  1. **Nayi Shuruaat** — discovery and first meaningful choice.
  2. **Gali Gali Mein** — exploration, people, relationships and opportunities.
  3. **Bawaal** — complication; earlier choices begin to matter.
  4. **Faisla** — commitment, major decision, negotiation or crisis.
  5. **Anjaam** — resolution and branching ending.
- Campaigns combine a central storyline, character arcs and everyday incidents.
- The protagonist is defined, but Aman’s personality should emerge through player decisions rather than a rigid class selection.

## Six initial campaigns

1. **The Bazaar Is Changing** — redevelopment notice threatens the old bazaar; preserve, negotiate or adapt.
2. **Sunday Ka Final** — Bunty’s cricket team reaches a final; balance sponsorship, catering and investment needs.
3. **Shaadi Ka Season** — decide whether to accept a lucrative but risky wedding order while protecting regular service.
4. **Chhotu Lal Ka Challenge** — a rival tea seller competes aggressively; respond through pricing, differentiation, service or collaboration.
5. **Gudiya Ka Sapna** — help Gudiya pursue a small printing/design business through introductions, investment or partnership.
6. **Baarish Aur Bawaal** — monsoon disruption tests inventory, operations and the tapri’s role in the community.

## Key gameplay principles

- The game should be fun first. Business strategy should emerge naturally through play, not through lectures or excessive MBA terminology.
- Meaningful trade-offs: there should rarely be an obviously correct choice.
- Player actions should show concise **hits and misses**—what may improve and what may be sacrificed—without numerical probabilities or making the answer obvious.
- Consequences can be immediate, medium-term or long-term. Character memory and story flags should make prior choices matter.
- Setbacks should be recoverable where possible. Use fail-forward design; avoid unfair game-over outcomes caused by one random event.
- Keep UI clean, spacious and uncluttered. Avoid excessive text and dense dashboards.
- Every action and system should contribute to player agency, narrative, strategy or delight.

## Business and product details

- Core menu: Cutting/Kadak/Masala/Adrak Chai; Bun Maska; Butter Toast; Malai Toast; Khari; Khasta Kachori; eggs/omelette; **Samosa**.
- Samosas are a core product. Initially, they can be sourced fresh from **Kamla Mausi**, with possible later options such as wholesale terms, credit, exclusive supply or making them in-house.
- Core resources discussed: Cash, Inventory, Time, Reputation and Relationships.
- Business health dimensions discussed: Wealth, Reputation, Loyalty, Operations and Growth. Avoid turning these into an overwhelming visible dashboard.
- The daily loop originally considered planning, operating the stall, exploring Gulabganj and reflecting at day-end. The full blueprint details the intended mechanics and action economy.
- Arcade-style interactions include Chai Master, Nashta Express, Bhav Taal, Rush Hour and Stock Master. Keep them intuitive, quick and replayable.

## Town and cast

Locations include Nukkad Chowk, Purana Bazaar, College Gali, Station Road, Purani Basti and Naya Maidan.

Core cast includes:
- Raghu Kaka — original owner; holding on versus letting go.
- Sushila Kaki — security versus risk.
- Bunty — college student; cricket dream versus family expectations.
- Gudiya — aspiring entrepreneur; independence versus social expectations.
- Mishra Dada — retired teacher; nostalgia versus change.
- Gupta Ji — kirana supplier; tradition versus modernisation.
- Kamla Mausi — snack vendor and samosa supplier; cooperation versus competition.
- Chhotu Lal — rival tea seller; ambition versus reputation.
- Salim Bhai — auto driver and regular; stability and independence.
- Supporting characters include Tiwari Ji, Ananya Madam, Pappu Mechanic, Postman Chacha, Chintu, Verma Ji, and Aman’s parents Prakash and Meena.

Relationships can track Trust, Warmth and Respect internally, along with story flags for promises, debts, favours, secrets and unresolved conflicts. Do not expose every relationship metric as a number; let behaviour and dialogue communicate it.

## Visual and tonal direction

- Hand-painted 2D art; nostalgic, warm, earthy, richly illustrated Indian small-town atmosphere.
- Authentic, coherent North Indian bazaar-town identity, circa 2001; avoid caricature and stereotypes.
- The tapri must look like a tiny shopfront opening in an old bazaar building.
- Characters must be visually distinctive through age, body shape, clothing, posture, facial structure, hairstyle and expression. Avoid same-looking characters and monochrome designs.
- Natural forms of address such as Bhai, Dada, Kaka, Mausi and Kaki can be used where appropriate.
- English is the interface language, with culturally natural Indian names and expressions.
- Typography can use a custom old-school, ethnic-inspired English type style.

## AI and game architecture guardrails

AI may help generate contextual dialogue variations, banter and non-critical everyday incidents. It must **not** control money, inventory, demand calculations, game rules, action points, scoring, campaign progression or endings. A deterministic game engine must own all state and outcomes. Authored fallback dialogue must be available when AI is unavailable.

## Replayability and progression

Ambition cards discussed include The Neighbourhood Favourite, Paisa Hi Paisa, The Master Chaiwala, The Expansionist, The People’s Champion, The Comeback and The Social Adda. One main ambition and at most two side objectives are recommended; scenario and ambition must be compatible.

Campaign resolution and ambition achievement are separate. Broad ending labels include Thriving, Resilient, Bittersweet, Missed Opportunity and Recovery. Meta-progression, **Gulabganj Ki Yaadein**, can unlock campaigns, ambitions, recipes, character backstories, locations, arcade challenges and cosmetic tapri customisations—without grind or pay-to-win mechanics.

## What the new chat should do next

Act as the lead game designer, product strategist and technical development partner. Move from design into actual implementation. Do not merely produce another high-level concept document.

Recommended sequence:
1. Read this handoff and the full blueprint completely; identify any genuine contradictions or unresolved decisions.
2. Propose and own a practical production architecture for a browser-based 2D game, including frontend/game rendering, deterministic game engine, persistence/backend, content/data model and optional AI dialogue layer. Choose sensible defaults instead of asking the user to select every technology.
3. Define the complete development roadmap and build order for the full game, with vertical slices used only as validation steps—not as a reduction in final scope.
4. Start creating the actual project structure, core game loop, state model, UI shell and playable implementation. Clearly distinguish implemented features from planned features.
5. Establish an asset pipeline and visual production plan for the hand-painted 2D world, Lakshmi Tea Stall, characters, locations, UI and animations.
6. Build all six campaigns and the shared systems to the scope in the blueprint. Use data-driven campaign content where practical.
7. Test gameplay, branching, balancing, save/load, edge cases and accessibility. Keep a running implementation checklist and update it as work is completed.

## Working style expected

- Be decisive and take ownership of design and technical recommendations.
- Preserve the locked decisions above unless there is a compelling reason to propose a change; explain the reason before changing anything.
- Ask only for information that is truly essential and cannot be reasonably decided by the development team.
- Prefer concrete deliverables: code, project files, playable builds, asset specifications, test plans and implementation checklists.
- Never claim the game is playable or a feature is implemented unless the relevant files/code and functionality actually exist.
- Keep the experience engaging, polished, coherent and fun. Avoid turning it into a textbook, spreadsheet simulator or a collection of disconnected mini-games.

**Companion source of truth:** `Tapri_Tales_Full_Game_Development_Blueprint_v2.0.md` (the detailed 1,191-line game development blueprint).
