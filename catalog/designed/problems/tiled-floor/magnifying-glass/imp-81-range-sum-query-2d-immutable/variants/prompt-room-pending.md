# Range Sum Query 2D - Immutable — memory room

> Medium · Dynamic Programming / Reference problems · pattern: 2D prefix sum / range query · O(m*n) build, O(1) query
> Folder: `problems/tiled-floor/magnifying-glass/imp-81-range-sum-query-2d-immutable/` · legacy plate: `memory-scenes/problems/dynamic-programming/range-sum-query-2d-immutable.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n integer matrix that never changes and a query (row1, col1, row2, col2) with row1 ≤ row2 and col1 ≤ col2, return the sum of the cells in the inclusive rectangle from (row1, col1) to (row2, col2); preprocessing should make each such query O(1).
- **Idea:** Cumulative table; query a rectangle by inclusion-exclusion.
- **Recipe:** 2D prefix sum / range query; Cumulative table; query a rectangle by inclusion-exclusion
- **Tags:** dynamic-programming, grid · **Shared code:** prefix-sum, grid-dims

## The turn (five words)
**Four corners answer any rectangle**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-81-range-sum-query-2d-immutable",
  "setting": "tiled-floor",
  "kit": "magnifying-glass",
  "settingLine": "Stone hall with a full three-by-four matrix board and one orange rug.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Dinner-plate lens centered over the upper-right selected chip 3 inside the glowing query rectangle, brush paused in the other hand.",
    "face": "Flustered scramble — knees bent, brows up, mouth open, goggles slid down, both hands steadying the nudged lens over the sliding chips"
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "prof-quest",
    "positions": [
      "Quest at matrix query rows",
      "identical Quest at prefix-table columns"
    ]
  },
  "witness": null,
  "null_marker": null,
  "data": "The three-by-four matrix reads [3,0,1,4], [5,6,3,2], [1,2,0,1]. The query rectangle spans rows 1-2, columns 1-2 and contains 6,3,2,0, summing to 11.",
  "modifiers": [],
  "props": [],
  "turn": "Four corners answer any rectangle",
  "oddity": "A gold box encloses only 6,3,2,0; the answer plaque glows 11.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash raking in from beside and above the doorway, still air, dust motes standing over the tiles",
    "deepSource": false
  },
  "probe": {
    "room": "the checkerboard tiled floor with a skirting strip round it",
    "who": "a white-haired explorer with a dinner-plate lens over one corner chip; the identical full-size prof-quest twin attends the second array dimension.",
    "impossible": "a golden 2-by-2 boundary igniting around exactly 6, 3, 2, 0 while a plaque lights to 11",
    "means": "build a cumulative table once, then any rectangle is one plus minus minus plus of four corners"
  },
  "notes": "All twelve matrix cells remain visible: 3,0,1,4 / 5,6,3,2 / 1,2,0,1. The query rectangle encloses 6,3,2,0 for 11. The Go reference builds a padded 2D prefix table in O(m·n) time and space, then answers each query with four prefix corners in O(1). The reviewed linear danger family depicts the grid-size build, not the constant query. Array-dimension cue: Both input matrix and padded prefix table are two-dimensional. Exactly two full-size identical prof-quest figures occupy its two directions; they are not minions.",
  "grammar": "v2.17",
  "danger": {
    "complexity": "O(m·n) build, O(1) query",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "architecture",
      "detail": "hairline crack in far arch"
    },
    {
      "surface": "furniture",
      "detail": "chip on outer board-frame corner"
    },
    {
      "surface": "ground",
      "detail": "worn floor-tile seam by board"
    },
    {
      "surface": "asset",
      "detail": "tiny magnifier handle scratch",
      "nearCue": true
    },
    {
      "surface": "rug",
      "detail": "frayed orange rug edge"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`magnifying-glass`](../../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(m·n) build, O(1) query (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_315 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Stone hall with a full three-by-four matrix board and one orange rug.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Dinner-plate lens centered over the upper-right selected chip 3 inside the glowing query rectangle, brush paused in the other hand.; Flustered scramble — knees bent, brows up, mouth open, goggles slid down, both hands steadying the nudged lens over the sliding chips

[DIMENSIONS] 2D array: prof-quest plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Quest at matrix query rows; identical Quest at prefix-table columns. Keep the array and answer uncovered.

[DATA] The three-by-four matrix reads [3,0,1,4], [5,6,3,2], [1,2,0,1]. The query rectangle spans rows 1-2, columns 1-2 and contains 6,3,2,0, summing to 11.

[ODDITY] A gold box encloses only 6,3,2,0; the answer plaque glows 11.

[TONE] steady craft, subtle: Warm even wash raking in from beside and above the doorway, still air, dust motes standing over the tiles.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline crack in far arch; chip on outer board-frame corner; worn floor-tile seam by board; tiny magnifier handle scratch; frayed orange rug edge.
```

## Recall probe (§15)
1. **Which room?** the checkerboard tiled floor with a skirting strip round it
2. **Who is in it, doing what?** a white-haired explorer with a dinner-plate lens over one corner chip; the identical full-size prof-quest twin attends the second array dimension.
3. **What is impossible?** a golden 2-by-2 boundary igniting around exactly 6, 3, 2, 0 while a plaque lights to 11
4. **What does it mean?** build a cumulative table once, then any rectangle is one plus minus minus plus of four corners

## Encoder notes
All twelve matrix cells remain visible: 3,0,1,4 / 5,6,3,2 / 1,2,0,1. The query rectangle encloses 6,3,2,0 for 11. The Go reference builds a padded 2D prefix table in O(m·n) time and space, then answers each query with four prefix corners in O(1). The reviewed linear danger family depicts the grid-size build, not the constant query. Array-dimension cue: Both input matrix and padded prefix table are two-dimensional. Exactly two full-size identical prof-quest figures occupy its two directions; they are not minions.
