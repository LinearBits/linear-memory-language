# Union-Find · Kruskal MST — memory room

> Medium · Graphs / Weighted graphs · pattern: Kruskal minimum spanning tree with disjoint sets · O(E log E)
> Folder: `problems/detective-corkboard/shortest-rope/union-find/` · legacy plate: `memory-scenes/problems/graphs/union-find.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given n nodes and undirected weighted edges [u, v, w], return the edges of a minimum spanning tree (a minimum spanning forest if the graph is disconnected) in the order Kruskal accepts them — by weight, equal weights in input order — together with their total weight.
- **Idea:** sort edges by weight, union endpoints in different sets (add to tree), skip same-set edges (cycle).
- **Recipe:** sort edges by weight; find both roots; union different sets; stop after V − 1 edges
- **Tags:** graph, union-find, mst, greedy · **Shared code:** guard-empty, sort-call, prefix-sum

## The turn (five words)
**Cheapest rope unless it loops**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "union-find",
  "setting": "detective-corkboard",
  "kit": "shortest-rope",
  "settingLine": "Attic case room under a sloped ceiling: a corkboard holding the six-node weighted graph from published Example 2.",
  "anchor": {
    "owner": null,
    "beacon": "shortest-rope",
    "performer": "link",
    "action": "Kneeling beneath the board, Link pulls the fifth accepted gold rope taut after rejecting two gray ropes that would close cycles.",
    "face": "Appraising: one knee down, one eye narrowed to a slit, cheek pushed up, head tilted toward the ropes, lips pressed."
  },
  "support": [],
  "cast": [
    "link",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "beside the corkboard, a spool of unused rope held in both hands",
    "face": "Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the self-untying rope"
  },
  "null_marker": null,
  "data": "Published Example 2 has six nodes 0..5 and eight undirected weighted edges: 0–1:4, 0–2:3, 1–2:1, 1–3:2, 2–3:4, 3–4:2, 4–5:6, 2–5:5. Kruskal accepts 1–2:1, 1–3:2, 3–4:2, 0–2:3, 2–5:5 for MST total 13. Edges 0–1:4 and 2–3:4 are rejected cycles; 4–5:6 remains unprocessed after five accepted edges.",
  "modifiers": [
    {
      "name": "Sorting",
      "where": "eight labeled rope tickets identify the candidates; five gold ropes enter the MST, two gray ropes carry red cycle X marks, and the final gray rope remains unused"
    }
  ],
  "props": [
    {
      "id": "edge-list-on-the-desk",
      "where": "a readable edge list on the corkboard names exactly the eight published weighted pairs"
    }
  ],
  "turn": "Cheapest rope unless it loops",
  "oddity": "Each rope that would close a cycle grays out and gains a red X; the five taut gold ropes link all six photos for total weight 13.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden dormer shaft across the floorboards, dust motes above the tables, the corkboard in soft shadow.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(E log E)"
  },
  "trap": "Take the cheapest ropes in order without checking whether both ends already sit at one table, and tie a loop instead of a tree.",
  "probe": {
    "room": "the attic case room with a six-photo weighted graph on its corkboard",
    "who": "Link kneels with the fifth accepted rope while Leo watches the cycle ropes gray out",
    "impossible": "the two cycle-forming ropes mark themselves with red X signs while five gold ropes link all six photos",
    "means": "Kruskal accepts weights 1,2,2,3,5 for a five-edge MST totaling 13; it skips the weight-4 cycle edges and stops"
  },
  "notes": "The eight graph edges, rope tickets, and selected MST match published Example 2 exactly. Stable weight ordering accepts 1–2:1, 1–3:2, 3–4:2, 0–2:3, skips 0–1:4 and 2–3:4 as cycles, then accepts 2–5:5. The total is 13 and five edges span all six nodes, so the later 4–5:6 edge is unused rather than rejected. Sorting dominates at O(E log E)."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`detective-corkboard`](../../../../assets/settings/detective-corkboard/prompt.md) — Detective case room
- Anchor beacon: [`shortest-rope`](../../../../assets/beacons/shortest-rope/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`edge-list-on-the-desk`](../../../../assets/props/edge-list-on-the-desk/prompt.md) — build the adjacency list from the edge list before traversing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_395 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Attic case room under a sloped ceiling: a corkboard holding the six-node weighted graph from published Example 2.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:shortest-rope performed by LINK] separate tables, ropes of visibly different lengths on the floor between them, the shortest tied taut, one slack rope dropped; one knee down, fingers pinching two ropes — Kneeling beneath the board, Link pulls the fifth accepted gold rope taut after rejecting two gray ropes that would close cycles.; Appraising: one knee down.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — beside the corkboard, a spool of unused rope held in both hands; Caught thinking — brows up, mouth flattened.

[MODIFIERS] Sorting: eight labeled rope tickets identify the candidates; five gold ropes enter the MST, two gray ropes carry red cycle X marks, and the final gray rope remains unused · edge-list-on-the-desk: a readable edge list on the corkboard names exactly the eight published weighted pairs

[DATA] Published Example 2 has six nodes 0..5 and eight undirected weighted edges: 0–1:4, 0–2:3, 1–2:1, 1–3:2, 2–3:4, 3–4:2, 4–5:6, 2–5:5. Kruskal accepts 1–2:1, 1–3:2, 3–4:2, 0–2:3, 2–5:5 for MST total 13. Edges 0–1:4 and 2–3:4 are rejected cycles; 4–5:6 remains unprocessed after five accepted edges.

[ODDITY] Each rope that would close a cycle grays out and gains a red X; the five taut gold ropes link all six photos for total weight 13.

[TONE] warm triumph, medium: Golden dormer shaft across the floorboards, dust motes above the tables, the corkboard in soft shadow. Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Take the cheapest ropes in order without checking whether both ends already sit at one table, and tie a loop instead of a tree.)
```

## Recall probe (§15)
1. **Which room?** the attic case room with a six-photo weighted graph on its corkboard
2. **Who is in it, doing what?** Link kneels with the fifth accepted rope while Leo watches the cycle ropes gray out
3. **What is impossible?** the two cycle-forming ropes mark themselves with red X signs while five gold ropes link all six photos
4. **What does it mean?** Kruskal accepts weights 1,2,2,3,5 for a five-edge MST totaling 13; it skips the weight-4 cycle edges and stops

## Encoder notes
The eight graph edges, rope tickets, and selected MST match published Example 2 exactly. Stable weight ordering accepts 1–2:1, 1–3:2, 3–4:2, 0–2:3, skips 0–1:4 and 2–3:4 as cycles, then accepts 2–5:5. The total is 13 and five edges span all six nodes, so the later 4–5:6 edge is unused rather than rejected. Sorting dominates at O(E log E).
