# Binary Tree Right Side View — memory room

> Medium · Trees / Trees · pattern: DFS right-first · O(n)
> Folder: `problems/stairwell-landing/badger/prep-trees-binary-tree-right-side-view/` · legacy plate: `memory-scenes/problems/trees/prep-trees-binary-tree-right-side-view.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of a binary tree, return the values of the nodes visible from its right side — the rightmost node at each depth — ordered from top to bottom (an empty tree gives []).
- **Idea:** DFS: visit **right child first**, then left. First node at each depth is the rightmost.
- **Recipe:** DFS: visit the right child before the left. The first node seen at each depth is the rightmost; add it when `depth == len(res)`.
- **Tags:** tree, dfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct

## The turn (five words)
**First seen at each depth.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-binary-tree-right-side-view",
  "setting": "stairwell-landing",
  "kit": "badger",
  "settingLine": "Sunlit stairwell with a five-node tree board and right-facing side-view answer.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger walks right-first while the visible profile highlights nodes 1,3,4.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": null,
      "performer": "prof-quest",
      "doing": "the depth-scale body on the lowest landing — full height, boot on the first step, palm on the rail, a flight above his head and one under his feet",
      "face": "Measuring stillness — chin lifted, gaze running up the well, palm flat on the rail, pack straps still, feet square"
    }
  ],
  "cast": [
    "prof-quest",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall by the open window, donut in one hand",
    "face": "Wide-eyed surprise — brows shot up, mouth open, chin snapped toward the flying tiles, grip loosened on the donut"
  },
  "null_marker": null,
  "data": "Tree [1,2,3,null,5,null,4]; right side view [1,3,4].",
  "modifiers": [],
  "props": [],
  "turn": "First seen at each depth.",
  "oddity": "As Badger's boot lands on each landing, its right-hand niche tile flies out the window and pins itself to the outside brick, in depth order.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "hard mid-crash daylight through the tall window, dust kicked up over the treads",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Follow only right children down — a node with no right child still shows its left descendant from the street.",
  "probe": {
    "room": "sunlit stairwell with 1 / 2,3 / 5 under 2 and 4 under 3",
    "who": "a miner badger swinging into the right-hand flight first at every landing",
    "impossible": "the right-facing silhouette selecting 1,3,4 while 2 and 5 stay hidden",
    "means": "DFS right child before left; the first node reached at a new depth is that depth's answer"
  },
  "notes": "Published tree has node 5 as right child of 2 and node 4 as right child of 3. Both views show exact right side view [1,3,4]."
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

_295 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Sunlit stairwell with a five-node tree board and right-facing side-view answer.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger walks right-first while the visible profile highlights nodes 1,3,4.; Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, weight on the front paw.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall by the open window, donut in one hand; Wide-eyed surprise — brows shot up, mouth open, chin snapped toward the flying tiles, grip loosened on the donut

[DATA] Tree [1,2,3,null,5,null,4]; right side view [1,3,4].

[ODDITY] As Badger's boot lands on each landing, its right-hand niche tile flies out the window and pins itself to the outside brick, in depth order.

[TONE] comic chaos, theatrical: hard mid-crash daylight through the tall window, dust kicked up over the treads. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Follow only right children down — a node with no right child still shows its left descendant from the street.)
```

## Recall probe (§15)
1. **Which room?** sunlit stairwell with 1 / 2,3 / 5 under 2 and 4 under 3
2. **Who is in it, doing what?** a miner badger swinging into the right-hand flight first at every landing
3. **What is impossible?** the right-facing silhouette selecting 1,3,4 while 2 and 5 stay hidden
4. **What does it mean?** DFS right child before left; the first node reached at a new depth is that depth's answer

## Encoder notes
Published tree has node 5 as right child of 2 and node 4 as right child of 3. Both views show exact right side view [1,3,4].
