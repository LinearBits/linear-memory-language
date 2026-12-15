# Binary tree in-order iterator — memory room

> Easy · Streams & I/O / Streams & I/O · pattern: Iterative inorder with stack · O(1) amortized
> Folder: `problems/stairwell-landing/badger/prep-streams-io-binary-tree-in-order-iterator/` · legacy plate: `memory-scenes/problems/streams-io/binary-tree-inorder-iterator.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, build an iterator whose next() returns the tree's values in in-order (left subtree, node, right subtree), one per call, and whose hasNext() reports whether any value remains.
- **Idea:** Stack the left spine; next pops a node then dives right.
- **Recipe:** ctor pushes lefts; next: pop, then push the right child's lefts
- **Tags:** design, stack · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**Stack lefts; pop, then right.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-streams-io-binary-tree-in-order-iterator",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Stairwell landing with a seven-node wooden binary tree, a card stack, and a traversal ribbon.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger points at leftmost node 4 beside the persistent stack while Leo follows the left-root-right traversal.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "Badger points at leftmost node 4 beside the persistent stack while Leo follows the left-root-right traversal.",
    "face": "Attentive reaction directed toward the checked output."
  },
  "null_marker": null,
  "data": "Tree root 1 has children 2 and 3; 2 has children 4 and 5; 3 has children 6 and 7. The ribbon reads 4,2,5,1,6,3,7.",
  "modifiers": [],
  "props": [],
  "turn": "Stack lefts; pop, then right.",
  "oddity": "The glowing route returns from each left child to its parent, then visits the right child, until all seven values appear once.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1) amortized"
  },
  "trap": "Walk the whole tree into a list in the constructor — O(n) space up front and the iterator stops being lazy.",
  "probe": {
    "room": "Stairwell landing with a seven-node wooden binary tree, a card stack, and a traversal ribbon.",
    "who": "Badger points at leftmost node 4 beside the persistent stack while Leo follows the left-root-right traversal.",
    "impossible": "The glowing route returns from each left child to its parent, then visits the right child, until all seven values appear once.",
    "means": "push the left spine, pop the next node, then push the right child's left spine; hasNext() observes the stack without consuming it"
  },
  "notes": "Worked-example audit: The prior generic stairwell had no tree or iterator order. Both reviewed bitmaps have exactly the seven published nodes, correct edges, and output 4,2,5,1,6,3,7."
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

_299 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Stairwell landing with a seven-node wooden binary tree, a card stack, and a traversal ribbon.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger points at leftmost node 4 beside the persistent stack while Leo follows the left-root-right traversal.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — Badger points at leftmost node 4 beside the persistent stack while Leo follows the left-root-right traversal.; Attentive reaction directed toward the checked output.

[DATA] Tree root 1 has children 2 and 3; 2 has children 4 and 5; 3 has children 6 and 7. The ribbon reads 4,2,5,1,6,3,7.

[ODDITY] The glowing route returns from each left child to its parent, then visits the right child, until all seven values appear once.

[TONE] quiet suspense, medium: Warm room light with the input, active state, and output legible at thumbnail scale. Only LEO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walk the whole tree into a list in the constructor — O(n) space up front and the iterator stops being lazy.)
```

## Recall probe (§15)
1. **Which room?** Stairwell landing with a seven-node wooden binary tree, a card stack, and a traversal ribbon.
2. **Who is in it, doing what?** Badger points at leftmost node 4 beside the persistent stack while Leo follows the left-root-right traversal.
3. **What is impossible?** The glowing route returns from each left child to its parent, then visits the right child, until all seven values appear once.
4. **What does it mean?** push the left spine, pop the next node, then push the right child's left spine; hasNext() observes the stack without consuming it

## Encoder notes
Worked-example audit: The prior generic stairwell had no tree or iterator order. Both reviewed bitmaps have exactly the seven published nodes, correct edges, and output 4,2,5,1,6,3,7.
