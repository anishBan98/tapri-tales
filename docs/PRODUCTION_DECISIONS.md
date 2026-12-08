# Tapri Tales — Production Decisions

Decisions made to resolve production questions without reopening locked design.

| Open item | Production default | Reason / guardrail |
|---|---|---|
| Regional and linguistic identity | Coherent North Indian / UP-style bazaar-town identity; English interface with natural Hindi forms of address and occasional expressions | Preserves the 2001 setting and avoids dialect caricature. Dialogue will be reviewed for consistency. |
| Aman and Raghu Kaka | Old family acquaintance; not a blood relation unless a later authored reveal earns it | This is the relationship already stated in the blueprint premise. |
| Aman customisation | Authored protagonist design for launch; no avatar creator | Keeps narrative scenes, animation and character identity coherent. Cosmetic stall customisation belongs in meta-progression. |
| Menu prices and costs | Use the initial rupee values in `src/game/content/menu.ts` as balance placeholders | Values are tunable data, not final economic truth. Balance through simulation and playtests. |
| Endings | Minimum three authored narrative outcomes per campaign, with separate ambition evaluation | A campaign's central conflict and personal ambition must never collapse into one score. |
| Cross-campaign continuity | Each campaign starts from authored character conditions; meta-progression carries unlocks, not relationship state | Avoids continuity contradictions between standalone scenarios. |
| AI service | Optional server-side dialogue adapter, introduced only after authored scenes and validation are stable | AI cannot change rules, money, inventory, relationships, scoring, progression or endings. |
| Technology | React + TypeScript + Phaser 3 + Zustand + Dexie/IndexedDB; Supabase later for cloud services | Separates UI, renderer, deterministic rules and persistence. |
| Accessibility | Adjustable text size, audio, input and mini-game difficulty; reduced-motion support | Required for a complete release, not an optional enhancement. |
| Hosting | Static web frontend first; add managed backend only for accounts/cloud saves/telemetry | Keeps the game playable without sign-in and avoids premature infrastructure. |
| Commercial model | Undecided; no pay-to-win or grind-based progression | Monetisation should be decided after audience playtests and product validation. |

## Version authority
`FULL_GAME_DEVELOPMENT_BLUEPRINT_v2.0.md` and `NEW_CHAT_HANDOFF.md` are the current product source of truth. The older v1.0 plan is retained only as historical context; its 7–10-day campaign proposal is superseded by the five-day format.
