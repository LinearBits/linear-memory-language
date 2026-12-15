# Search a 2D Matrix II — memory room

> Medium · Matrices / Matrices · pattern: Staircase Search · O(m+n)
> Folder: `problems/tiled-floor/long-arms/prep-matrices-search-a-2d-matrix-ii/` · legacy plate: `memory-scenes/problems/matrices/search-a-2d-matrix-ii.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n integer matrix whose rows are sorted ascending left to right and whose columns are sorted ascending top to bottom, and an integer target, return true if target occurs in the matrix, otherwise false.
- **Idea:** Start at the top-right cell: move left when the value is too large and down when it is too small.
- **Recipe:** searches sorted matrix using staircase from top-right
- **Tags:** grid · **Shared code:** guard-empty, window-slide, binary-search-init, binary-search-mid, grid-dims

## The turn (five words)
**From the corner, eliminate lines.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-search-a-2d-matrix-ii",
  "setting": "tiled-floor",
  "kit": "long-arms",
  "settingLine": "Tiled-floor sorted matrix with a four-comparison stair path.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": null,
    "action": "Eliminate a column or row after each comparison while retaining sortedness.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "tya",
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Start top right at 11; 11>5 move left to 7; 7>5 move left to 4; 4<5 move down to 5 and succeed.",
  "modifiers": [],
  "props": [],
  "turn": "From the corner, eliminate lines.",
  "oddity": "The path makes the top-right 11 to target 5 staircase exact.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m+n)"
  },
  "trap": "Binary-search every row separately — one walk in from the corner costs m plus n, not m log n.",
  "probe": {
    "room": "Tiled-floor sorted matrix with a four-comparison stair path.",
    "who": "Eliminate a column or row after each comparison while retaining sortedness.",
    "impossible": "The path makes the top-right 11 to target 5 staircase exact.",
    "means": "move left when value exceeds target and down when value is smaller"
  },
  "notes": "Worked-example audit: A draft used decimal-looking step labels and was rejected. The approved views preserve all sixteen digits and the 11,7,4,5 path."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_218 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Tiled-floor sorted matrix with a four-comparison stair path.

[BEACON:long-arms] arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one hand flat on each end object; torso and legs canon; span wider than the figure is tall — Eliminate a column or row after each comparison while retaining sortedness.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Start top right at 11; 11>5 move left to 7; 7>5 move left to 4; 4<5 move down to 5 and succeed.

[ODDITY] The path makes the top-right 11 to target 5 staircase exact.

[TONE] quiet suspense, subtle: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Binary-search every row separately — one walk in from the corner costs m plus n, not m log n.)
```

## Recall probe (§15)
1. **Which room?** Tiled-floor sorted matrix with a four-comparison stair path.
2. **Who is in it, doing what?** Eliminate a column or row after each comparison while retaining sortedness.
3. **What is impossible?** The path makes the top-right 11 to target 5 staircase exact.
4. **What does it mean?** move left when value exceeds target and down when value is smaller

## Encoder notes
Worked-example audit: A draft used decimal-looking step labels and was rejected. The approved views preserve all sixteen digits and the 11,7,4,5 path.
