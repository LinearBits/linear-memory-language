# Is symmetric — memory room

> Easy · Trees / Trees · pattern: Mirror compare · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-is-symmetric/` · legacy plate: `memory-scenes/problems/trees/prep-trees-is-symmetric.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return true if the tree is a mirror image of itself around its center (its left subtree mirrors its right subtree in shape and values) and false otherwise. An empty tree is symmetric.
- **Idea:** Fold the tree; left subtree must mirror the right.
- **Recipe:** mirror(a.Left,b.Right) && mirror(a.Right,b.Left)
- **Tags:** tree · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**Left must mirror the right**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-is-symmetric",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Exact mirrored twin stairwell with a seven-node symmetric tree board.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger compares mirrored node pairs 2=2, outer 3=3, and inner 4=4.",
    "face": "Determination: brows down and in, lids narrowed, lower lip pushed over a set jaw, head low, weight on the front paw."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "full height on the top landing, palm flat on its rail, one flight above his head and one below his boots",
    "face": "Flustered scramble: knees bent, arms juggling, mouth open, eyes and goggles turned to the self-digging trench, weight forward."
  },
  "null_marker": null,
  "data": "Tree [1,2,2,3,4,4,3] is symmetric across the root; return true.",
  "modifiers": [],
  "props": [],
  "turn": "Left must mirror the right",
  "oddity": "The right flight digs its own mirror trench in step with Badger's, step for step, with no one holding a pickaxe over there.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "medium",
    "light": "cool dimness; the two trenches' own faint glow is the room's single source, the upper landings lost in shadow",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Invert a whole copy of the tree and compare it with the original, building a second tree you never needed.",
  "probe": {
    "room": "stairwell with mirror tree 1 / 2,2 / 3,4,4,3",
    "who": "a miner badger trenching down the left flight, an explorer measuring the well full height above",
    "impossible": "both sides of the tree matching across the central axis",
    "means": "walk the two halves together, pairing each node's left child with the other's right child"
  },
  "notes": "Both views show exact published symmetric seven-node tree and true verdict. Old room showed only four tiles; extra background numbers were removed."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_325 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Exact mirrored twin stairwell with a seven-node symmetric tree board.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger compares mirrored node pairs 2=2, outer 3=3, and inner 4=4.; Determination: brows down and in, lids narrowed, lower lip pushed over a set jaw, head low, weight on the front paw.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — full height on the top landing, palm flat on its rail, one flight above his head and one below his boots; Flustered scramble: knees bent, arms juggling, mouth open, eyes and goggles turned to the self-digging trench, weight forward.

[DATA] Tree [1,2,2,3,4,4,3] is symmetric across the root; return true.

[ODDITY] The right flight digs its own mirror trench in step with Badger's, step for step, with no one holding a pickaxe over there.

[TONE] hushed wonder, medium: cool dimness; the two trenches' own faint glow is the room's single source, the upper landings lost in shadow. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Invert a whole copy of the tree and compare it with the original, building a second tree you never needed.)
```

## Recall probe (§15)
1. **Which room?** stairwell with mirror tree 1 / 2,2 / 3,4,4,3
2. **Who is in it, doing what?** a miner badger trenching down the left flight, an explorer measuring the well full height above
3. **What is impossible?** both sides of the tree matching across the central axis
4. **What does it mean?** walk the two halves together, pairing each node's left child with the other's right child

## Encoder notes
Both views show exact published symmetric seven-node tree and true verdict. Old room showed only four tiles; extra background numbers were removed.
