# Nearest bikes — memory room

> Hard · Matrices / Matrices · pattern: Nearest pair by Manhattan distance · O(m·n + W·B)
> Folder: `problems/tiled-floor/magnifying-glass/prep-matrices-nearest-bikes/` · legacy plate: `memory-scenes/problems/matrices/nearest-bikes.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a grid of row strings where 'Y' marks a worker, 'X' marks a bike and '.' is an empty cell (with at least one worker and one bike), return the smallest Manhattan distance |Δrow| + |Δcolumn| between any worker and any bike.
- **Idea:** Minimum Manhattan distance over every worker-bike pair.
- **Recipe:** collect X/Y cells; best=min |dr|+|dc|
- **Equation:** best = min | dr|+|dc|
- **Tags:** grid · **Shared code:** guard-empty, dequeue, enqueue, grid-dims, in-bounds

## The turn (five words)
**Rows plus columns, no diagonals.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-nearest-bikes",
  "setting": "tiled-floor",
  "kit": "magnifying-glass",
  "settingLine": "Tiled floor with a person and two equally near bikes.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": null,
    "action": "Measure orthogonal steps to each bike and retain the minimum distance.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "prof-quest",
    "leo"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Y is at (1,1), bikes X at (2,3) and (3,0). Both Manhattan distances are 3, so the minimum is 3.",
  "modifiers": [],
  "props": [],
  "turn": "Rows plus columns, no diagonals.",
  "oddity": "Two separate three-step routes make the tie visible on the exact four-by-four board.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Send a wavefront out from every worker — a whole search per person when the answer is one subtraction per pair.",
  "probe": {
    "room": "Tiled floor with a person and two equally near bikes.",
    "who": "Measure orthogonal steps to each bike and retain the minimum distance.",
    "impossible": "Two separate three-step routes make the tie visible on the exact four-by-four board.",
    "means": "evaluate row distance plus column distance for each X and take the minimum"
  },
  "notes": "Worked-example audit: The reviewed views preserve the exact Y and X positions and show two distance-three routes."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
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

[SETTING] Tiled floor with a person and two equally near bikes.

[BEACON:magnifying-glass] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Measure orthogonal steps to each bike and retain the minimum distance.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Y is at (1,1), bikes X at (2,3) and (3,0). Both Manhattan distances are 3, so the minimum is 3.

[ODDITY] Two separate three-step routes make the tie visible on the exact four-by-four board.

[TONE] quiet suspense, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Send a wavefront out from every worker — a whole search per person when the answer is one subtraction per pair.)
```

## Recall probe (§15)
1. **Which room?** Tiled floor with a person and two equally near bikes.
2. **Who is in it, doing what?** Measure orthogonal steps to each bike and retain the minimum distance.
3. **What is impossible?** Two separate three-step routes make the tie visible on the exact four-by-four board.
4. **What does it mean?** evaluate row distance plus column distance for each X and take the minimum

## Encoder notes
Worked-example audit: The reviewed views preserve the exact Y and X positions and show two distance-three routes.
