# Longest Line of Consecutive One in Matrix — memory room

> Hard · Matrices / Matrices · pattern: 4-direction DP · O(m·n)
> Folder: `problems/tiled-floor/big-head/prep-matrices-longest-line-of-consecutive-one-in-matrix/` · legacy plate: `memory-scenes/problems/matrices/longest-line-of-consecutive-one-in-matrix.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n binary matrix mat, return the length of the longest line of consecutive 1s, where a line may run horizontally, vertically, diagonally or anti-diagonally; return 0 if the matrix has no 1.
- **Idea:** For every 1, update horizontal, vertical, diagonal, and anti-diagonal run lengths using the current and previous DP rows.
- **Recipe:** for each 1, extend horizontal, vertical, diagonal, and anti-diagonal DP counts and keep the maximum
- **Tags:** grid · **Shared code:** guard-empty, running-best, grid-dims

## The turn (five words)
**Four counts, from four neighbours.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-longest-line-of-consecutive-one-in-matrix",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "Tiled-floor 3x4 grid with a highlighted diagonal of three ones.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": null,
    "action": "Track horizontal, vertical, and both diagonal one-run lengths by cell.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "dex",
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Rows are 0 1 1 0 / 0 1 1 0 / 0 0 0 1. The diagonal (0,1),(1,2),(2,3) has length 3.",
  "modifiers": [],
  "props": [],
  "turn": "Four counts, from four neighbours.",
  "oddity": "The longest diagonal crosses three exact one cells and is longer than the other shown runs.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Re-scan four whole lines out of every 1 on the board, when each cell's four counts follow straight from its neighbours' counts.",
  "probe": {
    "room": "Tiled-floor 3x4 grid with a highlighted diagonal of three ones.",
    "who": "Track horizontal, vertical, and both diagonal one-run lengths by cell.",
    "impossible": "The longest diagonal crosses three exact one cells and is longer than the other shown runs.",
    "means": "update four directional run lengths and return their maximum"
  },
  "notes": "Worked-example audit: The reviewed views show the exact twelve-cell grid and diagonal length 3."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) (furniture)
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

[SETTING] Tiled-floor 3x4 grid with a highlighted diagonal of three ones.

[BEACON:big-head] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Track horizontal, vertical, and both diagonal one-run lengths by cell.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Rows are 0 1 1 0 / 0 1 1 0 / 0 0 0 1. The diagonal (0,1),(1,2),(2,3) has length 3.

[ODDITY] The longest diagonal crosses three exact one cells and is longer than the other shown runs.

[TONE] steady craft, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Re-scan four whole lines out of every 1 on the board, when each cell's four counts follow straight from its neighbours' counts.)
```

## Recall probe (§15)
1. **Which room?** Tiled-floor 3x4 grid with a highlighted diagonal of three ones.
2. **Who is in it, doing what?** Track horizontal, vertical, and both diagonal one-run lengths by cell.
3. **What is impossible?** The longest diagonal crosses three exact one cells and is longer than the other shown runs.
4. **What does it mean?** update four directional run lengths and return their maximum

## Encoder notes
Worked-example audit: The reviewed views show the exact twelve-cell grid and diagonal length 3.
