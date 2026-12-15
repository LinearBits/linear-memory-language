# Find distance of two nodes — memory room

> Medium · Trees / Trees · pattern: LCA + heights · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-find-distance-of-two-nodes/` · legacy plate: `memory-scenes/problems/trees/prep-trees-find-distance-of-two-nodes.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree with unique values and two nodes p and q in it, identified by their values, return the number of edges on the path between p and q.
- **Idea:** Distance = depth(p)+depth(q) measured down from their LCA.
- **Recipe:** find LCA; sum depth from lca to each node
- **Equation:** Distance = depth(p) + depth(q)
- **Tags:** tree · **Shared code:** guard-empty, dequeue, node-struct

## The turn (five words)
**Both depths counted from LCA**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-find-distance-of-two-nodes",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Moody split stairwell with a nine-node tree and highlighted target path.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger traces from 6 up to LCA 5, then down through 2 to 4.",
    "face": "Determination: brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing."
  },
  "support": [
    {
      "owner": null,
      "beacon": "sad-return",
      "performer": "leo",
      "doing": "trudging back up the flight that held neither target, walking his own out-and-back prints, hands empty",
      "face": "Empty-handed: brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms turned out, walking."
    }
  ],
  "cast": [
    "h",
    "leo"
  ],
  "witness": {
    "human": "h",
    "doing": "full height on the fork landing, palm on its rail, one flight rising above his head and one dropping below his boots",
    "face": "Measured double-take: brows up, mouth closed, head and chest turned to the bowing flights, chin lifted, weight back on the heels."
  },
  "null_marker": null,
  "data": "Tree [3,5,1,6,2,0,8,null,null,7,4], p=6, q=4 → distance 3 edges.",
  "modifiers": [],
  "props": [],
  "turn": "Both depths counted from LCA",
  "oddity": "Below Badger's boot the two target flights bow toward each other until both landings touch, the joined rail knotting itself once per step.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one deep pool of lamplight down the well, the upper flights fading to cool shadow, dust hanging still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Walk up from each node to the root and compare the paths, which needs parent pointers the tree never gave you.",
  "probe": {
    "room": "stairwell with full nine-node tree and targets 6 and 4",
    "who": "a miner badger trenching down from the fork landing while a small boy trudges back empty-handed",
    "impossible": "the three path edges between 6 and 4 glowing through LCA 5",
    "means": "find the lowest common landing, then add the steps down from it to each node"
  },
  "notes": "Both views show the exact nine-node published tree and distance 3. The old scene contained unrelated duplicate 9 plaques and a different target pair."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`sad-return`](../../../../assets/beacons/sad-return/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_417 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Moody split stairwell with a nine-node tree and highlighted target path.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger traces from 6 up to LCA 5, then down through 2 to 4.; Determination: brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw, pickaxe mid-swing.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:sad-return performed by LEO] a single figure walking back along a straight out-and-back pair of footprints, both palms turned out and empty, head down — trudging back up the flight that held neither target, walking his own out-and-back prints, hands empty; Empty-handed: brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms turned out, walking.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — full height on the fork landing, palm on its rail, one flight rising above his head and one dropping below his boots; Measured double-take: brows up, mouth closed, head and chest turned to the bowing flights, chin lifted, weight back on the heels.

[DATA] Tree [3,5,1,6,2,0,8,null,null,7,4], p=6, q=4 → distance 3 edges.

[ODDITY] Below Badger's boot the two target flights bow toward each other until both landings touch, the joined rail knotting itself once per step.

[TONE] quiet suspense, medium: one deep pool of lamplight down the well, the upper flights fading to cool shadow, dust hanging still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walk up from each node to the root and compare the paths, which needs parent pointers the tree never gave you.)
```

## Recall probe (§15)
1. **Which room?** stairwell with full nine-node tree and targets 6 and 4
2. **Who is in it, doing what?** a miner badger trenching down from the fork landing while a small boy trudges back empty-handed
3. **What is impossible?** the three path edges between 6 and 4 glowing through LCA 5
4. **What does it mean?** find the lowest common landing, then add the steps down from it to each node

## Encoder notes
Both views show the exact nine-node published tree and distance 3. The old scene contained unrelated duplicate 9 plaques and a different target pair.
