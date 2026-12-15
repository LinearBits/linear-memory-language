# Battleships in a Board — memory room

> Medium · Matrices / Matrices · pattern: Single Pass · O(m·n)
> Folder: `problems/tiled-floor/tile-march/prep-matrices-battleships-in-a-board/` · legacy plate: `memory-scenes/problems/matrices/battleships-in-a-board.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n board whose cells are 'X' (ship) or '.' (water), where every battleship is a straight 1 × k or k × 1 line of X cells and no two ships touch horizontally or vertically, return the number of battleships.
- **Idea:** Scan once and count an X only when no X is directly above or left, so each horizontal or vertical ship contributes exactly one cell.
- **Recipe:** counts ships by detecting top-left corners
- **Tags:** grid · **Shared code:** guard-empty, dequeue, enqueue, grid-dims, in-bounds

## The turn (five words)
**Only corners count as ships.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-battleships-in-a-board",
  "setting": "tiled-floor",
  "kit": "tile-march",
  "settingLine": "Tiled-floor naval board with one isolated X and one vertical three-cell ship.",
  "anchor": {
    "owner": null,
    "beacon": "tile-march",
    "performer": null,
    "action": "Count each ship once at its top-left starting cell, with no neighboring X above or left.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Rows are X..X, ...X, ...X. The X at (0,0) is one ship; (0,3),(1,3),(2,3) form the second ship.",
  "modifiers": [],
  "props": [],
  "turn": "Only corners count as ships.",
  "oddity": "The single X and vertical ship are spatially separated on the exact published board.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Flood-fill every X to count components — a visited grid and a whole traversal for something one corner test settles in place.",
  "probe": {
    "room": "Tiled-floor naval board with one isolated X and one vertical three-cell ship.",
    "who": "Count each ship once at its top-left starting cell, with no neighboring X above or left.",
    "impossible": "The single X and vertical ship are spatially separated on the exact published board.",
    "means": "count a ship only when the current X has no X above or to its left"
  },
  "notes": "Worked-example audit: The former board did not prove the example. Both reviewed views preserve the exact X positions and result 2."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`tile-march`](../../../../assets/beacons/tile-march/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_222 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Tiled-floor naval board with one isolated X and one vertical three-cell ship.

[BEACON:tile-march] a bold checkerboard floor; tiles behind the walker flipped to the opposite shade with a crisp boundary at the trailing heel, tiles ahead untouched; mid-stride — Count each ship once at its top-left starting cell, with no neighboring X above or left.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Rows are X..X, ...X, ...X. The X at (0,0) is one ship; (0,3),(1,3),(2,3) form the second ship.

[ODDITY] The single X and vertical ship are spatially separated on the exact published board.

[TONE] steady craft, subtle: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Flood-fill every X to count components — a visited grid and a whole traversal for something one corner test settles in place.)
```

## Recall probe (§15)
1. **Which room?** Tiled-floor naval board with one isolated X and one vertical three-cell ship.
2. **Who is in it, doing what?** Count each ship once at its top-left starting cell, with no neighboring X above or left.
3. **What is impossible?** The single X and vertical ship are spatially separated on the exact published board.
4. **What does it mean?** count a ship only when the current X has no X above or to its left

## Encoder notes
Worked-example audit: The former board did not prove the example. Both reviewed views preserve the exact X positions and result 2.
