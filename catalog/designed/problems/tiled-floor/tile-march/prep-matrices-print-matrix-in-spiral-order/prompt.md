# Print matrix in spiral order — memory room

> Hard · Matrices / Matrices · pattern: Spiral four-boundary shrink · O(m·n)
> Folder: `problems/tiled-floor/tile-march/prep-matrices-print-matrix-in-spiral-order/` · legacy plate: `memory-scenes/problems/matrices/print-matrix-in-spiral-order.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n integer matrix mat, return all of its elements in clockwise spiral order, starting at the top-left cell and heading right.
- **Idea:** Peel top row, right col, bottom row, left col; shrink the four bounds.
- **Recipe:** loop while bounds valid; shrink startR/endR/startC/endC each lap
- **Tags:** grid · **Shared code:** guard-empty, grid-dims, in-bounds

## The turn (five words)
**Peel a ring, shrink bounds.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-print-matrix-in-spiral-order",
  "setting": "tiled-floor",
  "kit": "tile-march",
  "settingLine": "Nine-tile floor with clockwise perimeter arrows and a center finish.",
  "anchor": {
    "owner": null,
    "beacon": "tile-march",
    "performer": null,
    "action": "Peel the top, right, bottom, and left boundaries, then take the center.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "link",
    "ben"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Rows are 1 2 3 / 4 5 6 / 7 8 9. The clockwise spiral visits 1,2,3,6,9,8,7,4,5.",
  "modifiers": [],
  "props": [],
  "turn": "Peel a ring, shrink bounds.",
  "oddity": "The perimeter wraps once around the single remaining center tile 5.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Recurse on the inner submatrix with a fresh copy each lap — four indices peel it in place.",
  "probe": {
    "room": "Nine-tile floor with clockwise perimeter arrows and a center finish.",
    "who": "Peel the top, right, bottom, and left boundaries, then take the center.",
    "impossible": "The perimeter wraps once around the single remaining center tile 5.",
    "means": "shrink four bounds after each directed edge of the spiral"
  },
  "notes": "Worked-example audit: The reviewed views preserve exact grid positions and all nine output entries in spiral order."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`tile-march`](../../../../assets/beacons/tile-march/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_210 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Nine-tile floor with clockwise perimeter arrows and a center finish.

[BEACON:tile-march] a bold checkerboard floor; tiles behind the walker flipped to the opposite shade with a crisp boundary at the trailing heel, tiles ahead untouched; mid-stride — Peel the top, right, bottom, and left boundaries, then take the center.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Rows are 1 2 3 / 4 5 6 / 7 8 9. The clockwise spiral visits 1,2,3,6,9,8,7,4,5.

[ODDITY] The perimeter wraps once around the single remaining center tile 5.

[TONE] steady craft, subtle: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recurse on the inner submatrix with a fresh copy each lap — four indices peel it in place.)
```

## Recall probe (§15)
1. **Which room?** Nine-tile floor with clockwise perimeter arrows and a center finish.
2. **Who is in it, doing what?** Peel the top, right, bottom, and left boundaries, then take the center.
3. **What is impossible?** The perimeter wraps once around the single remaining center tile 5.
4. **What does it mean?** shrink four bounds after each directed edge of the spiral

## Encoder notes
Worked-example audit: The reviewed views preserve exact grid positions and all nine output entries in spiral order.
