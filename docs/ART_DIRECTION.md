# Tapri Tales — Art Direction and Asset Pipeline

## Locked art direction
- Nostalgic, hand-painted 2D Indian storybook illustration.
- Gulabganj is a coherent North Indian bazaar town in 2001.
- Warm, earthy palette: ochre, terracotta, faded green, cream and muted blue.
- Clean compositions, distinct silhouettes and generous negative space; avoid clutter and caricature.
- Lakshmi Tea Stall is a tiny permanent shopfront recess in an old bazaar wall, never a café or large roadside cart.

## Production asset groups
1. **Environment:** tapri exterior/interior cutaway, Nukkad Chowk, Purana Bazaar, College Gali, Station Road, Purani Basti and Naya Maidan.
2. **Characters:** nine core characters and supporting cast; full-body silhouette, neutral pose, three to five expressions, two to three action poses.
3. **Objects and food:** kettle, stove, pans, steel glasses, tea tins, jars, ledgers, hand-painted boards, samosas, bread, eggs and ingredients.
4. **UI:** paper textures, buttons, tabs, cards, progress markers, map pins, diary motifs and campaign illustrations.
5. **Animation:** steam, pouring chai, stove flame, customers, street movement, rain, puddles, awning and light changes.

## Source-to-game pipeline
- Create editable layered source files in Krita, Photoshop or Procreate.
- Export environment plates as WebP and character/object sprites as transparent PNG.
- Build Phaser texture atlases with frame metadata and consistent pivots.
- Maintain a sprite manifest with asset ID, source file, export size, anchor, animation frames, license and status.
- Keep art assets separate from React interface code; Phaser loads atlases by scene.

## Current art status
The home page now uses original, hand-authored SVG scene and character art (`public/assets/gulabganj-stall.svg` and `public/assets/gulabganj-characters.svg`) composed for the locked tiny shopfront. The same assets run in Phaser with responsive idle motion, kettle steam, warm dust, sun glow, campaign rain, dusk grading and tap ripples. Earlier generated studies remain in the local `docs/art-source/` design archive and are excluded from the public source repository and runtime. This authored vector pass establishes the composition; the locked final art direction remains hand-painted 2D storybook art and still needs human art-direction and cultural review. The other locations, cast, food/props, expressive poses and soundscape are open.
