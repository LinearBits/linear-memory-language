# Find path between cells — memory room

> Hard · Matrices / Matrices · pattern: Grid DFS pathfinding · O(m·n)
> Folder: `problems/partition-maze/badger/prep-matrices-find-path-between-cells/` · legacy plate: `memory-scenes/problems/matrices/find-path-between-cells.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n grid of 0s (open) and 1s (walls), a start cell (sx, sy) and a destination cell (dx, dy) given as (row, column), return any path of 4-adjacent open cells from the start to the destination as a list of [row, column] pairs including both ends, or null if no such path exists.
- **Idea:** DFS in 4 directions building a path, backtracking on dead ends.
- **Recipe:** append cell; dest -> true; else recurse; pop on failure
- **Tags:** grid, dfs · **Shared code:** guard-empty, dequeue, enqueue, grid-dims, grid-dirs

## The turn (five words)
**The path pops on failure.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-find-path-between-cells",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "Partition maze with a seven-cell orthogonal route through open zero tiles.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Walk only open 0 cells in four directions and mark visited positions.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "leo",
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Rows are 0010 / 1010 / 0000 / 0110. The route is (0,0),(0,1),(1,1),(2,1),(2,2),(2,3),(3,3).",
  "modifiers": [],
  "props": [],
  "turn": "The path pops on failure.",
  "oddity": "The route crosses seven cells and never enters a blocked 1 tile.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Walk the four directions without marking cells visited and the recursion simply steps back the way it came, forever.",
  "probe": {
    "room": "Partition maze with a seven-cell orthogonal route through open zero tiles.",
    "who": "Walk only open 0 cells in four directions and mark visited positions.",
    "impossible": "The route crosses seven cells and never enters a blocked 1 tile.",
    "means": "DFS or BFS over open orthogonal neighbors reaches the destination"
  },
  "notes": "Worked-example audit: The reviewed views show the exact grid and a valid seven-cell open path."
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

_220 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Partition maze with a seven-cell orthogonal route through open zero tiles.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Walk only open 0 cells in four directions and mark visited positions.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Rows are 0010 / 1010 / 0000 / 0110. The route is (0,0),(0,1),(1,1),(2,1),(2,2),(2,3),(3,3).

[ODDITY] The route crosses seven cells and never enters a blocked 1 tile.

[TONE] quiet suspense, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walk the four directions without marking cells visited and the recursion simply steps back the way it came, forever.)
```

## Recall probe (§15)
1. **Which room?** Partition maze with a seven-cell orthogonal route through open zero tiles.
2. **Who is in it, doing what?** Walk only open 0 cells in four directions and mark visited positions.
3. **What is impossible?** The route crosses seven cells and never enters a blocked 1 tile.
4. **What does it mean?** DFS or BFS over open orthogonal neighbors reaches the destination

## Encoder notes
Worked-example audit: The reviewed views show the exact grid and a valid seven-cell open path.
