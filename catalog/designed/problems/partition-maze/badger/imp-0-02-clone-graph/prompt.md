# Clone Graph — memory room

> Medium · Graphs / Reference problems · pattern: DFS clone with hash map · O(V+E)
> Folder: `problems/partition-maze/badger/imp-0-02-clone-graph/` · legacy plate: `memory-scenes/problems/graphs/imp-0-02-clone-graph.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given node 0 of an undirected graph built from adjacency lists adj (node i has label i and neighbors adj[i] in that order), return a deep copy of every node reachable from it with the same labels and neighbor order, sharing no node with the original; return null when the graph is empty.
- **Idea:** Map original→copy; memo the copy before recursing into neighbors.
- **Recipe:** DFS clone with hash map; Map original→copy; memo the copy before recursing into neighbors
- **Tags:** graph, dfs, hash-table · **Shared code:** guard-empty, dequeue, enqueue, node-struct, memo-hit

## The turn (five words)
**copy first, then recurse in**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-0-02-clone-graph",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "Open-plan office of waist-high felt partitions over a graph plan; a small key pegboard by the single entrance.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Pickaxe mid-swing along the aisle between the original four-node square and its separate cloned square; all four copies are registered before revisiting a neighbor.",
    "face": "Determination — brows down and in, lids narrowed, lower lip over a set jaw, head low, shoulders driving, headlamp steady."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace inside the entrance on the side wall, a spare felt panel under his arm, body turned to the twin aisle",
    "face": "Wince — shoulders up, teeth showing, eyes narrowed, head turned to the twin panel rising beside Badger, free hand half-raised"
  },
  "null_marker": null,
  "data": "Published Example 2: original undirected cycle with nodes 0,1,2,3 and edges 0–1, 1–2, 2–3, 3–0. A separate clone has nodes 0′,1′,2′,3′ and corresponding four edges with no cross-graph edge. Four pegboard mappings 0→0′, 1→1′, 2→2′, 3→3′ each have a pouch labeled with the cloned node; output is 4 cloned.",
  "modifiers": [
    {
      "name": "visited",
      "where": "all four mapping tags and clone pouches are filled, so a revisited square node returns its existing copy"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "the entrance pegboard has exactly four keyed tags 0→0′, 1→1′, 2→2′, 3→3′ and four clone pouches beneath them"
    }
  ],
  "turn": "copy first, then recurse in",
  "oddity": "Each panel his pickaxe strikes grows an identical twin panel in the empty aisle beside him before he walks into it.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim office; the self-lit twin aisle is the room's only primary source, dust hanging motionless.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(V+E)"
  },
  "trap": "Recursing into the neighbours before recording the copy — a cycle in the graph clones forever.",
  "probe": {
    "room": "the felt-partition office maze with a key pegboard at the entrance",
    "who": "a miner badger trenching cell to cell, headlamp on the next panel",
    "impossible": "an identical twin panel growing in the aisle before he has walked into it",
    "means": "register each of 0′,1′,2′,3′ before recursing; revisiting the original cycle returns the same copy and yields 4 cloned nodes"
  },
  "notes": "Both floor graphs match published Example 2: adjacency [[1,3],[0,2],[1,3],[0,2]]. The right graph is a deep copy with primes on its four node labels and no edge to the original. Four map entries and clone pouches make memoization visible. A copy enters the map before DFS visits its neighbors, so the cycle terminates with exactly four cloned nodes."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_397 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Open-plan office of waist-high felt partitions over a graph plan; a small key pegboard by the single entrance.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Pickaxe mid-swing along the aisle between the original four-node square and its separate cloned square; all four copies are registered before revisiting a neighbor.; Determination — brows down and in, lids narrowed.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace inside the entrance on the side wall, a spare felt panel under his arm, body turned to the twin aisle; Wince — shoulders up, teeth showing.

[MODIFIERS] visited: all four mapping tags and clone pouches are filled, so a revisited square node returns its existing copy · map-bare-tag-vs-keyed-tag: the entrance pegboard has exactly four keyed tags 0→0′, 1→1′, 2→2′, 3→3′ and four clone pouches beneath them

[DATA] Published Example 2: original undirected cycle with nodes 0,1,2,3 and edges 0–1, 1–2, 2–3, 3–0. A separate clone has nodes 0′,1′,2′,3′ and corresponding four edges with no cross-graph edge. Four pegboard mappings 0→0′, 1→1′, 2→2′, 3→3′ each have a pouch labeled with the cloned node; output is 4 cloned.

[ODDITY] Each panel his pickaxe strikes grows an identical twin panel in the empty aisle beside him before he walks into it.

[TONE] hushed wonder, theatrical: Cool dim office; the self-lit twin aisle is the room's only primary source, dust hanging motionless. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recursing into the neighbours before recording the copy — a cycle in the graph clones forever.)
```

## Recall probe (§15)
1. **Which room?** the felt-partition office maze with a key pegboard at the entrance
2. **Who is in it, doing what?** a miner badger trenching cell to cell, headlamp on the next panel
3. **What is impossible?** an identical twin panel growing in the aisle before he has walked into it
4. **What does it mean?** register each of 0′,1′,2′,3′ before recursing; revisiting the original cycle returns the same copy and yields 4 cloned nodes

## Encoder notes
Both floor graphs match published Example 2: adjacency [[1,3],[0,2],[1,3],[0,2]]. The right graph is a deep copy with primes on its four node labels and no edge to the original. Four map entries and clone pouches make memoization visible. A copy enters the map before DFS visits its neighbors, so the cycle terminates with exactly four cloned nodes.
