# Tapri Tales — Art Direction and Asset Pipeline

## Locked art direction
- Nostalgic, hand-painted 2D Indian storybook illustration.
- Gulabganj is a coherent North Indian bazaar town in 2001.
- A tactile board-game language rooted in Gulabganj: antique ivory stock, indigo ink, vermilion seals, brass rules, block-print borders and hand-lettered shop signs.
- The map is the hero surface during the bazaar phase. Story sits left, the largest possible neighborhood board sits center, and location actions / daily choices sit right.
- Use custom Yatra One display lettering, Mukta for readable UI, and Kalam for diary asides.
- Detailed painted landmarks stay readable under small game pieces; motifs frame the story and never obscure the board.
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
The runtime combines hand-painted original scene illustrations, a new top-down Gulabganj board, an illustrated Aman pawn, and portrait art for six recurring neighbors. The board image is aligned to the six named locations and carries its own block-print frame; CSS adds a restrained ticket / jaali motif to the interface. Local display fonts are bundled. Phaser retains steam, ambient light and weather motion for the stall. These are integrated visual prototypes that need human art-direction and cultural review before a final art lock. Full character pose/expression sets, additional location scenes, food and prop atlases, and the soundscape remain open.
