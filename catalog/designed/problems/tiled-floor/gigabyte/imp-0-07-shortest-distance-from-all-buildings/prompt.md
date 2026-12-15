# Shortest Distance from All Buildings — memory room

> Hard · Graphs / Reference problems · pattern: BFS from each building · O(B·m·n)
> Folder: `problems/tiled-floor/gigabyte/imp-0-07-shortest-distance-from-all-buildings/` · legacy plate: `memory-scenes/problems/graphs/imp-0-07-shortest-distance-from-all-buildings.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n grid where 0 is empty land, 1 is a building and 2 is an obstacle, return the smallest total number of 4-directional steps through empty land from one empty cell to every building, or −1 if no empty cell can reach all buildings.
- **Idea:** BFS from each building outward, accumulating distances to empty cells.
- **Recipe:** BFS from each building; BFS from each building outward, accumulating distances to empty cells
- **Tags:** graph, bfs, grid · **Shared code:** dequeue, enqueue, grid-dims, in-bounds, grid-dirs

## The turn (five words)
**reached by all, total smallest**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-0-07-shortest-distance-from-all-buildings",
  "setting": "tiled-floor",
  "kit": "gigabyte",
  "settingLine": "Cool tiled cellar with the published three-row, five-column grid raised as one countable floor board.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Standing beside the grid, showing the separate BFS distances 3, 3, and 1 adding to 7 at the center empty tile.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly plate forward, claws spread on the tiles, rings spreading."
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "beside the grid, gesturing at the center measuring cup and its sum of seven",
    "face": "Wonder — brows up, mouth open in a small round o, shoulders raised, hands spread toward the winning cup"
  },
  "null_marker": null,
  "data": "Published Example 1 is exactly 3×5: top row [1,0,2,0,1], middle [0,0,0,0,0], bottom [0,0,1,0,0]. Buildings are at (0,0),(0,4),(2,2); sole obstacle at (0,2). The empty cell (1,2) has distances 3+3+1=7 and is the minimum total; output 7.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "one highlighted measuring cup on empty tile (1,2) shows the three building distances 3+3+1=7"
    },
    {
      "name": "visited",
      "where": "three separate BFS walks start at the three building crates and traverse only empty 0 tiles, avoiding obstacle 2"
    }
  ],
  "props": [
    {
      "id": "skirting-bounds",
      "where": "the checkerboard stops a hand's width short of every wall behind a plain wooden skirting strip"
    }
  ],
  "turn": "reached by all, total smallest",
  "oddity": "The center empty tile's measuring cup fills itself in three steps of 3, 3, and 1, then glows with total 7.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Even cool wash from beside the door, damp air, faint steam rising off the crate tops.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(B·m·n)"
  },
  "trap": "One combined sweep out from all buildings at once, which hides the cells some building can never reach.",
  "probe": {
    "room": "the tiled cellar with an exact three-by-five example grid",
    "who": "Gigabyte and Dex point to the center empty tile between three building crates",
    "impossible": "one measuring cup adds 3+3+1 and shines with total 7",
    "means": "run BFS separately from all three buildings, sum distances on empty tiles, and choose empty cell (1,2) with minimum total 7"
  },
  "notes": "The board exactly matches published Example 1. Its three 1 cells are buildings, its sole 2 is an obstacle, and every other tile is 0 empty land. The winning empty tile (1,2) is reachable in 3, 3, and 1 steps from the three buildings, totaling 7. All empty tiles are reachable in this example, so no cup empties for a missing reach. Three BFS runs over a 3×5 grid give O(B·m·n)."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`skirting-bounds`](../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_388 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Cool tiled cellar with the published three-row, five-column grid raised as one countable floor board.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Standing beside the grid, showing the separate BFS distances 3, 3, and 1 adding to 7 at the center empty tile.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly plate forward, claws spread on the tiles, rings spreading.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — beside the grid, gesturing at the center measuring cup and its sum of seven; Wonder — brows up, mouth open in a small round o, shoulders raised, hands spread toward the winning cup

[MODIFIERS] running total or prefix accumulation: one highlighted measuring cup on empty tile (1,2) shows the three building distances 3+3+1=7 · visited: three separate BFS walks start at the three building crates and traverse only empty 0 tiles, avoiding obstacle 2 · skirting-bounds: the checkerboard stops a hand's width short of every wall behind a plain wooden skirting strip

[DATA] Published Example 1 is exactly 3×5: top row [1,0,2,0,1], middle [0,0,0,0,0], bottom [0,0,1,0,0]. Buildings are at (0,0),(0,4),(2,2); sole obstacle at (0,2). The empty cell (1,2) has distances 3+3+1=7 and is the minimum total; output 7.

[ODDITY] The center empty tile's measuring cup fills itself in three steps of 3, 3, and 1, then glows with total 7.

[TONE] steady craft, subtle: Even cool wash from beside the door, damp air, faint steam rising off the crate tops. Only DEX reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (One combined sweep out from all buildings at once, which hides the cells some building can never reach.)
```

## Recall probe (§15)
1. **Which room?** the tiled cellar with an exact three-by-five example grid
2. **Who is in it, doing what?** Gigabyte and Dex point to the center empty tile between three building crates
3. **What is impossible?** one measuring cup adds 3+3+1 and shines with total 7
4. **What does it mean?** run BFS separately from all three buildings, sum distances on empty tiles, and choose empty cell (1,2) with minimum total 7

## Encoder notes
The board exactly matches published Example 1. Its three 1 cells are buildings, its sole 2 is an obstacle, and every other tile is 0 empty land. The winning empty tile (1,2) is reachable in 3, 3, and 1 steps from the three buildings, totaling 7. All empty tiles are reachable in this example, so no cup empties for a missing reach. Three BFS runs over a 3×5 grid give O(B·m·n).
