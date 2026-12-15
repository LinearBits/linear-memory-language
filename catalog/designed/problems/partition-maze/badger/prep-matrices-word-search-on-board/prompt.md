# Word search on board — memory room

> Hard · Matrices / Matrices · pattern: Backtracking word search · O(m·n·4^s)
> Folder: `problems/partition-maze/badger/prep-matrices-word-search-on-board/` · legacy plate: `memory-scenes/problems/matrices/word-search-on-board.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n grid of letters board and a string word, return true if word can be spelled along a path of horizontally or vertically adjacent cells that uses each cell at most once, otherwise false.
- **Idea:** DFS from each cell matching the word index, marking and unmarking visited.
- **Recipe:** idx==len -> true; mark, recurse 4-dir, unmark on fail
- **Tags:** grid · **Shared code:** guard-empty, dequeue, enqueue, grid-dims, in-bounds, grid-dirs

## The turn (five words)
**Mark, descend, unmark on failure.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-word-search-on-board",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "Partition maze board with a six-letter orthogonal word path.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Backtrack through up, down, left, and right neighbors without reusing a cell.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "ness",
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Board rows are ABCE / SFCS / ADEE. Path is A(0,0),B(0,1),C(0,2),C(1,2),E(2,2),D(2,1).",
  "modifiers": [],
  "props": [],
  "turn": "Mark, descend, unmark on failure.",
  "oddity": "The highlighted path spells ABCCED across six distinct board cells.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n·4^s)"
  },
  "trap": "Copy the visited board for every branch — one shared board, marked going in and unmarked coming out, is enough.",
  "probe": {
    "room": "Partition maze board with a six-letter orthogonal word path.",
    "who": "Backtrack through up, down, left, and right neighbors without reusing a cell.",
    "impossible": "The highlighted path spells ABCCED across six distinct board cells.",
    "means": "DFS each starting cell, marking and restoring visited cells while matching the next letter"
  },
  "notes": "Worked-example audit: The reviewed views preserve all twelve board letters and the exact six-cell word."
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

_215 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Partition maze board with a six-letter orthogonal word path.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Backtrack through up, down, left, and right neighbors without reusing a cell.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Board rows are ABCE / SFCS / ADEE. Path is A(0,0),B(0,1),C(0,2),C(1,2),E(2,2),D(2,1).

[ODDITY] The highlighted path spells ABCCED across six distinct board cells.

[TONE] quiet suspense, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Copy the visited board for every branch — one shared board, marked going in and unmarked coming out, is enough.)
```

## Recall probe (§15)
1. **Which room?** Partition maze board with a six-letter orthogonal word path.
2. **Who is in it, doing what?** Backtrack through up, down, left, and right neighbors without reusing a cell.
3. **What is impossible?** The highlighted path spells ABCCED across six distinct board cells.
4. **What does it mean?** DFS each starting cell, marking and restoring visited cells while matching the next letter

## Encoder notes
Worked-example audit: The reviewed views preserve all twelve board letters and the exact six-cell word.
