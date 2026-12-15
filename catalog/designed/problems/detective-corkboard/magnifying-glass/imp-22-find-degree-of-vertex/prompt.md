# Find Degree of Vertex — memory room

> Easy · Graphs / Reference problems · pattern: Degree count from adjacency · O(1)
> Folder: `problems/detective-corkboard/magnifying-glass/imp-22-find-degree-of-vertex/` · legacy plate: `memory-scenes/problems/graphs/imp-22-find-degree-of-vertex.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an undirected graph as adjacency lists adj (each edge appears in both endpoints' rows) and a vertex v, return the degree of v, the number of edges touching it. For a directed graph given as in- and out-adjacency lists, return in-degree + out-degree.
- **Idea:** Undirected degree = neighbor count; directed = in + out.
- **Recipe:** Degree count from adjacency; Undirected degree = neighbor count; directed = in + out
- **Equation:** directed = in + out
- **Tags:** graph · **Shared code:** —

## The turn (five words)
**Degree is arrowheads both ways.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-22-find-degree-of-vertex",
  "setting": "detective-corkboard",
  "kit": "magnifying-glass",
  "settingLine": "Attic case room: sloped ceiling, one dormer, a cork wall of photos and string over bare boards.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "ness",
    "action": "Dinner-plate lens an inch from one photo's pin where four strings knot in, brush paused in her other hand, the rest of the board untouched.",
    "face": "Doubting lean — chin tucked, one eye narrowed to a slit, cheek pushed up, mouth pulled sideways, weight back on the far hip."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published query vertex 2 has adjacency [0,1,3,4], four distinct neighbors, so deg(2)=4. The six-node graph also includes road 4–5.",
  "modifiers": [],
  "props": [],
  "turn": "Degree is arrowheads both ways.",
  "oddity": "Under the lens exactly four distinct strings radiate from vertex 2 to 0, 1, 3, and 4; their count resolves instantly.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Even daylight wash from the dormer at the door side, slow dust, soft short shadows on the boards.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Scan the whole edge list to answer one vertex when its own row already holds the answer.",
  "probe": {
    "room": "a sloped attic case room with one dormer and a corkboard",
    "who": "a teen detective with a magnifying glass on one photo's pin",
    "impossible": "exactly four distinct strings glow out of vertex 2 under the lens",
    "means": "in this undirected adjacency list, vertex 2's degree is the length of row 2: four neighbours."
  },
  "notes": "Zero technique rules fire — the answer is the length of one adjacency row — so the structure-star fallback applies: the corkboard is the star under the magnifying glass, the frozen operation being the strings counted at one pin. Ness cast for investigative intent, and because Quest already stars the batch's other structure-star room. Direct contact under the lens and magnifying-glass is not a state beacon, so she takes the reaction; no witness. One character."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`detective-corkboard`](../../../../assets/settings/detective-corkboard/prompt.md) — Detective case room
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_273 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Attic case room: sloped ceiling, one dormer, a cork wall of photos and string over bare boards.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by NESS] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Dinner-plate lens an inch from one photo's pin where four strings knot in, brush paused in her other hand, the rest of the board untouched.; Doubting lean — chin tucked, one eye narrowed to a slit, cheek pushed up, mouth pulled sideways, weight back on the far hip.

[DATA] Published query vertex 2 has adjacency [0,1,3,4], four distinct neighbors, so deg(2)=4. The six-node graph also includes road 4–5.

[ODDITY] Under the lens exactly four distinct strings radiate from vertex 2 to 0, 1, 3, and 4; their count resolves instantly.

[TONE] steady craft, subtle: Even daylight wash from the dormer at the door side, slow dust, soft short shadows on the boards.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Scan the whole edge list to answer one vertex when its own row already holds the answer.)
```

## Recall probe (§15)
1. **Which room?** a sloped attic case room with one dormer and a corkboard
2. **Who is in it, doing what?** a teen detective with a magnifying glass on one photo's pin
3. **What is impossible?** exactly four distinct strings glow out of vertex 2 under the lens
4. **What does it mean?** in this undirected adjacency list, vertex 2's degree is the length of row 2: four neighbours.

## Encoder notes
Zero technique rules fire — the answer is the length of one adjacency row — so the structure-star fallback applies: the corkboard is the star under the magnifying glass, the frozen operation being the strings counted at one pin. Ness cast for investigative intent, and because Quest already stars the batch's other structure-star room. Direct contact under the lens and magnifying-glass is not a state beacon, so she takes the reaction; no witness. One character.
