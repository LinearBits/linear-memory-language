# Word Search — memory room

> Medium · Backtracking / Reference problems · pattern: In-place marking DFS from every cell · O(m·n·3^L)
> Folder: `problems/partition-maze/badger/imp-44-word-search/` · legacy plate: `memory-scenes/problems/backtracking/word-search.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n grid of letters board and a string word, return true if word can be spelled by a path of horizontally or vertically adjacent cells that uses each cell at most once, and false otherwise.
- **Idea:** If board[r][c] != word[idx] prune; mark '#', recurse 4 dirs, restore.
- **Recipe:** In-place marking DFS from every cell; If board[r][c] != word[idx] prune; mark '#', recurse 4 dirs, restore
- **Tags:** backtracking, grid · **Shared code:** guard-empty, dequeue, enqueue, grid-dims, in-bounds, backtrack-undo, flood-mark

## The turn (five words)
**mark, recurse, unmark on return**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-44-word-search",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "A cellar of lettered floor tiles under waist-high partitions, one entrance, dead ends visible from the door.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Trenching tile to adjacent tile to the bottom of one corridor, pickaxe mid-swing into the next lit tile, a chalk X on the abandoned corridor's panel.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing."
  },
  "support": [
    {
      "owner": null,
      "beacon": "sad-return",
      "performer": "prof-quest",
      "doing": "trudging back empty-handed out of the dead corridor along his own out-and-back prints, the tiles going dark behind him",
      "face": "Empty-handed return — brows drawn in and up, lids heavy, mouth flat, head down, shoulders dropped, palms out, walking."
    }
  ],
  "cast": [
    "prof-quest",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "one pace in on the side wall at the plate's near edge, a coil of rope over his shoulder",
    "face": "Measured double-take — brows up, mouth closed, head and chest turned to the bent beam, one hand paused on the rope."
  },
  "null_marker": null,
  "data": "Exact 3×4 board rows ABCE / SFCS / ADEE. The word ABCCED follows cells (0,0)→(0,1)→(0,2)→(1,2)→(2,2)→(2,1), so answer true.",
  "modifiers": [
    {
      "name": "visited or seen",
      "where": "tiles Badger has trenched stay lit; they go dark again behind Quest's returning boots"
    }
  ],
  "props": [
    {
      "id": "skirting-bounds",
      "where": "the checkerboard stops a hand's width short of every wall behind a plain wooden skirting strip, Badger's next step held back at it"
    }
  ],
  "turn": "mark, recurse, unmark on return",
  "oddity": "The final D tile sits beside E at the end of the bent ABCCED route, reached only by an orthogonal step.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Pools of headlamp light in a dim cellar, corridors beyond unlit, dust hanging in the beam.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(m·n·3^L)"
  },
  "trap": "Enumerate every path on the board first and only then check whether it spells the word.",
  "probe": {
    "room": "the lettered maze floor under low partitions",
    "who": "a miner badger trenching one corridor, an explorer coming back empty-handed out of another",
    "impossible": "a headlamp beam bending round a corner to reach the last tile",
    "means": "DFS from each cell: mark the tile, recurse on the four neighbours, restore it on the way out"
  },
  "notes": "The reference solution walks the grid cell to adjacent cell, so the walk beats the choice (§4.2): Badger anchors and the backtracking-family beacon is support — sad-return for the branch that returned false. Grid walked by an owner renders as the partition maze (§5). Letters here are board tiles, not a string rail, and the house Word Search room fires no Buffer, so none is staged. Badger keeps his fixed determination, Quest carries the failure state face and never witnesses, so a beacon-free witness takes the reaction; H cast for the adult frame and appraisal family. Three characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`sad-return`](../../../../assets/beacons/sad-return/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Prop: [`skirting-bounds`](../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_453 words after the style block, budget 490 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A cellar of lettered floor tiles under waist-high partitions, one entrance, dead ends visible from the door.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Trenching tile to adjacent tile to the bottom of one corridor, pickaxe mid-swing into the next lit tile, a chalk X on the abandoned corridor's panel.; Determination — brows down and in, lids narrowed.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:sad-return performed by PROF. QUEST] a single figure walking back along a straight out-and-back pair of footprints, both palms turned out and empty, head down — trudging back empty-handed out of the dead corridor along his own out-and-back prints, the tiles going dark behind him; Empty-handed return — brows drawn in and up, lids heavy.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — one pace in on the side wall at the plate's near edge, a coil of rope over his shoulder; Measured double-take — brows up, mouth closed.

[MODIFIERS] visited or seen: tiles Badger has trenched stay lit; they go dark again behind Quest's returning boots · skirting-bounds: the checkerboard stops a hand's width short of every wall behind a plain wooden skirting strip, Badger's next step held back at it

[DATA] Exact 3×4 board rows ABCE / SFCS / ADEE. The word ABCCED follows cells (0,0)→(0,1)→(0,2)→(1,2)→(2,2)→(2,1), so answer true.

[ODDITY] The final D tile sits beside E at the end of the bent ABCCED route, reached only by an orthogonal step.

[TONE] quiet suspense, medium: Pools of headlamp light in a dim cellar, corridors beyond unlit, dust hanging in the beam. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Enumerate every path on the board first and only then check whether it spells the word.)
```

## Recall probe (§15)
1. **Which room?** the lettered maze floor under low partitions
2. **Who is in it, doing what?** a miner badger trenching one corridor, an explorer coming back empty-handed out of another
3. **What is impossible?** a headlamp beam bending round a corner to reach the last tile
4. **What does it mean?** DFS from each cell: mark the tile, recurse on the four neighbours, restore it on the way out

## Encoder notes
The reference solution walks the grid cell to adjacent cell, so the walk beats the choice (§4.2): Badger anchors and the backtracking-family beacon is support — sad-return for the branch that returned false. Grid walked by an owner renders as the partition maze (§5). Letters here are board tiles, not a string rail, and the house Word Search room fires no Buffer, so none is staged. Badger keeps his fixed determination, Quest carries the failure state face and never witnesses, so a beacon-free witness takes the reaction; H cast for the adult frame and appraisal family. Three characters.
