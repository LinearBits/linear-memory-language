# Diagonal Traverse — memory room

> Hard · Matrices / Matrices · pattern: Simulation · O(m·n)
> Folder: `problems/tiled-floor/tile-march/prep-matrices-diagonal-traverse/` · legacy plate: `memory-scenes/problems/matrices/diagonal-traverse.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n matrix, return all of its elements in zigzag diagonal order: take the anti-diagonals i + j = 0, 1, 2 and onward in turn, reading even-numbered ones from bottom-left to top-right and odd-numbered ones from top-right to bottom-left.
- **Idea:** Move a cursor alternately up-right and down-left, switching direction and entering the next diagonal whenever it reaches a border.
- **Recipe:** alternate up-right and down-left movement; at each border, step into the next diagonal and flip direction
- **Tags:** grid, simulation · **Shared code:** guard-empty, grid-dims

## The turn (five words)
**At the wall, reverse diagonal.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-diagonal-traverse",
  "setting": "tiled-floor",
  "kit": "tile-march",
  "settingLine": "Nine-tile floor with diagonal bands and a numbered output ribbon.",
  "anchor": {
    "owner": null,
    "beacon": "tile-march",
    "performer": null,
    "action": "Visit cells by diagonal index and alternate the direction of each band.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "ness",
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The exact 3x3 grid 1 2 3 / 4 5 6 / 7 8 9 traverses diagonals as 1; 2,4; 7,5,3; 6,8; 9.",
  "modifiers": [],
  "props": [],
  "turn": "At the wall, reverse diagonal.",
  "oddity": "The output ribbon makes the alternating diagonal order visible against the unchanged grid.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Bucket every diagonal by i plus j and reverse the odd ones — a second pass and a whole board of storage two turn rules replace.",
  "probe": {
    "room": "Nine-tile floor with diagonal bands and a numbered output ribbon.",
    "who": "Visit cells by diagonal index and alternate the direction of each band.",
    "impossible": "The output ribbon makes the alternating diagonal order visible against the unchanged grid.",
    "means": "group by row plus column, reverse alternate diagonals, concatenate"
  },
  "notes": "Worked-example audit: The reviewed views show all nine original cells and the exact nine-value output."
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

_225 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Nine-tile floor with diagonal bands and a numbered output ribbon.

[BEACON:tile-march] a bold checkerboard floor; tiles behind the walker flipped to the opposite shade with a crisp boundary at the trailing heel, tiles ahead untouched; mid-stride — Visit cells by diagonal index and alternate the direction of each band.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] The exact 3x3 grid 1 2 3 / 4 5 6 / 7 8 9 traverses diagonals as 1; 2,4; 7,5,3; 6,8; 9.

[ODDITY] The output ribbon makes the alternating diagonal order visible against the unchanged grid.

[TONE] comic chaos, theatrical: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Bucket every diagonal by i plus j and reverse the odd ones — a second pass and a whole board of storage two turn rules replace.)
```

## Recall probe (§15)
1. **Which room?** Nine-tile floor with diagonal bands and a numbered output ribbon.
2. **Who is in it, doing what?** Visit cells by diagonal index and alternate the direction of each band.
3. **What is impossible?** The output ribbon makes the alternating diagonal order visible against the unchanged grid.
4. **What does it mean?** group by row plus column, reverse alternate diagonals, concatenate

## Encoder notes
Worked-example audit: The reviewed views show all nine original cells and the exact nine-value output.
