# Find Shortest Path with BFS — memory room

> Medium · Graphs / Reference problems · pattern: BFS shortest path unweighted · O(V+E)
> Folder: `problems/partition-maze/gigabyte/imp-0-03-find-shortest-path-with-bfs/` · legacy plate: `memory-scenes/problems/graphs/imp-0-03-find-shortest-path-with-bfs.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an unweighted, undirected graph as adjacency lists adj and two nodes src and dst, return the nodes of a shortest path from src to dst in order (src first, dst last), or null if dst cannot be reached.
- **Idea:** BFS fills dist[] and pred[]; rebuild the path from dest backwards.
- **Recipe:** BFS shortest path unweighted; BFS fills dist[] and pred[]; rebuild the path from dest backwards
- **Tags:** graph, bfs · **Shared code:** dequeue, enqueue, hashmap-count, neighbor-relax

## The turn (five words)
**walk back the parent trail**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-0-03-find-shortest-path-with-bfs",
  "setting": "partition-maze",
  "kit": "gigabyte",
  "settingLine": "Stone cellar maze, low mortared partitions over a graph plan, a lantern alcove at the far junction.",
  "anchor": {
    "owner": "gigabyte",
    "beacon": null,
    "performer": null,
    "action": "Standing on source slab 0 as a green predecessor trail runs through 2 and 6 to destination 5 in three edges.",
    "face": "Hunger-joy — grin wide, eyes crescent-happy, belly plate forward, claws spread on the landing slab, rings spreading outward."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "beside the mortared partition, one hand at her chin as she studies the green predecessor trail",
    "face": "Doubting lean — brows up, head craned back, mouth open a slit, weight rocked onto the back heel, both eyes on the shortest path"
  },
  "null_marker": null,
  "data": "Published Example 1: seven nodes 0..6, undirected edges 0–1, 0–2, 1–3, 2–3, 2–6, 3–4, 4–5, 5–6. Source 0, destination 5. The highlighted shortest path is [0,2,6,5], three edges; the reverse predecessor chain is 5←6←2←0.",
  "modifiers": [
    {
      "name": "visited",
      "where": "the three edges 0–2, 2–6, 6–5 glow green as the recorded shortest predecessor trail"
    }
  ],
  "props": [],
  "turn": "walk back the parent trail",
  "oddity": "The recorded predecessor trail glows backward from destination 5 through 6 and 2 to source 0, exposing the three-edge route.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One lantern pool deep at the destination alcove, cold shadow stretching back down the corridors.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(V+E)"
  },
  "trap": "Reaching for depth-first search — it finds a path, but not the one with the fewest edges.",
  "probe": {
    "room": "the stone cellar maze with a lantern alcove at the far junction",
    "who": "a teal lizard landed on the entrance slab, rings running to the lit alcove",
    "impossible": "the green trail glows backward from 5 through 6 and 2 to 0",
    "means": "BFS records predecessors and returns shortest path [0,2,6,5] after three edges"
  },
  "notes": "The seven-node maze matches published Example 1 exactly. Its eight undirected edges include the lit 0–2–6–5 route of length three; routes through nodes 3 and 4 take more edges. The reverse predecessor plaque 5←6←2←0 reconstructs the same path. All seven nodes are reachable, so no empty-slot or unreachable-node cue appears. BFS costs O(V+E) time and O(V) space."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_366 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Stone cellar maze, low mortared partitions over a graph plan, a lantern alcove at the far junction.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — Standing on source slab 0 as a green predecessor trail runs through 2 and 6 to destination 5 in three edges.; Hunger-joy — grin wide, eyes crescent-happy, belly plate forward, claws spread on the landing slab, rings spreading outward.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — beside the mortared partition, one hand at her chin as she studies the green predecessor trail; Doubting lean — brows up, head craned back, mouth open a slit, weight rocked onto the back heel, both eyes on the shortest path

[MODIFIERS] visited: the three edges 0–2, 2–6, 6–5 glow green as the recorded shortest predecessor trail

[DATA] Published Example 1: seven nodes 0..6, undirected edges 0–1, 0–2, 1–3, 2–3, 2–6, 3–4, 4–5, 5–6. Source 0, destination 5. The highlighted shortest path is [0,2,6,5], three edges; the reverse predecessor chain is 5←6←2←0.

[ODDITY] The recorded predecessor trail glows backward from destination 5 through 6 and 2 to source 0, exposing the three-edge route.

[TONE] quiet suspense, medium: One lantern pool deep at the destination alcove, cold shadow stretching back down the corridors. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only NESS reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Reaching for depth-first search — it finds a path, but not the one with the fewest edges.)
```

## Recall probe (§15)
1. **Which room?** the stone cellar maze with a lantern alcove at the far junction
2. **Who is in it, doing what?** a teal lizard landed on the entrance slab, rings running to the lit alcove
3. **What is impossible?** the green trail glows backward from 5 through 6 and 2 to 0
4. **What does it mean?** BFS records predecessors and returns shortest path [0,2,6,5] after three edges

## Encoder notes
The seven-node maze matches published Example 1 exactly. Its eight undirected edges include the lit 0–2–6–5 route of length three; routes through nodes 3 and 4 take more edges. The reverse predecessor plaque 5←6←2←0 reconstructs the same path. All seven nodes are reachable, so no empty-slot or unreachable-node cue appears. BFS costs O(V+E) time and O(V) space.
