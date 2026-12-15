# Find Leaves of Binary Tree — memory room

> Medium · Trees / Trees · pattern: Height-based DFS · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-find-leaves-of-binary-tree/` · legacy plate: `memory-scenes/problems/trees/prep-trees-find-leaves-of-binary-tree.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, repeatedly remove all of its current leaves until the tree is empty, and return the values removed in each round as a list of lists, first round first; values within a round may be in any order, and an empty tree returns [].
- **Idea:** A node's "height" (distance to farthest leaf) determines which group it belongs to.
- **Recipe:** A node's "height" (distance to farthest leaf) determines which group it belongs to; Leaves have height 0, their parents height 1, etc.
- **Tags:** tree, dfs · **Shared code:** guard-empty, node-struct

## The turn (five words)
**Height names the leaf layer**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-find-leaves-of-binary-tree",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Split stairwell with a five-node tree and three leaf-removal trays.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger places nodes 4,5,3 in the first tray, 2 in the next, and 1 in the last.",
    "face": "Determination: brows down and in, lids narrowed, lower lip over a set jaw, head low, shoulders driving, pickaxe mid-swing."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "full height on the top landing, palm on its rail, one flight above her head and one below her boots",
    "face": "Doubting lean: chin tucked, head turned to the climbing tiles, one eye narrowed with the cheek pushed up, mouth pulled to one side, weight back on the far hip."
  },
  "null_marker": null,
  "data": "Tree [1,2,3,4,5] → leaf layers [[4,5,3],[2],[1]].",
  "modifiers": [],
  "props": [],
  "turn": "Height names the leaf layer",
  "oddity": "Every tile Badger frees floats up and settles into the tray whose number equals the flights still hanging below its landing.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "low golden sun raking down the well from beside the doorway, dust motes turning slowly over the trays",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Strip the leaves and re-walk the whole tree again for every layer instead of reading each node's height once.",
  "probe": {
    "room": "stairwell with tree 1 / 2,3 / 4,5 under 2",
    "who": "a miner badger at the deepest capped landing, a teen detective standing full height above him",
    "impossible": "each tree ring matching the tray for its removal layer",
    "means": "one post-order pass; a node's height above the leaves is the index of the group it joins"
  },
  "notes": "Both views show all five published nodes and three exact output layers. The previous four-value niche scene omitted node 5 and grouped leaves incorrectly."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_310 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Split stairwell with a five-node tree and three leaf-removal trays.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger places nodes 4,5,3 in the first tray, 2 in the next, and 1 in the last.; Determination: brows down and in, lids narrowed, lower lip over a set jaw, head low, shoulders driving, pickaxe mid-swing.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — full height on the top landing, palm on its rail, one flight above her head and one below her boots; Doubting lean: chin tucked, head turned to the climbing tiles, one eye narrowed with the cheek pushed up, mouth pulled to one side, weight back on the far hip.

[DATA] Tree [1,2,3,4,5] → leaf layers [[4,5,3],[2],[1]].

[ODDITY] Every tile Badger frees floats up and settles into the tray whose number equals the flights still hanging below its landing.

[TONE] warm triumph, medium: low golden sun raking down the well from beside the doorway, dust motes turning slowly over the trays. Only NESS reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Strip the leaves and re-walk the whole tree again for every layer instead of reading each node's height once.)
```

## Recall probe (§15)
1. **Which room?** stairwell with tree 1 / 2,3 / 4,5 under 2
2. **Who is in it, doing what?** a miner badger at the deepest capped landing, a teen detective standing full height above him
3. **What is impossible?** each tree ring matching the tray for its removal layer
4. **What does it mean?** one post-order pass; a node's height above the leaves is the index of the group it joins

## Encoder notes
Both views show all five published nodes and three exact output layers. The previous four-value niche scene omitted node 5 and grouped leaves incorrectly.
