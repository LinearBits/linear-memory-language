# Is BST — memory room

> Medium · Trees / Trees · pattern: BST range check · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-is-bst/` · legacy plate: `memory-scenes/problems/trees/prep-trees-is-bst.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return true if it is a valid binary search tree (every node's value is strictly greater than all values in its left subtree and strictly less than all values in its right subtree) and false otherwise. An empty tree is valid.
- **Idea:** Each node must sit inside an open (lo,hi) window narrowed on the way down.
- **Recipe:** left gets hi=node, right gets lo=node
- **Tags:** tree · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**Every node inside its window**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-is-bst",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Split stairwell with one exact seven-node BST board and blank background niches.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger checks every branch against the strict bounds around root 5.",
    "face": "Determination: brows down and in, lids narrowed, lower lip pushed over a set jaw, head low, weight on the front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "tya",
      "doing": "at the landing below, the offending numeral tile pulled out of its niche and held back against her chest",
      "face": "Invalidity recoil: brows up, lids wide, mouth pulled tight, head pulled back, the tile held against her chest, weight back."
    }
  ],
  "cast": [
    "h",
    "tya"
  ],
  "witness": {
    "human": "h",
    "doing": "full height on the landing above, palm flat on its rail, one flight over his head and one below his boots",
    "face": "Measured double-take: brows up, mouth closed, head and chest turned to the closing stops, chin lifted, one hand paused on the rail."
  },
  "null_marker": null,
  "data": "Tree [5,3,8,2,4,7,9] satisfies strict BST bounds; return valid BST.",
  "modifiers": [],
  "props": [],
  "turn": "Every node inside its window",
  "oddity": "The two rail stops slide closer at every step Badger takes down, the gap between them shrinking until only one tile could fit.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one pool of lamplight on the contested landing, the flights above and below in long cool shadow",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Compare each node only with its two children, which passes trees where a deep descendant breaks the order.",
  "probe": {
    "room": "stairwell with BST 5 / 3,8 / 2,4,7,9",
    "who": "Badger checking the bounds while H watches above",
    "impossible": "the valid subtrees illuminating as the bound checks pass",
    "means": "carry an open low-high window down the tree; going left tightens the high bound, going right tightens the low one"
  },
  "notes": "Both views show exact published seven-node BST and valid verdict. Old room described only four values; extra old background numbers were removed."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_332 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Split stairwell with one exact seven-node BST board and blank background niches.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger checks every branch against the strict bounds around root 5.; Determination: brows down and in, lids narrowed, lower lip pushed over a set jaw, head low, weight on the front paw.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — full height on the landing above, palm flat on its rail, one flight over his head and one below his boots; Measured double-take: brows up, mouth closed, head and chest turned to the closing stops, chin lifted, one hand paused on the rail.

[DATA] Tree [5,3,8,2,4,7,9] satisfies strict BST bounds; return valid BST.

[ODDITY] The two rail stops slide closer at every step Badger takes down, the gap between them shrinking until only one tile could fit.

[TONE] quiet suspense, medium: one pool of lamplight on the contested landing, the flights above and below in long cool shadow. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare each node only with its two children, which passes trees where a deep descendant breaks the order.)
```

## Recall probe (§15)
1. **Which room?** stairwell with BST 5 / 3,8 / 2,4,7,9
2. **Who is in it, doing what?** Badger checking the bounds while H watches above
3. **What is impossible?** the valid subtrees illuminating as the bound checks pass
4. **What does it mean?** carry an open low-high window down the tree; going left tightens the high bound, going right tightens the low one

## Encoder notes
Both views show exact published seven-node BST and valid verdict. Old room described only four values; extra old background numbers were removed.
