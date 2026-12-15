# Swim in Rising Water — memory room

> Hard · Graphs / Reference problems · pattern: Dijkstra min-heap tracking max elevation · O(n² log n)
> Folder: `problems/trophy-shelf/shelf-rank/imp-5-swim-in-rising-water/` · legacy plate: `memory-scenes/problems/graphs/imp-5-swim-in-rising-water.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an n × n grid whose cells hold the distinct elevations 0 through n² − 1, return the least time t at which you can swim from the top-left cell to the bottom-right cell, moving only between 4-directionally adjacent cells whose elevations are at most t.
- **Idea:** Pop cell with lowest elevation; answer is max elevation on optimal path.
- **Recipe:** Dijkstra min-heap tracking max elevation; Pop cell with lowest elevation; answer is max elevation on optimal path
- **Tags:** graph, dijkstra, heap, grid · **Shared code:** guard-empty, dequeue, enqueue, running-best, swap, binary-search-mid, grid-dirs

## The turn (five words)
**Highest step crossed becomes answer**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-5-swim-in-rising-water",
  "setting": "trophy-shelf",
  "kit": "shelf-rank",
  "settingLine": "A flooded stone room holds four labeled stepping stones.",
  "anchor": {
    "owner": null,
    "beacon": "shelf-rank",
    "performer": "ness",
    "action": "A blue route crosses 0→2→3 as water reaches level 3.",
    "face": "Gatekeeper's appraisal: brows drawn down, chin tucked, lips pursed, eyes only on the top slot, one hand lifting, the other nudging."
  },
  "support": [],
  "cast": [
    "ness",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "on a stool at the shelf's end, donut in hand, water lapping over his boots",
    "face": "Wide-eyed surprise — brows shot up, round eyes, mouth open, chest snapped toward the climbing water, donut forgotten"
  },
  "null_marker": null,
  "data": "grid [[0,2],[1,3]], minimum time3.",
  "modifiers": [
    {
      "name": "Visited or seen",
      "where": "chips already pushed onto the shelf lie flipped to the opposite checker shade behind her"
    }
  ],
  "props": [],
  "turn": "Highest step crossed becomes answer",
  "oddity": "The water stands exactly level with the peg, and it climbs the instant her hand lifts a higher trophy.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One cold ceiling pool on the shelf, the flooded floor mirroring it, the corners of the hall dim.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n² log n)"
  },
  "trap": "Guess a water level and re-run a whole flood fill for every guess, when one heap pass settles the cells in elevation order.",
  "probe": {
    "room": "the flooded stone room with a four-stone grid",
    "who": "a teen detective lifting a chip-lashed trophy into the lowest slot and tipping the settled one out",
    "impossible": "rising water unlocking the path through the final elevation",
    "means": "a min-heap of frontier cells by elevation; pop the lowest, mark it, push its unvisited neighbours, and the answer is the highest elevation ever popped"
  },
  "notes": "Published Example 1 uses exactly 0,2,1,3. Old trophy room had no checkable grid."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`trophy-shelf`](../../../../assets/settings/trophy-shelf/prompt.md) — Trophy shelf
- Anchor beacon: [`shelf-rank`](../../../../assets/beacons/shelf-rank/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_353 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A flooded stone room holds four labeled stepping stones.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:shelf-rank performed by NESS] a trophy shelf in visible size order, the watched extreme in the top slot, a bin below (or an output row beside it); one hand lifting a trophy into or off the shelf, the other nudging the next — A blue route crosses 0→2→3 as water reaches level 3.; Gatekeeper's appraisal: brows drawn down, chin tucked, lips pursed, eyes only on the top slot, one hand lifting, the other nudging.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — on a stool at the shelf's end, donut in hand, water lapping over his boots; Wide-eyed surprise — brows shot up, round eyes, mouth open, chest snapped toward the climbing water, donut forgotten

[MODIFIERS] Visited or seen: chips already pushed onto the shelf lie flipped to the opposite checker shade behind her

[DATA] grid [[0,2],[1,3]], minimum time3.

[ODDITY] The water stands exactly level with the peg, and it climbs the instant her hand lifts a higher trophy.

[TONE] quiet suspense, medium: One cold ceiling pool on the shelf, the flooded floor mirroring it, the corners of the hall dim. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Guess a water level and re-run a whole flood fill for every guess, when one heap pass settles the cells in elevation order.)
```

## Recall probe (§15)
1. **Which room?** the flooded stone room with a four-stone grid
2. **Who is in it, doing what?** a teen detective lifting a chip-lashed trophy into the lowest slot and tipping the settled one out
3. **What is impossible?** rising water unlocking the path through the final elevation
4. **What does it mean?** a min-heap of frontier cells by elevation; pop the lowest, mark it, push its unvisited neighbours, and the answer is the highest elevation ever popped

## Encoder notes
Published Example 1 uses exactly 0,2,1,3. Old trophy room had no checkable grid.
