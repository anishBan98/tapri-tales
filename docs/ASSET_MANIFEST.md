# Asset Manifest

All entries below are planned production assets unless marked `block-in`.

| Asset ID | Group | Format | Status | Notes |
|---|---|---|---|---|
| `env/lakshmi/exterior` | Environment | Hand-authored SVG | integrated prototype | Original custom vector scene at `public/assets/gulabganj-stall.svg`; built for the tiny recessed shopfront, period palette, and Phaser weather/light effects. Needs human art-direction and cultural review before final paint. |
| `char/aman-raghu/scene` | Character | Hand-authored SVG | integrated prototype | Original scene layer at `public/assets/gulabganj-characters.svg`, composed for this stall rather than a stock portrait treatment. Separate expressions, poses and atlases remain planned. |
| `concept/ai-art-study` | Reference only | PNG source | local archive only | Early generated exploration is retained in the local `docs/art-source/` design archive; it is excluded from runtime and the public source repository. |
| `env/gulabganj/map` | Environment | Hand-painted JPEG + location pins | integrated prototype | `public/assets/gulabganj-board-map-v3.jpg`; six aligned neighborhoods and winding lanes in a block-print board frame. |
| `env/lakshmi/story-doors` | Environment / transition | Transparent PNG | integrated prototype | `public/assets/gulabganj-story-doors.png`; paired painted timber shutters with hand-painted borders, forged iron straps, ring latch and visible nail heads, animated as the board reveal. |
| `char/aman/pawn` | Character / game piece | Transparent PNG | integrated prototype | `public/assets/aman-pawn-v1.png`; original illustrated piece animated between board locations. |
| `char/neighbors/portraits` | Character | JPEG portraits | integrated prototype | `public/assets/portrait-*.jpg`; six original painted busts used by the location action panel. |
| `char/aman/neutral` | Character | Transparent PNG atlas | planned | Full expression and action atlas; no avatar creator at launch. |
| `char/raghu-kaka/expressions` | Character | Transparent PNG atlas | planned | Warm, measured, expressive eyes and posture. |
| `char/sushila-kaki/expressions` | Character | Transparent PNG atlas | planned | Practical, brisk, quietly caring. |
| `char/bunty/expressions` | Character | Transparent PNG atlas | planned | Youthful energy, cricket cues without caricature. |
| `char/gudiya/expressions` | Character | Transparent PNG atlas | planned | Creative, independent, visually distinct silhouette. |
| `char/mishra-dada/expressions` | Character | Transparent PNG atlas | planned | Retired teacher, deliberate posture. |
| `char/gupta-ji/expressions` | Character | Transparent PNG atlas | planned | Supplier, commercially sharp and composed. |
| `char/kamla-mausi/expressions` | Character | Transparent PNG atlas | planned | Snack vendor, energetic and confident. |
| `char/chhotu-lal/expressions` | Character | Transparent PNG atlas | planned | Rival seller, confident competitive stance. |
| `char/salim-bhai/expressions` | Character | Transparent PNG atlas | planned | Auto driver, relaxed and perceptive. |
| `food/samosa/fresh` | Food | Transparent PNG | planned | Core product, initial supplier Kamla Mausi. |
| `food/chai/glass` | Food | Transparent PNG | planned | Cutting/kadak/masala/adrak variants. |
| `prop/kettle/aluminium` | Prop | Transparent PNG | planned | Distinct period-appropriate aluminium kettle. |
| `prop/ledger/handwritten` | Prop | Transparent PNG | planned | 2001 handwritten ledger. |
| `fx/chai/steam` | Effects | Sprite sheet | planned | Looping low-intensity steam. |
| `fx/weather/monsoon` | Effects | Particle system | planned | Rain, puddles and awning movement. |

Naming convention: `group/subject/variant`. Every delivered asset must record source, dimensions, anchor, frame metadata, license and status.
