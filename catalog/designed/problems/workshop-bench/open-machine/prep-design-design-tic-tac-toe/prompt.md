# Design Tic-Tac-Toe — approved Design memory room

> Medium · System Design / Design · O(1) per move · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The published 3×3 moves put player 1 at `(0,0)`, `(0,1)`, `(0,2)` and player 2 at `(1,0)`, `(1,1)`. The returns are `[0,0,0,0,1]`.
- The machine's board shows that final state. The row counter beside the first row has three blue beads at its winning end; the second row has two red beads in the opposite direction. The output lip reads `0,0,0,0,1`.
- Each move updates only its row, column, and eligible diagonals with `+1` or `−1`; the winner appears when a line reaches absolute count `3`.
- The near-left door's repeatedly marked board and magnifier depict the wasteful full-board rescan.

### Room direction

Dex, the purple-haired boy wizard in his rune-covered coat, presses fixed counter controls inside the open machine and reacts with Eureka wonder at the top-row result. The 3×3 board and bead rods are miniature internals. One warm work light anchors a deep workshop. A simple two-stripe rug marks Medium difficulty. Small details include chipped plaster, nicked brass, split base wood, frayed rug, dusty floor, and worn hatch paint.

### Review checks

- Confirm exactly three blue tokens in the top row, two red tokens in the first two middle-row cells, and an empty bottom row.
- Confirm the top rod has three blue beads, the second has two red beads, and the output sequence ends in `1`.
- Confirm both of Dex's hands operate fixed controls rather than moving miniature tokens.
- Confirm the side-door trap and subordinate texture do not compete with the open machine.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-design-tic-tac-toe",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a miniature three-by-three board with row and diagonal counters inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "dex",
    "action": "Dex, the purple-haired boy wizard in his rune-covered coat, presses fixed counter controls inside the open machine and reacts with Eureka wonder at the top-row result.",
    "face": "Dex reacts with Eureka wonder to the completed top row."
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"n\": 3,   \"moves\": [     {\"row\": 0, \"col\": 0, \"player\": 1},     {\"row\": 1, \"col\": 0, \"player\": 2},     {\"row\": 0, \"col\": 1, \"player\": 1},     {\"row\": 1, \"col\": 1, \"player\": 2},     {\"row\": 0, \"col\": 2, \"player\": 1}   ] }; output: [0, 0, 0, 0, 1].",
  "modifiers": [],
  "props": [],
  "turn": "Line counter reaches winning total",
  "oddity": "Each move updates only its row, column, and eligible diagonals with +1 or −1; the winner appears when a line reaches absolute count 3.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1) per move"
  },
  "trap": "Rescan every row, column and diagonal after each move — a full board sweep the counters make unnecessary.",
  "probe": {
    "room": "the deep design workshop with its miniature three-by-three board with row and diagonal counters",
    "who": "Dex, the purple-haired boy wizard in his rune-covered coat, presses fixed counter controls inside the open machine and reacts with Eureka wonder at the top-row result.",
    "impossible": "Each move updates only its row, column, and eligible diagonals with +1 or −1; the winner appears when a line reaches absolute count 3.",
    "means": "one signed counter per row, column and both diagonals; add plus or minus one per move and declare a winner when a counter's size reaches n"
  },
  "notes": "Approved v2.15 painting: The published 3×3 moves put player 1 at (0,0), (0,1), (0,2) and player 2 at (1,0), (1,1). The returns are [0,0,0,0,1]."
}
```
