# Longest increasing path — memory room

> Hard · Matrices / Matrices · pattern: DFS + memo longest increasing path · O(m·n)
> Folder: `problems/partition-maze/big-head/prep-matrices-longest-increasing-path/` · legacy plate: `memory-scenes/problems/matrices/longest-increasing-path.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n integer matrix mat, return the length of the longest path whose values strictly increase, where each step moves to the cell directly above, below, left or right (no diagonal moves, no wrap-around).
- **Idea:** DFS only to strictly larger neighbors, caching each cell's best.
- **Recipe:** memo[i][j]=1+max(dfs over greater neighbors)
- **Tags:** grid, dfs · **Shared code:** dequeue, enqueue, grid-dims

## The turn (five words)
**Each cell remembers its best.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-longest-increasing-path",
  "setting": "partition-maze",
  "kit": "big-head",
  "settingLine": "Partition maze with a four-cell strictly increasing route.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": null,
    "action": "Memoize each cell’s best strictly increasing continuation.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "tya",
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Rows are 9 9 4 / 6 6 8 / 2 1 1. The orthogonal path 1 at (2,1) to 2 at (2,0) to 6 at (1,0) to 9 at (0,0) has length 4.",
  "modifiers": [],
  "props": [],
  "turn": "Each cell remembers its best.",
  "oddity": "The highlighted route uses four distinct values and no equal-value step.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Recompute the path from every start cell every time — exponential re-walking of answers the shelf of jars already holds.",
  "probe": {
    "room": "Partition maze with a four-cell strictly increasing route.",
    "who": "Memoize each cell’s best strictly increasing continuation.",
    "impossible": "The highlighted route uses four distinct values and no equal-value step.",
    "means": "DFS plus memoization returns one plus the best larger-neighbor path"
  },
  "notes": "Worked-example audit: The reviewed views preserve all nine values and the valid length-four route."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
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

[SETTING] Partition maze with a four-cell strictly increasing route.

[BEACON:big-head] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Memoize each cell’s best strictly increasing continuation.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Rows are 9 9 4 / 6 6 8 / 2 1 1. The orthogonal path 1 at (2,1) to 2 at (2,0) to 6 at (1,0) to 9 at (0,0) has length 4.

[ODDITY] The highlighted route uses four distinct values and no equal-value step.

[TONE] hushed wonder, theatrical: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recompute the path from every start cell every time — exponential re-walking of answers the shelf of jars already holds.)
```

## Recall probe (§15)
1. **Which room?** Partition maze with a four-cell strictly increasing route.
2. **Who is in it, doing what?** Memoize each cell’s best strictly increasing continuation.
3. **What is impossible?** The highlighted route uses four distinct values and no equal-value step.
4. **What does it mean?** DFS plus memoization returns one plus the best larger-neighbor path

## Encoder notes
Worked-example audit: The reviewed views preserve all nine values and the valid length-four route.
