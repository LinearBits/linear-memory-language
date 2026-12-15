# Graph Traversal — memory room

> Medium · Graphs / Reference problems · pattern: DFS and BFS traversal · O(V+E)
> Folder: `problems/partition-maze/badger/imp-0-04-graph-traversal/` · legacy plate: `memory-scenes/problems/graphs/imp-0-04-graph-traversal.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given node 0 of an undirected graph built from adjacency lists adj, return the labels of all nodes reachable from it in visit order: graphTraversalDFS in recursive depth-first order and graphTraversalBFS in breadth-first order, each taking neighbors in list order.
- **Idea:** Visited set guards both; DFS recurses, BFS drains a queue.
- **Recipe:** DFS and BFS traversal; Visited set guards both; DFS recurses, BFS drains a queue
- **Tags:** graph, dfs, bfs · **Shared code:** guard-empty, dequeue, enqueue, node-struct, visited-mark

## The turn (five words)
**each run marks nodes once**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-0-04-graph-traversal",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "School gym maze of low vaulting benches over a graph plan, one doorway, pale scuffed rubber floor.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "The brown DFS trench records 0→1→3→2→4 on the five-node floor graph while Gigabyte's separate green BFS rings mark layers from source 0.",
    "face": "Determination — brows down and in, lids narrowed, lower lip pushed out over a set jaw, head low, shoulders driving, weight forward."
  },
  "support": [
    {
      "owner": "gigabyte",
      "beacon": null,
      "performer": null,
      "doing": "at the doorway, sending separate green BFS rings from 0 to first layer {1,2} and second layer {3,4}",
      "face": "Hunger-joy — mouth wide in a grin, eyes crescent, belly forward, claws spread at the landing"
    }
  ],
  "cast": [
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "beside the bench wall, looking from the green BFS rings to Badger's brown DFS trench",
    "face": "Shock — O-mouth, round eyes, brows shot up, both hands frozen at her chest"
  },
  "null_marker": null,
  "data": "Published Example 2: five nodes 0..4 with undirected edges 0–1, 0–2, 1–3, 2–3, 2–4. Starting at 0 and respecting neighbor order, BFS visits [0,1,2,3,4] and recursive DFS visits [0,1,3,2,4]. Each traversal uses its own fresh visited set.",
  "modifiers": [
    {
      "name": "visited",
      "where": "green rings mark BFS visits and brown trench marks DFS visits as two independent runs, each marking a node once"
    }
  ],
  "props": [],
  "turn": "each run marks nodes once",
  "oddity": "The same graph plays two different visit orders: green rings spread by layer while the brown trench follows one deep branch first.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Bright even wash from beside the doorway, chalk dust hanging in the raking beam, benches casting short shadows.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(V+E)"
  },
  "trap": "Walking the neighbours with no visited set at all — one cycle and the traversal never ends.",
  "probe": {
    "room": "the gym maze of low vaulting benches over a graph plan",
    "who": "a miner badger trenching one corridor deep while a lizard's ring rolls in from the doorway",
    "impossible": "one floor graph simultaneously shows a green layer walk and a brown deep walk with different orders",
    "means": "run DFS and BFS separately with fresh visited sets; on this graph BFS is [0,1,2,3,4] and DFS is [0,1,3,2,4]"
  },
  "notes": "The floor graph matches published Example 2 exactly. With adjacency-list order, BFS from 0 yields [0,1,2,3,4] and recursive DFS yields [0,1,3,2,4]. The green rings and brown trench visualize separate executions; sharing one visited set across sequential DFS and BFS would incorrectly make the second output empty. Each run costs O(V+E)."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support owner: [GIGABYTE](../../../../memory-language/characters/gigabyte/gigabyte.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_441 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] School gym maze of low vaulting benches over a graph plan, one doorway, pale scuffed rubber floor.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — The brown DFS trench records 0→1→3→2→4 on the five-node floor graph while Gigabyte's separate green BFS rings mark layers from source 0.; Determination — brows down and in, lids narrowed, lower lip pushed out over a set jaw, head low, shoulders driving, weight forward.

[OWNER:GIGABYTE] Gigabyte — chubby teal lizard-dinosaur, purple spines down the back, green glowing belly plate with a faint falling-dot pattern (no glyphs, no static, a soft self-glow that lights nothing), short arms, thick tail, crescent eyes; stop-motion puppet chibi proportions. — at the doorway, sending separate green BFS rings from 0 to first layer {1,2} and second layer {3,4}; Hunger-joy — mouth wide in a grin, eyes crescent, belly forward, claws spread at the landing

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — beside the bench wall, looking from the green BFS rings to Badger's brown DFS trench; Shock — O-mouth, round eyes, brows shot up, both hands frozen at her chest

[MODIFIERS] visited: green rings mark BFS visits and brown trench marks DFS visits as two independent runs, each marking a node once

[DATA] Published Example 2: five nodes 0..4 with undirected edges 0–1, 0–2, 1–3, 2–3, 2–4. Starting at 0 and respecting neighbor order, BFS visits [0,1,2,3,4] and recursive DFS visits [0,1,3,2,4]. Each traversal uses its own fresh visited set.

[ODDITY] The same graph plays two different visit orders: green rings spread by layer while the brown trench follows one deep branch first.

[TONE] comic chaos, theatrical: Bright even wash from beside the doorway, chalk dust hanging in the raking beam, benches casting short shadows. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walking the neighbours with no visited set at all — one cycle and the traversal never ends.)
```

## Recall probe (§15)
1. **Which room?** the gym maze of low vaulting benches over a graph plan
2. **Who is in it, doing what?** a miner badger trenching one corridor deep while a lizard's ring rolls in from the doorway
3. **What is impossible?** one floor graph simultaneously shows a green layer walk and a brown deep walk with different orders
4. **What does it mean?** run DFS and BFS separately with fresh visited sets; on this graph BFS is [0,1,2,3,4] and DFS is [0,1,3,2,4]

## Encoder notes
The floor graph matches published Example 2 exactly. With adjacency-list order, BFS from 0 yields [0,1,2,3,4] and recursive DFS yields [0,1,3,2,4]. The green rings and brown trench visualize separate executions; sharing one visited set across sequential DFS and BFS would incorrectly make the second output empty. Each run costs O(V+E).
