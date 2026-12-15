# Word Search II — memory room

> Hard · Backtracking / Reference problems · pattern: Trie-guided DFS from every cell · O(m·n·3^L)
> Folder: `problems/partition-maze/badger/imp-45-word-search-ii/` · legacy plate: `memory-scenes/problems/backtracking/word-search-ii.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n grid of lowercase letters board and a list of distinct words, return, in any order, every word that can be spelled by a path of horizontally or vertically adjacent cells that uses each cell at most once.
- **Idea:** Build trie from words; DFS guided by trie; prune when no child.
- **Recipe:** Trie-guided DFS from every cell; Build trie from words; DFS guided by trie; prune when no child
- **Tags:** backtracking, trie · **Shared code:** guard-empty, node-struct, grid-dims, in-bounds, trie-descend, backtrack-undo, flood-mark

## The turn (five words)
**no child drawer, no corridor**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-45-word-search-ii",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "A lettered tile floor under low partitions; a wall of tiny nesting drawers stands on the side wall.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Trenching into the next lit tile, pickaxe mid-swing; the abandoned corridor's mouth behind him carries a chalk X, untouched corridors ahead smooth-floored.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the drawer wall, laying the dictionary's letter tiles into the open nested drawers, tile footprints trailing behind him",
      "face": "Unbothered serenity — half-lidded eyes, tiny closed smile, deliberate hands, head level, shoulders unhurried."
    }
  ],
  "cast": [
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "mid-depth beside the drawer wall, a pin held in her fingers",
    "face": "Doubting lean — chin tucked, one eye slitted, mouth pulled to one side, head turned to the self-opening drawers, weight back."
  },
  "null_marker": null,
  "data": "Exact 4×4 board rows oaan / etae / ihkr / iflv. Search words oath, pea, eat, rain; found words oath and eat only.",
  "modifiers": [
    {
      "name": "visited or seen",
      "where": "tiles Badger has trenched stay lit and go dark again when the trench withdraws from them"
    }
  ],
  "props": [
    {
      "id": "drawer-depth-matches-trench",
      "where": "the nested drawers stand open to exactly the depth of Badger's trench, the innermost holding the tile matching his next cell"
    },
    {
      "id": "trie-closed-box-end-of-word",
      "where": "one small plain closed box on the floor of the drawer that completes a word"
    },
    {
      "id": "cross-empty-slot",
      "where": "the drawer for the corridor Badger X-ed opens onto bare wood with no smaller drawers inside"
    }
  ],
  "turn": "no child drawer, no corridor",
  "oddity": "The nested drawers illuminate only prefixes of oath and eat; absent words pea and rain reach no complete drawer.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "theatrical",
    "light": "A single hard shaft from a high grate onto the deep drawer wall, corridors beyond in cold gloom.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(m·n·3^L)"
  },
  "trap": "Run a separate board search for every dictionary word instead of walking one shared prefix structure once.",
  "probe": {
    "room": "the lettered maze floor with a wall of nesting drawers beside it",
    "who": "a miner badger trenching one corridor, a tortoise loading word tiles into the drawers",
    "impossible": "the drawers opening themselves one level deeper at every pickaxe strike",
    "means": "walk the board with the prefix structure; stop the corridor the moment the drawer has no inner drawer"
  },
  "notes": "Grid walked cell to adjacent cell fires Badger, and the walk beats the choice, so he anchors; the trie is a second structure and nests as the drawer wall furniture (§5 nesting rule), tied to his action by drawer-depth-matches-trench. The dictionary is a genuine collection of words, so Buffer fires and stays support — this is the honest difference from the plain Word Search room, where the letters are board tiles only. Pruning reads from the bare-wood drawer at the chalk X rather than from a barrier: the code returns on a missing child, it does not bar a branch before descending. Deep-source key light named (the grate shaft) and deliberately unlike the neighbouring headlamp pools; same register as its neighbour, differing in intensity and light-shape (§8a rule 2). Badger keeps his fixed face, Buffer may never witness, so Ness carries the reaction. Three characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Prop: [`drawer-depth-matches-trench`](../../../../assets/props/drawer-depth-matches-trench/prompt.md) — DFS carrying a trie node; prune when the child is missing
- Prop: [`trie-closed-box-end-of-word`](../../../../assets/props/trie-closed-box-end-of-word/prompt.md) — end-of-word flag
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_473 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A lettered tile floor under low partitions; a wall of tiny nesting drawers stands on the side wall.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Trenching into the next lit tile, pickaxe mid-swing; the abandoned corridor's mouth behind him carries a chalk X, untouched corridors ahead smooth-floored.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the drawer wall, laying the dictionary's letter tiles into the open nested drawers, tile footprints trailing behind him; Unbothered serenity — half-lidded eyes, tiny closed smile, deliberate hands, head level, shoulders unhurried.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — mid-depth beside the drawer wall, a pin held in her fingers; Doubting lean — chin tucked, one eye slitted, mouth pulled to one side, head turned to the self-opening drawers, weight back.

[MODIFIERS] visited or seen: tiles Badger has trenched stay lit and go dark again when the trench withdraws from them · drawer-depth-matches-trench: the nested drawers stand open to exactly the depth of Badger's trench, the innermost holding the tile matching his next cell · trie-closed-box-end-of-word: one small plain closed box on the floor of the drawer that completes a word · cross-empty-slot: the drawer for the corridor Badger X-ed opens onto bare wood with no smaller drawers inside

[DATA] Exact 4×4 board rows oaan / etae / ihkr / iflv. Search words oath, pea, eat, rain; found words oath and eat only.

[ODDITY] The nested drawers illuminate only prefixes of oath and eat; absent words pea and rain reach no complete drawer.

[TONE] quiet suspense, theatrical: A single hard shaft from a high grate onto the deep drawer wall, corridors beyond in cold gloom. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only NESS reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Run a separate board search for every dictionary word instead of walking one shared prefix structure once.)
```

## Recall probe (§15)
1. **Which room?** the lettered maze floor with a wall of nesting drawers beside it
2. **Who is in it, doing what?** a miner badger trenching one corridor, a tortoise loading word tiles into the drawers
3. **What is impossible?** the drawers opening themselves one level deeper at every pickaxe strike
4. **What does it mean?** walk the board with the prefix structure; stop the corridor the moment the drawer has no inner drawer

## Encoder notes
Grid walked cell to adjacent cell fires Badger, and the walk beats the choice, so he anchors; the trie is a second structure and nests as the drawer wall furniture (§5 nesting rule), tied to his action by drawer-depth-matches-trench. The dictionary is a genuine collection of words, so Buffer fires and stays support — this is the honest difference from the plain Word Search room, where the letters are board tiles only. Pruning reads from the bare-wood drawer at the chalk X rather than from a barrier: the code returns on a missing child, it does not bar a branch before descending. Deep-source key light named (the grate shaft) and deliberately unlike the neighbouring headlamp pools; same register as its neighbour, differing in intensity and light-shape (§8a rule 2). Badger keeps his fixed face, Buffer may never witness, so Ness carries the reaction. Three characters.
