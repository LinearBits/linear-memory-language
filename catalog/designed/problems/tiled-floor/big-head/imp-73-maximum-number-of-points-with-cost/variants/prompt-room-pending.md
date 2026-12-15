# Maximum Number of Points with Cost — memory room

> Medium · Dynamic Programming / Reference problems · pattern: DP + left/right max sweep · O(m·n)
> Folder: `problems/tiled-floor/big-head/imp-73-maximum-number-of-points-with-cost/` · legacy plate: `memory-scenes/problems/dynamic-programming/maximum-points-with-cost.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n integer matrix points, pick exactly one cell in every row. You gain the values of the picked cells and lose |c1 − c2| for each pair of consecutive rows picked at columns c1 and c2. Return the maximum total you can reach.
- **Idea:** From previous row, best score at j includes move cost |i-j|.
- **Recipe:** DP + left/right max sweep; From previous row, best score at j includes move cost |i-j|
- **Tags:** dynamic-programming, grid · **Shared code:** guard-empty, running-best

## The turn (five words)
**Best from left, best right.**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-73-maximum-number-of-points-with-cost",
  "grammar": "v2.17",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "Orchard shed: a three-by-three floor of point tiles, low rafters, and fruit trays against plank walls.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "bruno",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the three-by-three board, pointing to the top-right selected 3 chip as a glowing path continues through 5 to 3.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "bruno",
    "ben"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "bruno",
    "positions": [
      "Bruno at point rows",
      "identical Bruno at sweep columns"
    ]
  },
  "witness": {
    "human": "ben",
    "doing": "beside the board, donut in hand while watching the glowing path",
    "face": "Interested recognition — brows raised and eyes on the selected path"
  },
  "null_marker": null,
  "data": "Point rows 1,2,3 / 1,5,1 / 3,1,1. The top-right 3, middle-center 5, and bottom-left 3 lose one point on each diagonal move, leaving 9.",
  "modifiers": [],
  "props": [],
  "turn": "Best from left, best right.",
  "oddity": "A gold path touches 3,5,3; two brass one-step cost washers lie beside it, and two opposing sweep rails flank the middle row.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One warm pool over the last finished row; the rest of the floor dim; slow dust turning in the beam.",
    "deepSource": true
  },
  "probe": {
    "room": "the orchard shed with a three-by-three point floor and fruit trays",
    "who": "Bruno points along the 3-to-5-to-3 path while Ben holds his donut; the identical full-size bruno twin attends the second array dimension.",
    "impossible": "two one-step cost washers and opposing sweeps reduce the three selected tile values to nine",
    "means": "carry each previous-row best from left and right with one point of decay per column, then add the better arrival to the current point"
  },
  "notes": "The Go reference initializes dp from the first row, then for each later row sweeps left-to-right and right-to-left, decrementing the running best by one at each column; new[j] is points[i][j] plus the better arrival. For the displayed three rows, selecting columns 2,1,0 gives 3+5+3-1-1=9. The gold diagonal is a selected path, while two small opposing rails show the reusable directional sweeps. Two washers mark movement cost without an equation plate. Exact time O(m·n), space O(n); wear patterns remain subordinate to the nine point tiles. Array-dimension cue: The input points matrix is two-dimensional, while live DP values roll in one row. Exactly two full-size identical bruno figures occupy its two directions; they are not minions.",
  "danger": {
    "complexity": "O(m·n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "fine crack beside shed latch"
    },
    {
      "surface": "architecture",
      "detail": "cobweb in upper door frame"
    },
    {
      "surface": "ground",
      "detail": "grass in floor tile seams",
      "nearCue": true
    },
    {
      "surface": "asset",
      "detail": "two scuffed brass cost washers"
    },
    {
      "surface": "person",
      "detail": "small bandage on Bruno finger"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [BRUNO](../../../../../memory-language/characters/bruno/bruno.md)
- Witness: [BEN](../../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(m·n) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_438 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Orchard shed: a three-by-three floor of point tiles, low rafters, and fruit trays against plank walls.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by BRUNO] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the three-by-three board, pointing to the top-right selected 3 chip as a glowing path continues through 5 to 3.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — beside the board, donut in hand while watching the glowing path; Interested recognition — brows raised and eyes on the selected path

[DIMENSIONS] 2D array: bruno plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Bruno at point rows; identical Bruno at sweep columns. Keep the array and answer uncovered.

[DATA] Point rows 1,2,3 / 1,5,1 / 3,1,1. The top-right 3, middle-center 5, and bottom-left 3 lose one point on each diagonal move, leaving 9.

[ODDITY] A gold path touches 3,5,3; two brass one-step cost washers lie beside it, and two opposing sweep rails flank the middle row.

[TONE] quiet suspense, medium: One warm pool over the last finished row; the rest of the floor dim; slow dust turning in the beam. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts. Preserve each authored expression: BRUNO: mouth closed; BEN: Interested recognition — brows raised and eyes on the selected path.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] fine crack beside shed latch; cobweb in upper door frame; grass in floor tile seams; two scuffed brass cost washers; small bandage on Bruno finger.
```

## Recall probe (§15)
1. **Which room?** the orchard shed with a three-by-three point floor and fruit trays
2. **Who is in it, doing what?** Bruno points along the 3-to-5-to-3 path while Ben holds his donut; the identical full-size bruno twin attends the second array dimension.
3. **What is impossible?** two one-step cost washers and opposing sweeps reduce the three selected tile values to nine
4. **What does it mean?** carry each previous-row best from left and right with one point of decay per column, then add the better arrival to the current point

## Encoder notes
The Go reference initializes dp from the first row, then for each later row sweeps left-to-right and right-to-left, decrementing the running best by one at each column; new[j] is points[i][j] plus the better arrival. For the displayed three rows, selecting columns 2,1,0 gives 3+5+3-1-1=9. The gold diagonal is a selected path, while two small opposing rails show the reusable directional sweeps. Two washers mark movement cost without an equation plate. Exact time O(m·n), space O(n); wear patterns remain subordinate to the nine point tiles. Array-dimension cue: The input points matrix is two-dimensional, while live DP values roll in one row. Exactly two full-size identical bruno figures occupy its two directions; they are not minions.
