# Is Graph Bipartite? — memory room

> Medium · Graphs / Traversal & coloring · pattern: BFS 2-coloring · O(V+E)
> Folder: `problems/partition-maze/gigabyte/is-bipartite/` · legacy plate: `memory-scenes/problems/graphs/is-bipartite.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an undirected graph as adjacency lists adj (adj[v] lists the neighbors of node v, nodes 0..n−1), return true if its nodes can be split into two groups so that every edge joins nodes from different groups, otherwise false.
- **Idea:** BFS paints neighbors the opposite color; a same-color edge fails.
- **Recipe:** BFS 2-coloring; BFS paints neighbors the opposite color; a same-color edge fails
- **Tags:** graph, bfs, coloring, queue · **Shared code:** —

## The turn (five words)
**Same-ring neighbours break it**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "is-bipartite",
  "setting": "partition-maze",
  "kit": "gigabyte",
  "settingLine": "A low hedge maze behind a large three-node triangle at the entrance, with each corridor edge visible.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Gigabyte points at the cracked edge joining nodes 0 and 2 after the BFS coloring gives both nodes the same blue sunken ring.",
    "face": "Hunger-joy: mouth wide open in a grin, eyes on the conflicting edge, belly forward, one short claw pointing."
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "beside the maze entrance, holding one pink donut and looking at the buckled 0–2 edge",
    "face": "Wide-eyed surprise — brows shot up, round eyes, mouth open, chest snapped toward the buckling corridor, grip loosened"
  },
  "null_marker": null,
  "data": "The published false example is the three-node triangle: adjacency 0:[1,2], 1:[0,2], 2:[0,1]. Node 0 and node 2 have matching blue sunken rings, node 1 has a contrasting red raised ring, and the 0–2 edge joins same-color endpoints. The result plaque reads BIPARTITE: FALSE. No fourth node is present.",
  "modifiers": [
    {
      "name": "Visited or seen",
      "where": "each visited node has a visible ring: 0 and 2 match in both blue color and sunken shape, while 1 contrasts with a red raised ring"
    }
  ],
  "props": [],
  "turn": "Same-ring neighbours break it",
  "oddity": "The 0–2 corridor joins two blue sunken-ring nodes and buckles upward with a red crack, exposing the coloring conflict.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One lantern pool at the maze entrance, hedge tops catching it, the far corridors held in shadow.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(V+E)"
  },
  "trap": "Hunt for an odd cycle by enumerating cycles, when one colouring sweep from each unvisited cell answers it.",
  "probe": {
    "room": "the low hedge maze laid over a graph plan",
    "who": "Gigabyte points at the cracked 0–2 edge while Ben reacts with his donut in hand",
    "impossible": "the edge between two matching blue sunken-ring nodes cracks and buckles by itself",
    "means": "BFS two-colors every component; the triangle 0–1–2–0 has a same-color 0–2 edge, so this example is false"
  },
  "notes": "The displayed graph exactly matches the published false example: three nodes and three undirected edges. Matching sunken rings on 0 and 2 support the same-color conflict even in grayscale; node 1 has a raised contrasting ring. The connected example uses one BFS, while the solution still restarts from every unvisited component on other inputs. The straight climb picture encodes linear work in graph input size n=V+E, without an O(n) sign that could be mistaken for vertex-only cost."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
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

[SETTING] A low hedge maze behind a large three-node triangle at the entrance, with each corridor edge visible.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Gigabyte points at the cracked edge joining nodes 0 and 2 after the BFS coloring gives both nodes the same blue sunken ring.; Hunger-joy: mouth wide open in a grin, eyes on the conflicting edge, belly forward, one short claw pointing.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — beside the maze entrance, holding one pink donut and looking at the buckled 0–2 edge; Wide-eyed surprise — brows shot up, round eyes, mouth open, chest snapped toward the buckling corridor, grip loosened

[MODIFIERS] Visited or seen: each visited node has a visible ring: 0 and 2 match in both blue color and sunken shape, while 1 contrasts with a red raised ring

[DATA] The published false example is the three-node triangle: adjacency 0:[1,2], 1:[0,2], 2:[0,1]. Node 0 and node 2 have matching blue sunken rings, node 1 has a contrasting red raised ring, and the 0–2 edge joins same-color endpoints. The result plaque reads BIPARTITE: FALSE. No fourth node is present.

[ODDITY] The 0–2 corridor joins two blue sunken-ring nodes and buckles upward with a red crack, exposing the coloring conflict.

[TONE] quiet suspense, medium: One lantern pool at the maze entrance, hedge tops catching it, the far corridors held in shadow. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Hunt for an odd cycle by enumerating cycles, when one colouring sweep from each unvisited cell answers it.)
```

## Recall probe (§15)
1. **Which room?** the low hedge maze laid over a graph plan
2. **Who is in it, doing what?** Gigabyte points at the cracked 0–2 edge while Ben reacts with his donut in hand
3. **What is impossible?** the edge between two matching blue sunken-ring nodes cracks and buckles by itself
4. **What does it mean?** BFS two-colors every component; the triangle 0–1–2–0 has a same-color 0–2 edge, so this example is false

## Encoder notes
The displayed graph exactly matches the published false example: three nodes and three undirected edges. Matching sunken rings on 0 and 2 support the same-color conflict even in grayscale; node 1 has a raised contrasting ring. The connected example uses one BFS, while the solution still restarts from every unvisited component on other inputs. The straight climb picture encodes linear work in graph input size n=V+E, without an O(n) sign that could be mistaken for vertex-only cost.
