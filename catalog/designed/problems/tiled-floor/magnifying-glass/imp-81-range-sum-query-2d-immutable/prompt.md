# Range Sum Query 2D - Immutable — memory room

> Medium · Dynamic Programming / Reference problems · pattern: 2D prefix sum / range query · O(m*n) build, O(1) query
> Folder: `problems/tiled-floor/magnifying-glass/imp-81-range-sum-query-2d-immutable/` · legacy plate: `memory-scenes/problems/dynamic-programming/range-sum-query-2d-immutable.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n integer matrix that never changes and a query (row1, col1, row2, col2) with row1 ≤ row2 and col1 ≤ col2, return the sum of the cells in the inclusive rectangle from (row1, col1) to (row2, col2); preprocessing should make each such query O(1).
- **Idea:** Cumulative table; query a rectangle by inclusion-exclusion.
- **Recipe:** 2D prefix sum / range query; Cumulative table; query a rectangle by inclusion-exclusion
- **Tags:** dynamic-programming, grid · **Shared code:** prefix-sum, grid-dims

## The turn (five words)
**Four corners answer any rectangle**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-81-range-sum-query-2d-immutable",
  "setting": "tiled-floor",
  "kit": "magnifying-glass",
  "settingLine": "A tiled floor room, bold checkerboard wall to wall, a wooden skirting strip framing the whole board.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Dinner-plate lens centered over the upper-right selected chip 3 inside the glowing query rectangle, brush paused in the other hand.",
    "face": "Flustered scramble — knees bent, brows up, mouth open, goggles slid down, both hands steadying the nudged lens over the sliding chips"
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The three-by-four matrix reads [3,0,1,4], [5,6,3,2], [1,2,0,1]. The query rectangle spans rows 1-2, columns 1-2 and contains 6,3,2,0, summing to 11.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "a graduated jar standing on each tile, filled with everything above and left of that cell"
    }
  ],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "every stored cell is a palm-sized chip in the floor's own checker pattern"
    },
    {
      "id": "skirting-bounds",
      "where": "the wooden skirting strip round the board — the padded zero row and column the table is built on"
    }
  ],
  "turn": "Four corners answer any rectangle",
  "oddity": "A golden boundary lights up only the four queried matrix cells 6, 3, 2, 0 and an answer plaque glows 11.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash raking in from beside and above the doorway, still air, dust motes standing over the tiles",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n) build, O(1) query"
  },
  "trap": "Add up every cell inside the rectangle on each query — the nested loop the cumulative table exists to delete.",
  "probe": {
    "room": "the checkerboard tiled floor with a skirting strip round it",
    "who": "a white-haired explorer with a dinner-plate lens over one corner chip",
    "impossible": "a golden 2-by-2 boundary igniting around exactly 6, 3, 2, 0 while a plaque lights to 11",
    "means": "build a cumulative table once, then any rectangle is one plus minus minus plus of four corners"
  },
  "notes": "Zero technique rules fire — prefix accumulation is a modifier and Badger's prefix mode is retired — so rule 3 applies: the grid furniture is the star under the magnifying glass, the structure's operation frozen under the lens. Not a design-course problem, so no open machine. Quest cast by personality (the sanctioned default) and he is unused by either neighbour. magnifying-glass is not a state beacon and the chips nudge the glass, so direct contact puts the reaction on Quest himself and no witness is needed — solo cast, well under cap."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`checker-chip-state`](../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Prop: [`skirting-bounds`](../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_325 words after the style block, budget 340 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A tiled floor room, bold checkerboard wall to wall, a wooden skirting strip framing the whole board.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Dinner-plate lens centered over the upper-right selected chip 3 inside the glowing query rectangle, brush paused in the other hand.; Flustered scramble — knees bent, brows up.

[MODIFIERS] running total or prefix accumulation: a graduated jar standing on each tile, filled with everything above and left of that cell · checker-chip-state: every stored cell is a palm-sized chip in the floor's own checker pattern · skirting-bounds: the wooden skirting strip round the board — the padded zero row and column the table is built on

[DATA] The three-by-four matrix reads [3,0,1,4], [5,6,3,2], [1,2,0,1]. The query rectangle spans rows 1-2, columns 1-2 and contains 6,3,2,0, summing to 11.

[ODDITY] A golden boundary lights up only the four queried matrix cells 6, 3, 2, 0 and an answer plaque glows 11.

[TONE] steady craft, subtle: Warm even wash raking in from beside and above the doorway, still air, dust motes standing over the tiles.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Add up every cell inside the rectangle on each query — the nested loop the cumulative table exists to delete.)
```

## Recall probe (§15)
1. **Which room?** the checkerboard tiled floor with a skirting strip round it
2. **Who is in it, doing what?** a white-haired explorer with a dinner-plate lens over one corner chip
3. **What is impossible?** a golden 2-by-2 boundary igniting around exactly 6, 3, 2, 0 while a plaque lights to 11
4. **What does it mean?** build a cumulative table once, then any rectangle is one plus minus minus plus of four corners

## Encoder notes
Zero technique rules fire — prefix accumulation is a modifier and Badger's prefix mode is retired — so rule 3 applies: the grid furniture is the star under the magnifying glass, the structure's operation frozen under the lens. Not a design-course problem, so no open machine. Quest cast by personality (the sanctioned default) and he is unused by either neighbour. magnifying-glass is not a state beacon and the chips nudge the glass, so direct contact puts the reaction on Quest himself and no witness is needed — solo cast, well under cap.
