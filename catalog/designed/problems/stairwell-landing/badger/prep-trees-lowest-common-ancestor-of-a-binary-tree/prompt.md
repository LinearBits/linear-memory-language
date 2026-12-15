# Lowest Common Ancestor of a Binary Tree — memory room

> Medium · Trees / Trees · pattern: Recursive DFS · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-lowest-common-ancestor-of-a-binary-tree/` · legacy plate: `memory-scenes/problems/trees/prep-trees-lowest-common-ancestor-of-a-binary-tree.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a binary tree as a level-order array tree (null marks a missing node) and two indices p and q of distinct nodes in that array, return the lowest common ancestor of those two nodes: the deepest node whose subtree contains both (a node is in its own subtree).
- **Idea:** Recursive DFS: if `root == nil || root == p || root == q`, return `root`.
- **Recipe:** Recursive DFS: if `root == nil || root == p || root == q`, return `root`; Recurse left and right. If both return non-nil → root is the LCA
- **Tags:** tree, dfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct, visited-mark, mono-stack

## The turn (five words)
**both sides return — you're it**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-lowest-common-ancestor-of-a-binary-tree",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Timber farmhouse stairwell with a complete nine-node LCA tree board.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger sees target 5 on the left and target 1 on the right, meeting at root 3.",
    "face": "Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "ness",
      "doing": "Standing full height on the landing below, boot on its first step, palm flat on that landing's rope rail, a flight above her and one below",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "ness",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "One pace inside on the side wall at the plate's near edge, donut in one hand",
    "face": "Wide-eyed surprise — brows shot up, round eyes, mouth open, chest snapped up toward the hanging baskets, donut forgotten."
  },
  "null_marker": null,
  "data": "Tree [3,5,1,6,2,0,8,null,null,7,4], p=5, q=1 → LCA 3.",
  "modifiers": [],
  "props": [],
  "turn": "both sides return — you're it",
  "oddity": "Two baskets rise on their own from the flights below and hang locked in the air over Badger's landing, climbing no higher.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness; the two hanging baskets are the room's single primary source, glowing pale over the landing.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Build both root-to-node paths and compare them step by step — two extra passes for what one post-order return already gives.",
  "probe": {
    "room": "farmhouse stairwell with nine-node tree and highlighted children 5 and 1",
    "who": "a miner badger on the landing, both flights below trenched to the bottom",
    "impossible": "both target branches lighting the shared root 3",
    "means": "return the node if it is p or q; if both sides come back non-nil, this node is the LCA"
  },
  "notes": "Both views show the published nine-node tree, target values 5 and 1, and answer 3. The old scattered niches duplicated 1 and omitted six nodes."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_321 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Timber farmhouse stairwell with a complete nine-node LCA tree board.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger sees target 5 on the left and target 1 on the right, meeting at root 3.; Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — One pace inside on the side wall at the plate's near edge, donut in one hand; Wide-eyed surprise — brows shot up, round eyes, mouth open, chest snapped up toward the hanging baskets, donut forgotten.

[DATA] Tree [3,5,1,6,2,0,8,null,null,7,4], p=5, q=1 → LCA 3.

[ODDITY] Two baskets rise on their own from the flights below and hang locked in the air over Badger's landing, climbing no higher.

[TONE] hushed wonder, theatrical: Cool dimness; the two hanging baskets are the room's single primary source, glowing pale over the landing. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Build both root-to-node paths and compare them step by step — two extra passes for what one post-order return already gives.)
```

## Recall probe (§15)
1. **Which room?** farmhouse stairwell with nine-node tree and highlighted children 5 and 1
2. **Who is in it, doing what?** a miner badger on the landing, both flights below trenched to the bottom
3. **What is impossible?** both target branches lighting the shared root 3
4. **What does it mean?** return the node if it is p or q; if both sides come back non-nil, this node is the LCA

## Encoder notes
Both views show the published nine-node tree, target values 5 and 1, and answer 3. The old scattered niches duplicated 1 and omitted six nodes.
