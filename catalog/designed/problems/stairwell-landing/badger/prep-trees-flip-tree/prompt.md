# Flip tree — memory room

> Easy · Trees / Trees · pattern: Swap children · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-flip-tree/` · legacy plate: `memory-scenes/problems/trees/prep-trees-flip-tree.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, mirror it in place by swapping the left and right children of every node, and return its root.
- **Idea:** Invert by swapping left and right at every node.
- **Recipe:** Left,Right = flip(Right),flip(Left)
- **Tags:** tree · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**Swap the two children everywhere**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-flip-tree",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Split stairwell with complete before and mirrored seven-node tree boards.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger watches every left and right child pair trade sides.",
    "face": "Startle: brows shot up, mouth open, recoil half-step, weight back, pickaxe paw frozen mid-swing, free paw thrown up, ears back."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "prof-quest",
      "doing": "full height on the top landing, palm flat on the rail, one flight above his head and one below his boots, the room's unit of measure",
      "face": "Measuring stillness: chin lifted, gaze running up the well, spine straight, palm flat on the rail, weight even, hands unhurried."
    }
  ],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Tree [1,2,3,4,5,6,7] → mirror [1,3,2,7,6,5,4].",
  "modifiers": [],
  "props": [],
  "turn": "Swap the two children everywhere",
  "oddity": "Under Badger's paws the whole well flips left for right, flights sliding through each other unbroken while the landings stay put mid-swap.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "bright hard wash from beside the doorway, short snapping shadows, dust knocked loose and hanging in the air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Build a whole new mirrored tree node by node instead of swapping the two child pointers in place.",
  "probe": {
    "room": "stairwell with before 1/2,3/4,5,6,7 and mirror 1/3,2/7,6,5,4 boards",
    "who": "a miner badger recoiling mid-swing on the middle landing, an explorer standing full height above him",
    "impossible": "all child pairs exchanging sides while the root remains 1",
    "means": "at every node, swap the two children and recurse — the whole structure inverts in one pass"
  },
  "notes": "Both views show the exact seven-node input and mirrored output. The previous four-niche scene omitted three values and did not show the result."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_222 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Split stairwell with complete before and mirrored seven-node tree boards.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger watches every left and right child pair trade sides.; Startle: brows shot up, mouth open, recoil half-step, weight back, pickaxe paw frozen mid-swing, free paw thrown up, ears back.

[DATA] Tree [1,2,3,4,5,6,7] → mirror [1,3,2,7,6,5,4].

[ODDITY] Under Badger's paws the whole well flips left for right, flights sliding through each other unbroken while the landings stay put mid-swap.

[TONE] comic chaos, theatrical: bright hard wash from beside the doorway, short snapping shadows, dust knocked loose and hanging in the air.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Build a whole new mirrored tree node by node instead of swapping the two child pointers in place.)
```

## Recall probe (§15)
1. **Which room?** stairwell with before 1/2,3/4,5,6,7 and mirror 1/3,2/7,6,5,4 boards
2. **Who is in it, doing what?** a miner badger recoiling mid-swing on the middle landing, an explorer standing full height above him
3. **What is impossible?** all child pairs exchanging sides while the root remains 1
4. **What does it mean?** at every node, swap the two children and recurse — the whole structure inverts in one pass

## Encoder notes
Both views show the exact seven-node input and mirrored output. The previous four-niche scene omitted three values and did not show the result.
