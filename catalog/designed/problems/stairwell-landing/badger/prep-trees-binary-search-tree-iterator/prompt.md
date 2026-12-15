# Binary Search Tree Iterator — memory room

> Easy · Trees / Trees · pattern: Controlled Inorder (stack of left spine) · O(1) amortized
> Folder: `problems/stairwell-landing/badger/prep-trees-binary-search-tree-iterator/` · legacy plate: `memory-scenes/problems/trees/prep-trees-binary-search-tree-iterator.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary search tree, implement BSTIterator with next(), which returns the next smallest value, and hasNext(), which reports whether any value remains; the tests call next() while hasNext() is true and return the values produced, in order.
- **Idea:** Maintain a stack; `pushLeft` pushes a node and all its left children.
- **Recipe:** Maintain a stack; `pushLeft` pushes a node and all its left children; `Next()`: pop top, call `pushLeft(top.Right)`, return value
- **Tags:** tree, stack · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**The stack holds paused landings.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-binary-search-tree-iterator",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Blue lighthouse stairwell with a five-node BST board and finished iterator output.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger lifts the final stack plate after yielding 3,7,9,15,20 in sorted order.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "bruno",
      "doing": "the depth-scale body on the landing below — full height, boot on the first step, palm on that landing's rail, a flight above his head and one under his feet",
      "face": "Measuring stillness — chin lifted, gaze running up the well, palm flat on the rail, mouth closed, feet square"
    }
  ],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "two paces in on the side wall at the near edge, a ledger of counted tiles under one arm",
    "face": "Small startle — head tipped back at the folding landing, brows up, lips parted, glasses slid to his nose tip"
  },
  "null_marker": null,
  "data": "BST [7,3,15,null,null,9,20]; iterator yields [3,7,9,15,20], then HasNext is false.",
  "modifiers": [],
  "props": [],
  "turn": "The stack holds paused landings.",
  "oddity": "Behind Badger the landing folds flat into a plate and lays itself on the tower; ahead, the top plate unfolds into the next landing.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one cold pool from a lamp deep at the bottom of the well, long shadows climbing the whitewash",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(1) amortized"
  },
  "trap": "Flatten the whole tree into a list up front — O(n) memory for a walk that only ever needs the landings you paused on.",
  "probe": {
    "room": "blue stairwell with BST 7 / 3,15 / 9,20",
    "who": "a miner badger lifting the top plate and swinging into the right-hand flight",
    "impossible": "the stack emptying exactly as the sorted iterator result completes",
    "means": "push the whole left spine; next() pops the top, pushes the left spine of its right child, returns its value"
  },
  "notes": "Published five-node BST includes 20, omitted by old scene. Both views show exact topology, sorted output, and exhausted iterator."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_323 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Blue lighthouse stairwell with a five-node BST board and finished iterator output.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger lifts the final stack plate after yielding 3,7,9,15,20 in sorted order.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — two paces in on the side wall at the near edge, a ledger of counted tiles under one arm; Small startle — head tipped back at the folding landing, brows up, lips parted, glasses slid to his nose tip

[DATA] BST [7,3,15,null,null,9,20]; iterator yields [3,7,9,15,20], then HasNext is false.

[ODDITY] Behind Badger the landing folds flat into a plate and lays itself on the tower; ahead, the top plate unfolds into the next landing.

[TONE] quiet suspense, medium: one cold pool from a lamp deep at the bottom of the well, long shadows climbing the whitewash. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Flatten the whole tree into a list up front — O(n) memory for a walk that only ever needs the landings you paused on.)
```

## Recall probe (§15)
1. **Which room?** blue stairwell with BST 7 / 3,15 / 9,20
2. **Who is in it, doing what?** a miner badger lifting the top plate and swinging into the right-hand flight
3. **What is impossible?** the stack emptying exactly as the sorted iterator result completes
4. **What does it mean?** push the whole left spine; next() pops the top, pushes the left spine of its right child, returns its value

## Encoder notes
Published five-node BST includes 20, omitted by old scene. Both views show exact topology, sorted output, and exhausted iterator.
