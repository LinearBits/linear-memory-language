# Maximal Square — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Grid DP maximal square · O(m*n)
> Folder: `problems/tiled-floor/big-head/imp-71-maximal-square/` · legacy plate: `memory-scenes/problems/dynamic-programming/maximal-square.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n binary matrix filled with the characters '0' and '1', return the area of the largest square that contains only '1's.
- **Idea:** A '1' grows its square side from min of three neighbors + 1.
- **Recipe:** Grid DP maximal square; A '1' grows its square side from min of three neighbors + 1
- **Tags:** dynamic-programming, grid · **Shared code:** guard-empty, running-best, grid-dims, dp-transition

## The turn (five words)
**Square side from three neighbours.**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-71-maximal-square",
  "grammar": "v2.17",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "Walkable tiled bathhouse: compact binary floor board at mid-depth, wet benches, drain and a clear doorway foreground.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "leo",
    "action": "Bottom-up build: Leo kneels with both grounded legs visible and points beside the selected square while Bruno watches.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "leo",
    "bruno"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "leo",
    "positions": [
      "Leo at binary matrix rows",
      "identical Leo at matrix columns"
    ]
  },
  "witness": {
    "human": "bruno",
    "doing": "standing beside the board, one hand at his chin while watching the highlighted square",
    "face": "Curious recognition — brows lifted and gaze on the selected square"
  },
  "null_marker": null,
  "data": "Four-by-five digit-tile rows read 10100,10111,11111,10010. The highlighted ones in rows two and three, columns three and four, form side 2. Three predecessor side chips each show 1 and converge on current side chip 2; result medallion 4.",
  "modifiers": [],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "three physical predecessor side chips 1 feed current side chip 2 beside the selected square"
    }
  ],
  "turn": "Square side from three neighbours.",
  "oddity": "Three quiet side-one chips from above, left and diagonal converge on side two as a gold border encloses exactly four one-cells.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One warm doorway-side wash across wet floor tiles; low steam stays subordinate.",
    "deepSource": false
  },
  "probe": {
    "room": "the wet checkerboard bathhouse with a compact binary floor board",
    "who": "Leo kneels by the winning square while Bruno watches; the identical full-size leo twin attends the second array dimension.",
    "impossible": "three side-one chips converge into side two beside four gold-outlined one-cells",
    "means": "for each one-cell, take one plus the minimum side length above, left and diagonal; maximum side two yields area four"
  },
  "notes": "The designated Go reference fills a padded 2D dp table. On a one-cell, dp[r][c]=1+min(top,left,diagonal); on zero it remains 0. The pictured 4x5 matrix rows are 10100,10111,11111,10010. The gold square uses rows two and three, columns three and four, and its bottom-right cell has three neighboring side-one states, yielding side two and area four. The image keeps the whole input matrix and four physical chips, with only numeral 4 for area. Worst-case O(m*n) time and space; a single moss seam denotes traversal of the total table cell space, not O(m+n). Medium rug has two stripes. Five small textures stay below the state chips. The old prose plate and framed stair picture are removed. Array-dimension cue: Both the input matrix and padded DP table are two-dimensional. Exactly two full-size identical leo figures occupy its two directions; they are not minions.",
  "danger": {
    "complexity": "O(m*n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "cracked side-wall glaze tile"
    },
    {
      "surface": "ground",
      "detail": "chipped tile by selected square",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on Leo knee"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "ground",
      "detail": "dark wet-floor doorway scuff"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [LEO](../../../../../memory-language/characters/leo/leo.md)
- Witness: [BRUNO](../../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`checker-chip-state`](../../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(m*n) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_412 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable tiled bathhouse: compact binary floor board at mid-depth, wet benches, drain and a clear doorway foreground.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by LEO] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up build: Leo kneels with both grounded legs visible and points beside the selected square while Bruno watches.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — standing beside the board, one hand at his chin while watching the highlighted square; Curious recognition — brows lifted and gaze on the selected square

[DIMENSIONS] 2D array: leo plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Leo at binary matrix rows; identical Leo at matrix columns. Keep the array and answer uncovered.

[MODIFIERS] checker-chip-state: three physical predecessor side chips 1 feed current side chip 2 beside the selected square

[DATA] Four-by-five digit-tile rows read 10100,10111,11111,10010. The highlighted ones in rows two and three, columns three and four, form side 2. Three predecessor side chips each show 1 and converge on current side chip 2; result medallion 4.

[ODDITY] Three quiet side-one chips from above, left and diagonal converge on side two as a gold border encloses exactly four one-cells.

[TONE] steady craft, medium: One warm doorway-side wash across wet floor tiles; low steam stays subordinate. Only BRUNO reacts. Preserve each authored expression: LEO: mouth closed; BRUNO: Curious recognition — brows lifted and gaze on the selected square.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] cracked side-wall glaze tile; chipped tile by selected square; bandage on Leo knee; frayed near rug corner; dark wet-floor doorway scuff.
```

## Recall probe (§15)
1. **Which room?** the wet checkerboard bathhouse with a compact binary floor board
2. **Who is in it, doing what?** Leo kneels by the winning square while Bruno watches; the identical full-size leo twin attends the second array dimension.
3. **What is impossible?** three side-one chips converge into side two beside four gold-outlined one-cells
4. **What does it mean?** for each one-cell, take one plus the minimum side length above, left and diagonal; maximum side two yields area four

## Encoder notes
The designated Go reference fills a padded 2D dp table. On a one-cell, dp[r][c]=1+min(top,left,diagonal); on zero it remains 0. The pictured 4x5 matrix rows are 10100,10111,11111,10010. The gold square uses rows two and three, columns three and four, and its bottom-right cell has three neighboring side-one states, yielding side two and area four. The image keeps the whole input matrix and four physical chips, with only numeral 4 for area. Worst-case O(m*n) time and space; a single moss seam denotes traversal of the total table cell space, not O(m+n). Medium rug has two stripes. Five small textures stay below the state chips. The old prose plate and framed stair picture are removed. Array-dimension cue: Both the input matrix and padded DP table are two-dimensional. Exactly two full-size identical leo figures occupy its two directions; they are not minions.
