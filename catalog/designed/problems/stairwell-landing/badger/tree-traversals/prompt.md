# Tree traversals — memory room

> Easy · Trees / Traversal · pattern: Depth-first and breadth-first tree traversal · O(n)
> Folder: `problems/stairwell-landing/badger/tree-traversals/` · legacy plate: `memory-scenes/problems/trees/tree-traversals.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a binary tree (a level-order array with null for missing children) and an order name — "preorder", "inorder", "postorder" or "levelorder" — return the list of node values in that visiting order; an empty tree returns [].
- **Idea:** Depth-first order is defined by when a node is visited relative to its children, while breadth-first order follows queue levels.
- **Recipe:** choose the visit order; recurse with a base case or drain a queue level by level
- **Tags:** tree, dfs, bfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct, swap, binary-search-init

## The turn (five words)
**Deep first, or level first.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "tree-traversals",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Twin-flight stairwell with a seven-node binary tree board and one preorder answer strip.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger descends root-left-right as the board records preorder 4,2,1,3,6,5,7.",
    "face": "Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward."
  },
  "support": [
    {
      "owner": "gigabyte",
      "beacon": null,
      "performer": null,
      "doing": "landed at the well's foot, rings raised in the floor sweeping one whole tier at a time, the rope-line queue feeding the tier below",
      "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading"
    }
  ],
  "cast": [
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "at full height on the middle landing, boot on the first tread, palm flat on the rail — the room's depth unit",
    "face": "Doubting lean — chin tucked, one eye narrowed to a slit, mouth pulled to one side, weight back, head turned to the flattening treads"
  },
  "null_marker": null,
  "data": "Tree level order [4,2,6,1,3,5,7]; preorder [4,2,1,3,6,5,7].",
  "modifiers": [],
  "props": [],
  "turn": "Deep first, or level first.",
  "oddity": "The flights behind Badger's boots flatten into one straight corridor while Gigabyte's ring keeps folding the same treads back into landings.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "medium",
    "light": "cool dim well lit by the headlamp beam alone, soft edges, the air completely still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Reach for a queue when the order you want is depth-first — a queue only ever hands you levels.",
  "probe": {
    "room": "twin stairwell with a seven-node tree board and preorder answer strip",
    "who": "Badger on the right stairs, Ness on the left, Gigabyte below",
    "impossible": "the tree edges lighting root-left-right as Badger descends",
    "means": "visit root before recursively traversing left then right"
  },
  "notes": "Published example specifically asks preorder for [4,2,6,1,3,5,7]. Both views show the seven-node topology and exact [4,2,1,3,6,5,7] result. Replaces a rejected cue that lacked prompt provenance, had the wrong size, and omitted traversal order."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_398 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Twin-flight stairwell with a seven-node binary tree board and one preorder answer strip.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger descends root-left-right as the board records preorder 4,2,1,3,6,5,7.; Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight forward.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — landed at the well's foot, rings raised in the floor sweeping one whole tier at a time, the rope-line queue feeding the tier below; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — at full height on the middle landing, boot on the first tread, palm flat on the rail — the room's depth unit; Doubting lean — chin tucked, one eye narrowed to a slit, mouth pulled to one side, weight back, head turned to the flattening treads

[DATA] Tree level order [4,2,6,1,3,5,7]; preorder [4,2,1,3,6,5,7].

[ODDITY] The flights behind Badger's boots flatten into one straight corridor while Gigabyte's ring keeps folding the same treads back into landings.

[TONE] hushed wonder, medium: cool dim well lit by the headlamp beam alone, soft edges, the air completely still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only NESS reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Reach for a queue when the order you want is depth-first — a queue only ever hands you levels.)
```

## Recall probe (§15)
1. **Which room?** twin stairwell with a seven-node tree board and preorder answer strip
2. **Who is in it, doing what?** Badger on the right stairs, Ness on the left, Gigabyte below
3. **What is impossible?** the tree edges lighting root-left-right as Badger descends
4. **What does it mean?** visit root before recursively traversing left then right

## Encoder notes
Published example specifically asks preorder for [4,2,6,1,3,5,7]. Both views show the seven-node topology and exact [4,2,1,3,6,5,7] result. Replaces a rejected cue that lacked prompt provenance, had the wrong size, and omitted traversal order.
