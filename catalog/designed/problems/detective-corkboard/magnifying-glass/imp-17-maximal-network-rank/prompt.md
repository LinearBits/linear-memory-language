# Maximal Network Rank — memory room

> Medium · Graphs / Reference problems · pattern: Degree counting + edge set · O(n²)
> Folder: `problems/detective-corkboard/magnifying-glass/imp-17-maximal-network-rank/` · legacy plate: `memory-scenes/problems/graphs/imp-17-maximal-network-rank.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given n cities labeled 0 to n − 1 and roads where roads[i] = [ai, bi] is a two-way road between ai and bi, return the maximal network rank: over all pairs of different cities, the largest number of roads connected to either city, where a road joining the two cities is counted once.
- **Idea:** For each pair (i,j): rank = deg[i] + deg[j] - (1 if edge(i,j) exists else 0).
- **Recipe:** Degree counting + edge set; For each pair (i,j): rank = deg[i] + deg[j] - (1 if edge(i,j) exists else 0)
- **Tags:** graph, greedy · **Shared code:** running-best, window-slide

## The turn (five words)
**Their shared road counts once.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-17-maximal-network-rank",
  "setting": "detective-corkboard",
  "kit": "magnifying-glass",
  "settingLine": "City-hall records room: marble floor, tall shuttered windows, a cork wall of town photos joined by taut string.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Dinner-plate lens an inch from the one string joining the two most-strung photos, brush paused in his other hand, desk pairs already pinned.",
    "face": "Flustered scramble — knees bent, arms juggling, mouth open, goggles and eyes turned to the string untying itself under the lens."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published five-city roads: 0–1, 0–2, 1–2, 1–3, 3–4. City 0 has degree 2, city 1 degree 3, and their shared road counts once: rank 2+3−1=4.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "the knot cluster at each photo's pin — more knots at the pin, higher degree"
    }
  ],
  "props": [
    {
      "id": "edge-list-on-the-desk",
      "where": "a loose stack of clipped photo pairs on the desk below, some already pinned up as strung photos"
    }
  ],
  "turn": "Their shared road counts once.",
  "oddity": "Under the lens the shared 0–1 road appears once even though it is counted in both city degrees.",
  "tone": {
    "register": "comic chaos",
    "intensity": "medium",
    "light": "Bright even door-side wash through the shutters, paper dust kicked up, hard short shadows on marble.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": "Add the two highest degrees and stop — the road they share has been counted twice.",
  "probe": {
    "room": "a marble city-hall records room with a corkboard of town photos",
    "who": "an explorer inspecting the shared road between cities 0 and 1",
    "impossible": "the shared road appears once when two degree counts are combined",
    "means": "count each town's roads, then for every pair add the two counts and subtract one if a road joins them."
  },
  "notes": "No technique rule fires — degree counting plus an edge set with a brute-force pair loop is pure structure. Structure-star fallback: the corkboard is the star under the magnifying glass, the frozen operation being the shared string counted once. Quest cast by personality (his only appearance in the batch). Direct contact and magnifying-glass is not a state beacon, so he takes the reaction and no witness is cast. One character."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`detective-corkboard`](../../../../assets/settings/detective-corkboard/prompt.md) — Detective case room
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`edge-list-on-the-desk`](../../../../assets/props/edge-list-on-the-desk/prompt.md) — build the adjacency list from the edge list before traversing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_317 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] City-hall records room: marble floor, tall shuttered windows, a cork wall of town photos joined by taut string.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Dinner-plate lens an inch from the one string joining the two most-strung photos, brush paused in his other hand, desk pairs already pinned.; Flustered scramble — knees bent, arms juggling, mouth open, goggles and eyes turned to the string untying itself under the lens.

[MODIFIERS] frequency counting: the knot cluster at each photo's pin — more knots at the pin, higher degree · edge-list-on-the-desk: a loose stack of clipped photo pairs on the desk below, some already pinned up as strung photos

[DATA] Published five-city roads: 0–1, 0–2, 1–2, 1–3, 3–4. City 0 has degree 2, city 1 degree 3, and their shared road counts once: rank 2+3−1=4.

[ODDITY] Under the lens the shared 0–1 road appears once even though it is counted in both city degrees.

[TONE] comic chaos, medium: Bright even door-side wash through the shutters, paper dust kicked up, hard short shadows on marble.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Add the two highest degrees and stop — the road they share has been counted twice.)
```

## Recall probe (§15)
1. **Which room?** a marble city-hall records room with a corkboard of town photos
2. **Who is in it, doing what?** an explorer inspecting the shared road between cities 0 and 1
3. **What is impossible?** the shared road appears once when two degree counts are combined
4. **What does it mean?** count each town's roads, then for every pair add the two counts and subtract one if a road joins them.

## Encoder notes
No technique rule fires — degree counting plus an edge set with a brute-force pair loop is pure structure. Structure-star fallback: the corkboard is the star under the magnifying glass, the frozen operation being the shared string counted once. Quest cast by personality (his only appearance in the batch). Direct contact and magnifying-glass is not a state beacon, so he takes the reaction and no witness is cast. One character.
