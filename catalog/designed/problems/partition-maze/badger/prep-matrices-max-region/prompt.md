# Max region — memory room

> Hard · Matrices / Matrices · pattern: 8-direction DFS region size · O(m·n)
> Folder: `problems/partition-maze/badger/prep-matrices-max-region/` · legacy plate: `memory-scenes/problems/matrices/max-region.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n binary matrix mat, return the number of cells in its largest region of 1s, where two 1s are in the same region if they touch horizontally, vertically or diagonally; return 0 if there is no 1.
- **Idea:** Flood fill including diagonals; track the largest component.
- **Recipe:** 8 neighbors; area=1+sum(dfs); keep max
- **Equation:** area = 1 + sum(dfs)
- **Tags:** grid, dfs · **Shared code:** guard-empty, dequeue, enqueue, running-best, grid-dims, in-bounds, grid-dirs

## The turn (five words)
**Diagonal corners join one region.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-max-region",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "Partition maze with a six-cell eight-connected green region.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Flood all eight neighboring directions to size each region.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Rows are 1100 / 0110 / 0010 / 1001. Six connected ones occupy (0,0),(0,1),(1,1),(1,2),(2,2),(3,3); (3,0) is isolated.",
  "modifiers": [],
  "props": [],
  "turn": "Diagonal corners join one region.",
  "oddity": "The diagonal connection from (2,2) to (3,3) makes the large region size six.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Count only the four side neighbours — the diagonal corner tiles belong to the same region.",
  "probe": {
    "room": "Partition maze with a six-cell eight-connected green region.",
    "who": "Flood all eight neighboring directions to size each region.",
    "impossible": "The diagonal connection from (2,2) to (3,3) makes the large region size six.",
    "means": "mark every visited one through eight-neighbor DFS and take the largest component size"
  },
  "notes": "Worked-example audit: The reviewed views show all sixteen original bits and correctly count six green cells."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_216 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Partition maze with a six-cell eight-connected green region.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Flood all eight neighboring directions to size each region.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Rows are 1100 / 0110 / 0010 / 1001. Six connected ones occupy (0,0),(0,1),(1,1),(1,2),(2,2),(3,3); (3,0) is isolated.

[ODDITY] The diagonal connection from (2,2) to (3,3) makes the large region size six.

[TONE] hushed wonder, theatrical: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Count only the four side neighbours — the diagonal corner tiles belong to the same region.)
```

## Recall probe (§15)
1. **Which room?** Partition maze with a six-cell eight-connected green region.
2. **Who is in it, doing what?** Flood all eight neighboring directions to size each region.
3. **What is impossible?** The diagonal connection from (2,2) to (3,3) makes the large region size six.
4. **What does it mean?** mark every visited one through eight-neighbor DFS and take the largest component size

## Encoder notes
Worked-example audit: The reviewed views show all sixteen original bits and correctly count six green cells.
