# Count Good Nodes in Binary Tree — memory room

> Medium · Trees / Trees · pattern: DFS with max tracking · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-count-good-nodes-in-binary-tree/` · legacy plate: `memory-scenes/problems/trees/prep-trees-count-good-nodes-in-binary-tree.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a non-empty binary tree, return the number of good nodes. A node is good if no node on the path from the root to it has a value greater than its own.
- **Idea:** DFS passing `maxVal` seen so far on the path from root.
- **Recipe:** DFS passing `maxVal` seen so far on the path from root; If `node.Val >= maxVal`, it's good; update `maxVal`
- **Tags:** tree, dfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**The maximum resets going back.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-count-good-nodes-in-binary-tree",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Ranger stairwell with a six-node tree board and path-maximum peg.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger compares each node with the largest value on its own root-to-node path.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "bruno",
      "doing": "the depth-scale body on the mid landing — full height, boot on the first step, palm on that landing's rail, a flight above his head and one under his feet",
      "face": "Measuring stillness — chin lifted, gaze running up the well, palm flat on the rail, mouth closed, feet square"
    }
  ],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the side wall at the near edge, a tally strap of knots in one hand",
    "face": "Startled recognition — head up, brows raised, mouth open, glasses slid down, body turned to the peg sliding back alone"
  },
  "null_marker": null,
  "data": "Tree [3,1,4,3,null,1,5] has four good nodes: root 3, left leaf 3, right node 4, and right leaf 5.",
  "modifiers": [],
  "props": [],
  "turn": "The maximum resets going back.",
  "oddity": "The peg climbs the post by itself whenever Badger passes a taller tile, then slides back down the instant he leaves that flight.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "a dim well with one moving pool of headlamp light on the treads, long shadows behind",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Compare every node with the root alone — a good node must beat every ancestor on its own path.",
  "probe": {
    "room": "stairwell with exact six-node 3/1,4/3,1,5 tree",
    "who": "a miner badger swinging into a landing floor, the peg riding at his shoulder",
    "impossible": "four good nodes lighting up as the path maximum advances along each branch",
    "means": "DFS carrying the path maximum; count the node when its value is at least that maximum, then pass the larger down"
  },
  "notes": "Both views show the published six-node tree and exactly four good nodes. The previous four-value niche scene omitted two nodes and did not represent branching."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_323 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Ranger stairwell with a six-node tree board and path-maximum peg.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger compares each node with the largest value on its own root-to-node path.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the side wall at the near edge, a tally strap of knots in one hand; Startled recognition — head up, brows raised, mouth open, glasses slid down, body turned to the peg sliding back alone

[DATA] Tree [3,1,4,3,null,1,5] has four good nodes: root 3, left leaf 3, right node 4, and right leaf 5.

[ODDITY] The peg climbs the post by itself whenever Badger passes a taller tile, then slides back down the instant he leaves that flight.

[TONE] quiet suspense, medium: a dim well with one moving pool of headlamp light on the treads, long shadows behind. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every node with the root alone — a good node must beat every ancestor on its own path.)
```

## Recall probe (§15)
1. **Which room?** stairwell with exact six-node 3/1,4/3,1,5 tree
2. **Who is in it, doing what?** a miner badger swinging into a landing floor, the peg riding at his shoulder
3. **What is impossible?** four good nodes lighting up as the path maximum advances along each branch
4. **What does it mean?** DFS carrying the path maximum; count the node when its value is at least that maximum, then pass the larger down

## Encoder notes
Both views show the published six-node tree and exactly four good nodes. The previous four-value niche scene omitted two nodes and did not represent branching.
