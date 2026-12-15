# BFS Shortest Reach — memory room

> Medium · Graphs / Reference problems · pattern: BFS from start node · O(V+E)
> Folder: `problems/partition-maze/gigabyte/imp-0-01-bfs-shortest-reach/` · legacy plate: `memory-scenes/problems/graphs/imp-0-01-bfs-shortest-reach.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given n nodes numbered 1..n, undirected edges [u, v] and a start node, return the shortest distance from start to every other node in node order — each edge counts 6, −1 if unreachable — leaving start itself out (all −1 if start is not in 1..n). The examples show the graph as 0-indexed adjacency lists with a 0-indexed start; the judge passes n = len(adj), 1-indexed edge pairs and start + 1.
- **Idea:** Standard BFS from start; distance = level × 6; initialize all distances to -1.
- **Recipe:** BFS from start node; Standard BFS from start; distance = level × 6; initialize all distances to -1
- **Tags:** graph, bfs · **Shared code:** guard-empty, dequeue, enqueue, neighbor-relax

## The turn (five words)
**each ring costs exactly six**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-0-01-bfs-shortest-reach",
  "setting": "partition-maze",
  "kit": "gigabyte",
  "settingLine": "Clipped hedge maze laid over a garden's graph plan, one gate, paving chips at every junction.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Just landed beside source 0; a BFS ripple reaches peers 1 and 2 together, then 3, then 4, while isolated 5 stays dark.",
    "face": "Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading."
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "one pace inside the gate on the side wall, a coil of garden twine over his shoulder, chest turned to the rising stones",
    "face": "Measured double-take — brows up, mouth closed, head and chest turned to the stones climbing out of the floor, one hand paused on the twine"
  },
  "null_marker": null,
  "data": "Published Example 1: six nodes 0..5, start 0, exactly five undirected edges 0–1, 0–2, 1–3, 2–3, 3–4; node 5 isolated. Distance chips for nodes 1..5 read 6, 6, 12, 18, -1, matching output [6,6,12,18,-1].",
  "modifiers": [
    {
      "name": "visited",
      "where": "nodes 1 and 2 share the first lit BFS layer, 3 the second, 4 the third, and isolated 5 remains dark"
    }
  ],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "a distance chip beside each non-source node: 1=6, 2=6, 3=12, 4=18, 5=-1"
    }
  ],
  "turn": "each ring costs exactly six",
  "oddity": "The ripple splits to light 1 and 2 at equal distance 6, then meets again at 3 and stops before isolated 5.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash raking in beside the gate at forty-five degrees, pollen drifting over the hedge tops.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(V+E)"
  },
  "trap": "Re-running a fresh search from every node instead of one queue-driven sweep out from the start.",
  "probe": {
    "room": "the clipped hedge maze laid over a garden graph plan",
    "who": "a teal lizard just landed at the gate, ripple rings running down the corridors",
    "impossible": "one ripple lights two first-layer nodes together and leaves isolated node 5 entirely dark",
    "means": "one queue from source 0; each edge adds six, giving [6,6,12,18,-1] for nodes 1..5"
  },
  "notes": "The six-node maze matches published Example 1 exactly. Source 0 reaches 1 and 2 in one edge each, node 3 in two edges, node 4 in three edges, and cannot reach isolated node 5. Each edge costs six, so the non-source output is [6,6,12,18,-1]. The graph traversal cost is O(V+E)."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Prop: [`checker-chip-state`](../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_395 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Clipped hedge maze laid over a garden's graph plan, one gate, paving chips at every junction.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Just landed beside source 0; a BFS ripple reaches peers 1 and 2 together, then 3, then 4, while isolated 5 stays dark.; Hunger-joy — mouth wide open in a grin, eyes crescent, belly forward, claws spread at the landing, rings spreading.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — one pace inside the gate on the side wall, a coil of garden twine over his shoulder, chest turned to the rising stones; Measured double-take — brows up, mouth closed, head and chest turned to the stones climbing out of the floor, one hand paused on the twine

[MODIFIERS] visited: nodes 1 and 2 share the first lit BFS layer, 3 the second, 4 the third, and isolated 5 remains dark · checker-chip-state: a distance chip beside each non-source node: 1=6, 2=6, 3=12, 4=18, 5=-1

[DATA] Published Example 1: six nodes 0..5, start 0, exactly five undirected edges 0–1, 0–2, 1–3, 2–3, 3–4; node 5 isolated. Distance chips for nodes 1..5 read 6, 6, 12, 18, -1, matching output [6,6,12,18,-1].

[ODDITY] The ripple splits to light 1 and 2 at equal distance 6, then meets again at 3 and stops before isolated 5.

[TONE] steady craft, medium: Warm even wash raking in beside the gate at forty-five degrees, pollen drifting over the hedge tops. Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Re-running a fresh search from every node instead of one queue-driven sweep out from the start.)
```

## Recall probe (§15)
1. **Which room?** the clipped hedge maze laid over a garden graph plan
2. **Who is in it, doing what?** a teal lizard just landed at the gate, ripple rings running down the corridors
3. **What is impossible?** one ripple lights two first-layer nodes together and leaves isolated node 5 entirely dark
4. **What does it mean?** one queue from source 0; each edge adds six, giving [6,6,12,18,-1] for nodes 1..5

## Encoder notes
The six-node maze matches published Example 1 exactly. Source 0 reaches 1 and 2 in one edge each, node 3 in two edges, node 4 in three edges, and cannot reach isolated node 5. Each edge costs six, so the non-source output is [6,6,12,18,-1]. The graph traversal cost is O(V+E).
