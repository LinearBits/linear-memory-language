# Find K closest to center — memory room

> Easy · Hash Maps / Hash maps · pattern: Sort by distance to origin · O(n log n)
> Folder: `problems/pantry-run/magnifying-glass/prep-hash-maps-find-k-closest-to-center/` · legacy plate: `memory-scenes/problems/hash-maps/find-k-closest-to-center.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of integer points and an integer k, return the k points closest to the origin (0, 0) by Euclidean distance, in any order.
- **Idea:** Sort points by squared distance, take the first k.
- **Recipe:** compare x*x+y*y (no sqrt); slice [:k]
- **Tags:** hash-map, sorting · **Shared code:** dequeue, enqueue, sort-call, running-best, swap

## The turn (five words)
**Sort by distance, keep first k**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-hash-maps-find-k-closest-to-center",
  "setting": "pantry-run",
  "kit": "magnifying-glass",
  "settingLine": "Round pantry, a target mat and center peg on the floor, one bin run curving along the wall toward the light.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "leo",
    "action": "Leo checks squared distance labels 1,8,10,89, then sets the cut after the second puck and takes (0,1),(-2,2).",
    "face": "Caught thinking: brows up, mouth flattened, brush-hand finger to chin, head and shoulders tipped toward the reeling cords, weight rocked back."
  },
  "support": [],
  "cast": [
    "leo"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Input points [(1,3),(-2,2),(5,8),(0,1)], k=2. Squared distances are 10,8,89,1; sorted points are (0,1),(−2,2),(1,3),(5,8), so the first two are (0,1),(-2,2).",
  "modifiers": [
    {
      "name": "sorting",
      "where": "comparator keyed by a visible rule: the pucks sit in the bins by cord length to the center peg, shortest first; no hand does the sort"
    }
  ],
  "props": [],
  "turn": "Sort by distance, keep first k",
  "oddity": "The two selected pucks pull their shortest cords tight at the center peg while the longer pair stays beyond the cut.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "medium",
    "light": "Cool dim pantry, the center peg's pale glow the single source, cords catching it, still air.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": null,
  "probe": {
    "room": "the round pantry with a target mat and center peg",
    "who": "a small boy in huge glasses with a lens on the seam after the second bin",
    "impossible": "pucks reeling back to the peg down self-winding cords",
    "means": "sort by x*x + y*y, no sqrt; return the first k"
  },
  "notes": "Techniques: a sort keyed by squared distance and a slice — no owner or technique beacon fires, so structure-star: magnifying-glass over the sorted run's cut after k (the slice frozen). Sorting modifier keyed by cord length (comparator = visible rule; squared vs rooted distance orders the same, ridden in the probe). Leo cast for variety after Quest. Direct contact (the cords reel across the lens): Leo takes the reaction, solo cast. Hushed wonder, medium: the peg is the single primary source (deep-source exception named). Element count 4. Worked-example audit: Exact Learn input has four coordinates (1,3),(-2,2),(5,8),(0,1); squared distances 10,8,89,1 lead to output (0,1),(-2,2). Prior room used unrelated coordinates."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)

## Render prompt — paste-ready (§12 order)

_275 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Round pantry, a target mat and center peg on the floor, one bin run curving along the wall toward the light.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by LEO] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Leo checks squared distance labels 1,8,10,89, then sets the cut after the second puck and takes (0,1),(-2,2).; Caught thinking: brows up, mouth flattened, brush-hand finger to chin, head and shoulders tipped toward the reeling cords, weight rocked back.

[MODIFIERS] sorting: comparator keyed by a visible rule: the pucks sit in the bins by cord length to the center peg, shortest first; no hand does the sort

[DATA] Input points [(1,3),(-2,2),(5,8),(0,1)], k=2. Squared distances are 10,8,89,1; sorted points are (0,1),(−2,2),(1,3),(5,8), so the first two are (0,1),(-2,2).

[ODDITY] The two selected pucks pull their shortest cords tight at the center peg while the longer pair stays beyond the cut.

[TONE] hushed wonder, medium: Cool dim pantry, the center peg's pale glow the single source, cords catching it, still air. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the round pantry with a target mat and center peg
2. **Who is in it, doing what?** a small boy in huge glasses with a lens on the seam after the second bin
3. **What is impossible?** pucks reeling back to the peg down self-winding cords
4. **What does it mean?** sort by x*x + y*y, no sqrt; return the first k

## Encoder notes
Techniques: a sort keyed by squared distance and a slice — no owner or technique beacon fires, so structure-star: magnifying-glass over the sorted run's cut after k (the slice frozen). Sorting modifier keyed by cord length (comparator = visible rule; squared vs rooted distance orders the same, ridden in the probe). Leo cast for variety after Quest. Direct contact (the cords reel across the lens): Leo takes the reaction, solo cast. Hushed wonder, medium: the peg is the single primary source (deep-source exception named). Element count 4. Worked-example audit: Exact Learn input has four coordinates (1,3),(-2,2),(5,8),(0,1); squared distances 10,8,89,1 lead to output (0,1),(-2,2). Prior room used unrelated coordinates.
