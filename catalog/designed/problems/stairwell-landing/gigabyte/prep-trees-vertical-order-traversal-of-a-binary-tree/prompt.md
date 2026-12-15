# Vertical Order Traversal of a Binary Tree — memory room

> Hard · Trees / Trees · pattern: BFS + Sort per column · O(n log n)
> Folder: `problems/stairwell-landing/gigabyte/prep-trees-vertical-order-traversal-of-a-binary-tree/` · legacy plate: `memory-scenes/problems/trees/prep-trees-vertical-order-traversal-of-a-binary-tree.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return its vertical order traversal. The root is at row 0, column 0; a left child is at (row + 1, column − 1) and a right child at (row + 1, column + 1). List the columns from leftmost to rightmost. Within a column, order the values by row from top to bottom, and put the smaller value first when two nodes share the same row and column.
- **Idea:** BFS tracking `(row, col)` for each node. Group by column.
- **Recipe:** Use BFS with `(row, col)` coordinates, group nodes by column, then sort each column by `(row, value)`.
- **Tags:** tree, bfs, sorting · **Shared code:** guard-empty, dequeue, enqueue, node-struct, sort-call, running-best

## The turn (five words)
**Same column: row, then value.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-vertical-order-traversal-of-a-binary-tree",
  "setting": "stairwell-landing",
  "kit": "gigabyte",
  "settingLine": "Bright stairwell with a five-node vertical traversal board and four output columns.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte points across the columns from 9 through 7, grouping 3 with 15.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "prof-quest",
      "doing": "at full height on the middle landing, boot on the first tread, palm flat on the rail, facing up the well — the room's depth unit",
      "face": "Measuring stillness — chin lifted, spine straight, mouth closed, gaze running up the well, palm flat on the rail"
    }
  ],
  "cast": [
    "prof-quest",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side wall beneath the tray rack, chains clipped at his belt, both hands off the work",
    "face": "Wince — shoulders up, teeth showing, head turned to the re-stacking tray, flinching lean-back from the rattling rack"
  },
  "null_marker": null,
  "data": "Tree [3,9,20,null,null,15,7] produces columns [9], [3,15], [20], [7].",
  "modifiers": [
    {
      "name": "sorting",
      "where": "each tray's pebbles graded shallow-row first and ties by size — the comparator readable in the grading itself"
    }
  ],
  "props": [],
  "turn": "Same column: row, then value.",
  "oddity": "Every time his ring passes, the zero tray's pebbles re-stack themselves — deeper ones sliding under shallower, ties settling by size.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "hard bright light from the well head, the tray rack rattling, dust kicked up around it",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Trust the queue's order inside a column — two nodes can share a cell and still need a tiebreak.",
  "probe": {
    "room": "bright stairwell with a five-node vertical column board",
    "who": "a teal lizard mid-landing with rings in the floor, an explorer measuring the well, a boy flinching under the rack",
    "impossible": "values at different depths stack in the same column before output is read left to right",
    "means": "BFS carrying (row, col); group by col; sort each column by row then by value; emit min..max"
  },
  "notes": "Both views inspected full-size against Example 1: exact five-node topology and four output columns; old unrelated 6,7,8 hanging tiles removed."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_333 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Bright stairwell with a five-node vertical traversal board and four output columns.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte points across the columns from 9 through 7, grouping 3 with 15.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side wall beneath the tray rack, chains clipped at his belt, both hands off the work; Wince — shoulders up, teeth showing, head turned to the re-stacking tray, flinching lean-back from the rattling rack

[MODIFIERS] sorting: each tray's pebbles graded shallow-row first and ties by size — the comparator readable in the grading itself

[DATA] Tree [3,9,20,null,null,15,7] produces columns [9], [3,15], [20], [7].

[ODDITY] Every time his ring passes, the zero tray's pebbles re-stack themselves — deeper ones sliding under shallower, ties settling by size.

[TONE] comic chaos, theatrical: hard bright light from the well head, the tray rack rattling, dust kicked up around it. Only LINK reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Trust the queue's order inside a column — two nodes can share a cell and still need a tiebreak.)
```

## Recall probe (§15)
1. **Which room?** bright stairwell with a five-node vertical column board
2. **Who is in it, doing what?** a teal lizard mid-landing with rings in the floor, an explorer measuring the well, a boy flinching under the rack
3. **What is impossible?** values at different depths stack in the same column before output is read left to right
4. **What does it mean?** BFS carrying (row, col); group by col; sort each column by row then by value; emit min..max

## Encoder notes
Both views inspected full-size against Example 1: exact five-node topology and four output columns; old unrelated 6,7,8 hanging tiles removed.
