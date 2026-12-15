# N-ary tree distance of two nodes — memory room

> Hard · Trees / Trees · pattern: LCA + level distance BFS · O(n)
> Folder: `problems/stairwell-landing/gigabyte/prep-trees-nary-tree-distance-of-two-nodes/` · legacy plate: `memory-scenes/problems/trees/prep-trees-nary-tree-distance-of-two-nodes.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the root of an n-ary tree whose node labels are unique, and two nodes a and b in it identified by their labels, return the number of edges on the path between a and b.
- **Idea:** Distance = depth(a) + depth(b) measured down from their LCA.
- **Recipe:** find LCA; levelDistance(lca,a) + levelDistance(lca,b)
- **Equation:** Distance = depth(a) + depth(b)
- **Tags:** tree, bfs · **Shared code:** guard-empty, dequeue, node-struct

## The turn (five words)
**count rings down from ancestor**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-trees-nary-tree-distance-of-two-nodes",
  "setting": "stairwell-landing",
  "kit": "gigabyte",
  "settingLine": "Blue stairwell with an eight-node N-ary tree board and a five-edge route through LCA 1.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte points from both target branches back to their shared ancestor 1.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading."
  },
  "support": [
    {
      "owner": "badger",
      "beacon": null,
      "performer": null,
      "doing": "Higher up the well, pickaxe mid-swing, the two child flights holding the sought nodes trenched to their bottoms behind him",
      "face": "Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw."
    },
    {
      "owner": null,
      "beacon": null,
      "performer": "h",
      "doing": "Standing full height on the landing below, boot on its first step, palm flat on that landing's rail, a flight above his head and one below",
      "face": "Measuring stillness — full height, chin lifted, palm flat on the rail, gaze running up the well, weight even."
    }
  ],
  "cast": [
    "h",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "Mid-depth beside the well wall's rung marks, donut in one hand",
    "face": "Wide-eyed surprise — brows shot up, round eyes, mouth open, head and chest snapped toward the lit rungs, donut forgotten."
  },
  "null_marker": null,
  "data": "Root 1 children 2,3,4; 2 children 5,6; 4 child 7; 5 child 8. The route 8→5→2→1→4→7 is 3+2=5 edges.",
  "modifiers": [],
  "props": [],
  "turn": "count rings down from ancestor",
  "oddity": "Each ring prints one rung on the well wall behind Gigabyte, and the two sought treads' rungs stay lit long after the rings pass.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One lantern hung at the ancestor landing, its pool falling down the well, the upper flights left in shadow.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Search the whole tree for a route between them — the path only ever bends at their lowest common ancestor.",
  "probe": {
    "room": "blue stairwell with an eight-node N-ary tree board",
    "who": "a teal lizard rippling downward from one landing, a badger trenching above him",
    "impossible": "both target paths glow back to shared ancestor 1 before the lengths add",
    "means": "find the LCA by DFS, then BFS down from it; distance is the two level counts added"
  },
  "notes": "Both views inspected full-size against Example 1. Exact eight unique labels, seven edges, target route and distance 5. Child arrays are zero-based indices. Density overflow: two fired owners, the depth-scale body and one witness justify four characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`stairwell-landing`](../../../../assets/settings/stairwell-landing/prompt.md) — Stairwell landing
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Support owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_411 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Blue stairwell with an eight-node N-ary tree board and a five-edge route through LCA 1.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte points from both target branches back to their shared ancestor 1.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Higher up the well, pickaxe mid-swing, the two child flights holding the sought nodes trenched to their bottoms behind him; Determination — pickaxe mid-swing, brows down and in, lids narrowed, lower lip over set jaw, head low, weight on front paw.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — Mid-depth beside the well wall's rung marks, donut in one hand; Wide-eyed surprise — brows shot up, round eyes, mouth open, head and chest snapped toward the lit rungs, donut forgotten.

[DATA] Root 1 children 2,3,4; 2 children 5,6; 4 child 7; 5 child 8. The route 8→5→2→1→4→7 is 3+2=5 edges.

[ODDITY] Each ring prints one rung on the well wall behind Gigabyte, and the two sought treads' rungs stay lit long after the rings pass.

[TONE] quiet suspense, medium: One lantern hung at the ancestor landing, its pool falling down the well, the upper flights left in shadow. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Search the whole tree for a route between them — the path only ever bends at their lowest common ancestor.)
```

## Recall probe (§15)
1. **Which room?** blue stairwell with an eight-node N-ary tree board
2. **Who is in it, doing what?** a teal lizard rippling downward from one landing, a badger trenching above him
3. **What is impossible?** both target paths glow back to shared ancestor 1 before the lengths add
4. **What does it mean?** find the LCA by DFS, then BFS down from it; distance is the two level counts added

## Encoder notes
Both views inspected full-size against Example 1. Exact eight unique labels, seven edges, target route and distance 5. Child arrays are zero-based indices. Density overflow: two fired owners, the depth-scale body and one witness justify four characters.
