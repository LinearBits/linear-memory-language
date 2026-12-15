# Convert sorted linked list to BST — memory room

> Medium · Trees / Trees · pattern: Inorder simulation · O(n)
> Folder: `problems/chain-workshop/minions/prep-trees-convert-sorted-linked-list-to-bst/` · legacy plate: `memory-scenes/problems/trees/prep-trees-convert-sorted-linked-list-to-bst.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a singly linked list whose values are sorted in strictly increasing order, return the root of a height-balanced binary search tree that contains exactly those values. In a height-balanced tree, every node's two subtrees differ in height by at most 1. Any such tree is accepted, and an empty list returns null.
- **Idea:** Build in inorder, consuming the list head left-to-right.
- **Recipe:** build left; take cur as root and advance; build right
- **Tags:** tree, simulation · **Shared code:** guard-empty, node-struct, binary-search-mid, list-advance, fast-slow-pointer

## The turn (five words)
**Build left, then take head.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-convert-sorted-linked-list-to-bst",
  "setting": "chain-workshop",
  "kit": "minions",
  "settingLine": "Vaulted chain workshop with seven-node sorted input and a seven-node balanced BST output.",
  "anchor": {
    "owner": null,
    "beacon": "minions",
    "performer": "tya",
    "action": "Tya and two smaller copies transform the seven values into a perfectly balanced tree rooted at 4.",
    "face": "Receiving combiner — brows lifted, lips parted, chin level, arms out at waist height, palms up, weight centred."
  },
  "support": [],
  "cast": [
    "tya",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "mid-depth beside the hanging chain, a coil of cord at his belt, one hand under the graded links",
    "face": "Relief wince — brows knit, lips pressed, shoulders dropping, head turned to the sealing chain, both hands paused at his belt"
  },
  "null_marker": null,
  "data": "Sorted list [1,2,3,4,5,6,7] → BST [4,2,6,1,3,5,7].",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the hanging chain is graded down its length, each link larger than the one above it"
    }
  ],
  "props": [],
  "turn": "Build left, then take head.",
  "oddity": "The link Tya lifts free is already a fitted tread in the unit behind her, and the chain closes over the gap it left.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool cellar dimness; the glow of the half-built stair unit deep in the vault is the room's only primary source",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Walk the list to its middle for every subtree — the in-order build hands you each root in one pass.",
  "probe": {
    "room": "chain workshop with seven-node linked input and perfect seven-node BST",
    "who": "a girl with palms up at the unit and a half-size copy returning with a basket of treads",
    "impossible": "one ordered chain becoming a balanced tree without losing or duplicating nodes",
    "means": "recurse on the left half by count, take the current list head as the root and advance it, then recurse right"
  },
  "notes": "Old room displayed only four input links. Both views show exact seven-node published input and [4,2,6,1,3,5,7] output."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`minions`](../../../../assets/beacons/minions/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_379 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Vaulted chain workshop with seven-node sorted input and a seven-node balanced BST output.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:minions performed by TYA] the main human full-size, arms out at waist height palms up; at most three uniformly shrunk copies (same costume, hair), head-tops at the main human's waist, on the floor, not overlapping — Tya and two smaller copies transform the seven values into a perfectly balanced tree rooted at 4.; Receiving combiner — brows lifted, lips parted, chin level, arms out at waist height, palms up, weight centred.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — mid-depth beside the hanging chain, a coil of cord at his belt, one hand under the graded links; Relief wince — brows knit, lips pressed, shoulders dropping, head turned to the sealing chain, both hands paused at his belt

[MODIFIERS] sorting: the hanging chain is graded down its length, each link larger than the one above it

[DATA] Sorted list [1,2,3,4,5,6,7] → BST [4,2,6,1,3,5,7].

[ODDITY] The link Tya lifts free is already a fitted tread in the unit behind her, and the chain closes over the gap it left.

[TONE] hushed wonder, theatrical: cool cellar dimness; the glow of the half-built stair unit deep in the vault is the room's only primary source. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walk the list to its middle for every subtree — the in-order build hands you each root in one pass.)
```

## Recall probe (§15)
1. **Which room?** chain workshop with seven-node linked input and perfect seven-node BST
2. **Who is in it, doing what?** a girl with palms up at the unit and a half-size copy returning with a basket of treads
3. **What is impossible?** one ordered chain becoming a balanced tree without losing or duplicating nodes
4. **What does it mean?** recurse on the left half by count, take the current list head as the root and advance it, then recurse right

## Encoder notes
Old room displayed only four input links. Both views show exact seven-node published input and [4,2,6,1,3,5,7] output.
