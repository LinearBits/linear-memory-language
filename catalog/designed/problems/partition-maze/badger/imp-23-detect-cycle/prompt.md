# Detect Cycle — memory room

> Medium · Graphs / Reference problems · pattern: Cycle detection DFS · O(V+E)
> Folder: `problems/partition-maze/badger/imp-23-detect-cycle/` · legacy plate: `memory-scenes/problems/graphs/imp-23-detect-cycle.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a directed graph as adjacency lists adj (adj[u] lists every v with an edge u → v), return true if it contains a directed cycle and false otherwise. The undirected version, where each edge is listed in both endpoints' rows, asks the same about an undirected cycle.
- **Idea:** Undirected: a visited non-parent neighbor; directed: an edge into a node still being visited.
- **Recipe:** Cycle detection DFS; Undirected: a visited non-parent neighbor; directed: an edge into a node still being visited
- **Tags:** graph, dfs · **Shared code:** guard-empty, dequeue, enqueue, visited-mark, union-find

## The turn (five words)
**A gray node closes the loop.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-23-detect-cycle",
  "setting": "partition-maze",
  "kit": "badger",
  "settingLine": "Flooded brick cellar: waist-high iron panels laid over the plan, one stair door, a low vaulted ceiling.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Pickaxe mid-swing into the next open cell, trench behind him running into a closed loop of itself, one dead-end trench chalk-Xed aside.",
    "face": "Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight driving onto the front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": "looping-footprints",
      "performer": "bruno",
      "doing": "stopped mid-stride on a closed ring of his own prints, his fresh boot landing inside an older print",
      "face": "Been here before — brows up, mouth slightly open, head down at the old print under his boot, weight caught back."
    }
  ],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "a pace inside on the side wall, a lantern hooked over his arm",
    "face": "Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the tightening ring, weight rocked back."
  },
  "null_marker": null,
  "data": "Published five-node directed graph has edges 0→1, 1→2, 2→0, 2→3, 3→4. The 0→1→2→0 loop makes cycle=true; the 2→3→4 tail has no return edge.",
  "modifiers": [
    {
      "name": "visited",
      "where": "Badger's trench and the darkened panels behind him; the cell he is still inside wears its chip standing on edge"
    }
  ],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "the numbered floor chips patterned like the plan, one standing on edge for a cell still being visited"
    }
  ],
  "turn": "A gray node closes the loop.",
  "oddity": "Bruno's fresh print lands inside an older one and the whole ring of prints pulls tight like a drawstring around Badger's trench.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Cold light from the stair door raking low across the water-sheened floor; short hard shadows off the iron panels.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(V+E)"
  },
  "trap": "Call every visited node a cycle, even when it is fully finished and no longer on the DFS stack.",
  "probe": {
    "room": "a flooded brick cellar mazed with waist-high iron panels",
    "who": "a miner badger trenching ahead while a big bearded man stands stopped on a ring of prints",
    "impossible": "the ring of footprints pulling tight like a drawstring around the trench",
    "means": "for this directed graph, DFS detects a cycle when an edge returns to a node still on the recursion stack, as 2→0 does."
  },
  "notes": "Two traversal-rung rules fire: Badger (DFS, binding) and looping-footprints (cycle by a visited-set hit). Same rung, so the action-beats-the-moment tiebreak applies — the walk anchors, the been-here-before moment supports. Owner walking a graph ⇒ partition-maze; architecture kept distinct from the batch's other maze rooms. Bruno cast for the planted stance on the ring; looping-footprints is a state beacon whose face is never replaced, and Badger keeps his fixed face, so Leo is cast beacon-free as witness. Three characters."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`looping-footprints`](../../../../assets/beacons/looping-footprints/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`checker-chip-state`](../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_454 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Flooded brick cellar: waist-high iron panels laid over the plan, one stair door, a low vaulted ceiling.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Pickaxe mid-swing into the next open cell, trench behind him running into a closed loop of itself, one dead-end trench chalk-Xed aside.; Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight driving onto the front paw.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:looping-footprints performed by BRUNO] a closed ring of one walker's footprints on the floor, the walker stopped on it, the fresh print landing inside an older one — stopped mid-stride on a closed ring of his own prints, his fresh boot landing inside an older print; Been here before — brows up, mouth slightly open, head down at the old print under his boot, weight caught back.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — a pace inside on the side wall, a lantern hooked over his arm; Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the tightening ring, weight rocked back.

[MODIFIERS] visited: Badger's trench and the darkened panels behind him; the cell he is still inside wears its chip standing on edge · checker-chip-state: the numbered floor chips patterned like the plan, one standing on edge for a cell still being visited

[DATA] Published five-node directed graph has edges 0→1, 1→2, 2→0, 2→3, 3→4. The 0→1→2→0 loop makes cycle=true; the 2→3→4 tail has no return edge.

[ODDITY] Bruno's fresh print lands inside an older one and the whole ring of prints pulls tight like a drawstring around Badger's trench.

[TONE] comic chaos, theatrical: Cold light from the stair door raking low across the water-sheened floor; short hard shadows off the iron panels. Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Call every visited node a cycle, even when it is fully finished and no longer on the DFS stack.)
```

## Recall probe (§15)
1. **Which room?** a flooded brick cellar mazed with waist-high iron panels
2. **Who is in it, doing what?** a miner badger trenching ahead while a big bearded man stands stopped on a ring of prints
3. **What is impossible?** the ring of footprints pulling tight like a drawstring around the trench
4. **What does it mean?** for this directed graph, DFS detects a cycle when an edge returns to a node still on the recursion stack, as 2→0 does.

## Encoder notes
Two traversal-rung rules fire: Badger (DFS, binding) and looping-footprints (cycle by a visited-set hit). Same rung, so the action-beats-the-moment tiebreak applies — the walk anchors, the been-here-before moment supports. Owner walking a graph ⇒ partition-maze; architecture kept distinct from the batch's other maze rooms. Bruno cast for the planted stance on the ring; looping-footprints is a state beacon whose face is never replaced, and Badger keeps his fixed face, so Leo is cast beacon-free as witness. Three characters.
