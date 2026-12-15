# Shortest Path in a Grid with Obstacles Elimination — memory room

> Hard · Graphs / Reference problems · pattern: BFS with (r,c,remaining) state · O(m·n·k)
> Folder: `problems/partition-maze/gigabyte/imp-11-shortest-path-in-a-grid-with-obstacles-eliminati/` · legacy plate: `memory-scenes/problems/graphs/imp-11-shortest-path-in-a-grid-with-obstacles-eliminati.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n grid where 0 is an empty cell and 1 is an obstacle, and an integer k, return the minimum number of up/down/left/right moves from the top-left cell to the bottom-right cell when you may eliminate at most k obstacles, or −1 if no such walk exists.
- **Idea:** BFS with state (row, col, remainingEliminations); visit each state only once.
- **Recipe:** BFS with (r,c,remaining) state; BFS with state (row, col, remainingEliminations); visit each state only once
- **Tags:** graph, bfs, grid · **Shared code:** dequeue, enqueue, grid-dims, in-bounds, grid-dirs

## The turn (five words)
**the state carries remaining eliminations**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-11-shortest-path-in-a-grid-with-obstacles-eliminati",
  "setting": "partition-maze",
  "kit": "gigabyte",
  "settingLine": "Construction-site maze of hoarding panels over a grid plan, one entrance, a work lamp deep at the far corner.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Mid-landing beside the five-row grid, the current ring's edge striking the only obstacle on the highlighted route, one elimination token on his belt.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly plate forward, claws spread, rings spreading down the lanes."
  },
  "support": [],
  "cast": [
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace inside the entrance, hard hat sitting too big, hands clasped, glasses slid down his nose",
    "face": "Caught thinking — brows up, mouth flattened, one finger halfway to his lip, head tilted to the panel standing itself whole again"
  },
  "null_marker": null,
  "data": "Published 5×3 grid rows 000/110/000/011/000, k=1. Six-move path (0,0)→(0,1)→(0,2)→(1,2)→(2,2)→(3,2)→(4,2) spends the only elimination at obstacle (3,2).",
  "modifiers": [
    {
      "name": "visited",
      "where": "cells the rings have settled are pressed into the site dust, one impression per token count still in hand"
    }
  ],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "three stacked chips in each walked cell, one per remaining elimination, so the same cell can be entered on a different chip"
    }
  ],
  "turn": "the state carries remaining eliminations",
  "oddity": "Where a ring smashes a panel one belt token crumbles to dust, and the panel stands whole again behind the next ring.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "theatrical",
    "light": "One work lamp pooled at the far corner, cold dust, the lanes darkening back toward the entrance.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(m·n·k)"
  },
  "trap": "Marking a cell visited by position alone — a later path arriving with more eliminations left is turned away.",
  "probe": {
    "room": "the construction-site maze of hoarding panels over a grid plan",
    "who": "a teal lizard mid-landing, rings running the five-row lanes with one elimination token",
    "impossible": "a token crumbling as a ring smashes a panel, the panel standing whole again for the next ring",
    "means": "BFS over states (row, column, eliminations left); a smashed obstacle costs one, and each state is visited only once"
  },
  "notes": "Reference is BFS over a three-part state on a grid — one anchor-grade rule (Gigabyte ⇒ BFS), rule 1. Owner walks a grid ⇒ partition maze, with obstacles as the maze's own hoarding panels; construction-site architecture keeps the locus apart from the other mazes. The k budget rides on the belt tokens (data), and checker-chip-state stacks one chip per remaining count, which is the whole turn: the visited mark is three-dimensional. Deep-source exception named for quiet suspense (the far-corner work lamp). Causal oddity ⇒ beacon-free witness; Leo cast for the caught-thinking reaction and for variety after Quest."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`checker-chip-state`](../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_389 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Construction-site maze of hoarding panels over a grid plan, one entrance, a work lamp deep at the far corner.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Mid-landing beside the five-row grid, the current ring's edge striking the only obstacle on the highlighted route, one elimination token on his belt.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly plate forward, claws spread, rings spreading down the lanes.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace inside the entrance, hard hat sitting too big, hands clasped, glasses slid down his nose; Caught thinking — brows up, mouth flattened, one finger halfway to his lip, head tilted to the panel standing itself whole again

[MODIFIERS] visited: cells the rings have settled are pressed into the site dust, one impression per token count still in hand · checker-chip-state: three stacked chips in each walked cell, one per remaining elimination, so the same cell can be entered on a different chip

[DATA] Published 5×3 grid rows 000/110/000/011/000, k=1. Six-move path (0,0)→(0,1)→(0,2)→(1,2)→(2,2)→(3,2)→(4,2) spends the only elimination at obstacle (3,2).

[ODDITY] Where a ring smashes a panel one belt token crumbles to dust, and the panel stands whole again behind the next ring.

[TONE] quiet suspense, theatrical: One work lamp pooled at the far corner, cold dust, the lanes darkening back toward the entrance. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Marking a cell visited by position alone — a later path arriving with more eliminations left is turned away.)
```

## Recall probe (§15)
1. **Which room?** the construction-site maze of hoarding panels over a grid plan
2. **Who is in it, doing what?** a teal lizard mid-landing, rings running the five-row lanes with one elimination token
3. **What is impossible?** a token crumbling as a ring smashes a panel, the panel standing whole again for the next ring
4. **What does it mean?** BFS over states (row, column, eliminations left); a smashed obstacle costs one, and each state is visited only once

## Encoder notes
Reference is BFS over a three-part state on a grid — one anchor-grade rule (Gigabyte ⇒ BFS), rule 1. Owner walks a grid ⇒ partition maze, with obstacles as the maze's own hoarding panels; construction-site architecture keeps the locus apart from the other mazes. The k budget rides on the belt tokens (data), and checker-chip-state stacks one chip per remaining count, which is the whole turn: the visited mark is three-dimensional. Deep-source exception named for quiet suspense (the far-corner work lamp). Causal oddity ⇒ beacon-free witness; Leo cast for the caught-thinking reaction and for variety after Quest.
