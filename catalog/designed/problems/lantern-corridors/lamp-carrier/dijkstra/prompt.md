# Find Shortest Path with Dijkstra's — memory room

> Medium · Graphs / Weighted graphs · pattern: Dijkstra min-heap · O((V+E) log V)
> Folder: `problems/lantern-corridors/lamp-carrier/dijkstra/` · legacy plate: `memory-scenes/problems/graphs/dijkstra.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an undirected graph with n nodes and weighted edges [u, v, w] (w ≥ 0), passed to the solution as adjacency lists of (next, weight) pairs, and a source node src, return dist where dist[i] is the length of the shortest path from src to node i (2⁶³ − 1 for unreachable nodes); an example's target only picks the route the animation traces.
- **Idea:** Repeatedly pick the nearest unused node and relax its edges.
- **Recipe:** Dijkstra min-heap; Repeatedly pick the nearest unused node and relax its edges
- **Tags:** graph, dijkstra, heap · **Shared code:** —

## The turn (five words)
**Nearest unsettled corridor settles next**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "dijkstra",
  "setting": "lantern-corridors",
  "kit": "lamp-carrier",
  "settingLine": "Lantern corridor junction facing an engraved five-node weighted map of the published second example.",
  "anchor": {
    "owner": null,
    "beacon": "lamp-carrier",
    "performer": "ness",
    "action": "Lamp raised at the junction while the map reveals the cheaper four-edge route from source 4 through 2, 0, and 3 to target 1.",
    "face": "Held-breath focus: brows level, lids wide, mouth closed, head turned to the best route on the map, lamp raised, weight on the toes."
  },
  "support": [],
  "cast": [
    "ness",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "beside the map, a coil of measuring line over his shoulder",
    "face": "Measured double-take — brows up, mouth closed, head and chest turned to the cheaper four-edge detour, weight back on the heels"
  },
  "null_marker": null,
  "data": "Exactly published Example 2: undirected weighted edges 4–2:1, 2–0:1, 4–1:6, 2–1:4, 0–3:1, 1–3:1, 2–3:5; source 4, target 1. The best route 4→2→0→3→1 costs 4, beating direct weight 6. Full distance vector in node order 0..4 is [2,4,1,3,0].",
  "modifiers": [
    {
      "name": "Visited or seen",
      "where": "the best-known distances on the map brighten as Ness relaxes weighted edges; a finished distance stays steady"
    }
  ],
  "props": [],
  "turn": "Nearest unsettled corridor settles next",
  "oddity": "The four-edge detour from 4 to 1 glows brighter than the short-looking direct edge of weight 6, because its four weights sum to 4.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "Warm wall lanterns illuminate the engraved weighted map, with the four-edge detour subtly brightest.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O((V+E) log V)"
  },
  "trap": "Use plain BFS by hop count and take direct 4–1 weight 6, missing the four-edge route of total weight 4.",
  "probe": {
    "room": "the lantern corridor junction with a five-node weighted map",
    "who": "Ness holds up her lamp beside the map while H measures the best route",
    "impossible": "the four-edge route 4→2→0→3→1 outshines the direct 4–1 edge",
    "means": "use a min-heap to relax edges; 1+1+1+1=4 beats direct 6 and the full result is [2,4,1,3,0]"
  },
  "notes": "The engraved map and edge list agree exactly with published Example 2; its seven edges are undirected and nonnegative. Source 4 has shortest distances [2,4,1,3,0] for nodes 0..4. The 4→2→0→3→1 route to target 1 costs 4, beating the direct 4–1 weight 6. A binary heap gives the exact climb O((V+E) log V)."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`lantern-corridors`](../../../../assets/settings/lantern-corridors/prompt.md) — Lantern corridor junction
- Anchor beacon: [`lamp-carrier`](../../../../assets/beacons/lamp-carrier/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_396 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Lantern corridor junction facing an engraved five-node weighted map of the published second example.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:lamp-carrier performed by NESS] a lamp held up at shoulder height against open space at a junction of corridors of different lengths, each with its own lamp — Lamp raised at the junction while the map reveals the cheaper four-edge route from source 4 through 2, 0, and 3 to target 1.; Held-breath focus: brows level, lids wide, mouth closed, head turned to the best route on the map, lamp raised, weight on the toes.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — beside the map, a coil of measuring line over his shoulder; Measured double-take — brows up, mouth closed, head and chest turned to the cheaper four-edge detour, weight back on the heels

[MODIFIERS] Visited or seen: the best-known distances on the map brighten as Ness relaxes weighted edges; a finished distance stays steady

[DATA] Exactly published Example 2: undirected weighted edges 4–2:1, 2–0:1, 4–1:6, 2–1:4, 0–3:1, 1–3:1, 2–3:5; source 4, target 1. The best route 4→2→0→3→1 costs 4, beating direct weight 6. Full distance vector in node order 0..4 is [2,4,1,3,0].

[ODDITY] The four-edge detour from 4 to 1 glows brighter than the short-looking direct edge of weight 6, because its four weights sum to 4.

[TONE] quiet suspense, subtle: Warm wall lanterns illuminate the engraved weighted map, with the four-edge detour subtly brightest. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Use plain BFS by hop count and take direct 4–1 weight 6, missing the four-edge route of total weight 4.)
```

## Recall probe (§15)
1. **Which room?** the lantern corridor junction with a five-node weighted map
2. **Who is in it, doing what?** Ness holds up her lamp beside the map while H measures the best route
3. **What is impossible?** the four-edge route 4→2→0→3→1 outshines the direct 4–1 edge
4. **What does it mean?** use a min-heap to relax edges; 1+1+1+1=4 beats direct 6 and the full result is [2,4,1,3,0]

## Encoder notes
The engraved map and edge list agree exactly with published Example 2; its seven edges are undirected and nonnegative. Source 4 has shortest distances [2,4,1,3,0] for nodes 0..4. The 4→2→0→3→1 route to target 1 costs 4, beating the direct 4–1 weight 6. A binary heap gives the exact climb O((V+E) log V).
