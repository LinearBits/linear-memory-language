# Binary tree traversal iteratively — memory room

> Medium · Trees / Trees · pattern: Stack iterative · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-binary-tree-traversal-iteratively/` · legacy plate: `memory-scenes/problems/trees/prep-trees-binary-tree-traversal-iteratively.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return its in-order traversal (left subtree, node, right subtree) as a list of values, computed without recursion; an empty tree returns [].
- **Idea:** Push the whole left spine, pop to visit, then dive right.
- **Recipe:** for cur: push & go left; pop visit; cur=right
- **Tags:** tree, stack · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**Popping is when you visit.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-binary-tree-traversal-iteratively",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Brick service stairwell with a five-node binary tree board and a five-value inorder result.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger traces left-root-right and records 4,2,5,1,3 using a plate stack.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "h",
      "doing": "the depth-scale body on the mid landing — full height, boot on the first step, palm on that landing's rail, a flight above his head and one below his feet",
      "face": "Measuring stillness — chin lifted, gaze running up the well, palm flat on the rail, mouth closed, feet square"
    }
  ],
  "cast": [
    "h",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side wall at the near edge, a coil of cord at his belt",
    "face": "Craft wince — brows knit, one eye squeezed, mouth pulled sideways, shoulders hunched toward the drifting tiles"
  },
  "null_marker": null,
  "data": "Tree [1,2,3,4,5]; iterative inorder [4,2,5,1,3].",
  "modifiers": [],
  "props": [],
  "turn": "Popping is when you visit.",
  "oddity": "The niche tiles Badger frees float up the banister and lay themselves along the rail in sorted order, nothing touching them.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm even wash down the well from the door side, flour dust in the air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Visit each node as you push it — you get pre-order; the value is only read when the plate comes off.",
  "probe": {
    "room": "brick stairwell with tree 1 / 2,3 / 4,5 under 2",
    "who": "a miner badger at the bottom of a trenched left spine, plates stacked behind him",
    "impossible": "plates stacking and unwinding while the five nodes appear in inorder",
    "means": "push while going left; pop to visit and record; then step into the popped node's right child"
  },
  "notes": "Published example has five nodes and inorder [4,2,5,1,3]. Both views replace the incomplete four-tile row."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_303 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Brick service stairwell with a five-node binary tree board and a five-value inorder result.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger traces left-root-right and records 4,2,5,1,3 using a plate stack.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side wall at the near edge, a coil of cord at his belt; Craft wince — brows knit, one eye squeezed, mouth pulled sideways, shoulders hunched toward the drifting tiles

[DATA] Tree [1,2,3,4,5]; iterative inorder [4,2,5,1,3].

[ODDITY] The niche tiles Badger frees float up the banister and lay themselves along the rail in sorted order, nothing touching them.

[TONE] steady craft, medium: warm even wash down the well from the door side, flour dust in the air. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Visit each node as you push it — you get pre-order; the value is only read when the plate comes off.)
```

## Recall probe (§15)
1. **Which room?** brick stairwell with tree 1 / 2,3 / 4,5 under 2
2. **Who is in it, doing what?** a miner badger at the bottom of a trenched left spine, plates stacked behind him
3. **What is impossible?** plates stacking and unwinding while the five nodes appear in inorder
4. **What does it mean?** push while going left; pop to visit and record; then step into the popped node's right child

## Encoder notes
Published example has five nodes and inorder [4,2,5,1,3]. Both views replace the incomplete four-tile row.
