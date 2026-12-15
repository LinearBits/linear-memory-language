# Maximal Rectangle — memory room

> Hard · Dynamic Programming / Reference problems · pattern: Histogram DP + monotonic stack · O(m*n)
> Folder: `problems/pantry-run/big-head/imp-70-maximal-rectangle/` · legacy plate: `memory-scenes/problems/dynamic-programming/maximal-rectangle.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a rows × cols binary matrix filled with the characters '0' and '1', return the area of the largest axis-aligned rectangle that contains only '1's.
- **Idea:** Treat each row as a histogram; largest rectangle per histogram.
- **Recipe:** Histogram DP + monotonic stack; Treat each row as a histogram; largest rectangle per histogram
- **Tags:** dynamic-programming, stack · **Shared code:** guard-empty, dequeue, enqueue, running-best, grid-dims, mono-stack

## The turn (five words)
**Heights carry down from above.**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-70-maximal-rectangle",
  "grammar": "v2.17",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "Walkable brick-vaulted pantry: compact binary board over five histogram bins, near rug and deep arch.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Bottom-up body with full grounded legs. Bandaged pointing finger touches the lower-left gold border of the selected six-cell rectangle.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": null,
      "beacon": "taller-arrival",
      "performer": "h",
      "doing": "beside histogram bars 3,1,3,2,2, pointing to result six",
      "face": "Arrival — brows up, mouth closed with the corners up, chin up, chest forward, mid-stride, weight on the front foot"
    }
  ],
  "cast": [
    "tya",
    "h"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "tya",
    "positions": [
      "Tya at binary matrix rows",
      "identical Tya at column-height bars"
    ]
  },
  "witness": null,
  "null_marker": null,
  "data": "Four digit-tile rows: 10100, 10111, 11111, 10010. Third-row height bins: 3,1,3,2,2. Highlight rows two and three, columns three through five, as the all-one 2-by-3 rectangle; result 6.",
  "modifiers": [],
  "props": [
    {
      "id": "high-water-peg",
      "where": "single numeral-six result medallion beside the winning rectangle"
    }
  ],
  "turn": "Heights carry down from above.",
  "oddity": "A gold border encloses exactly six one-cells while the five column-height bars beneath the board rise 3,1,3,2,2.",
  "tone": {
    "register": "comic chaos",
    "intensity": "medium",
    "light": "One warm doorway-side beam keys the board; the far arch stays secondary.",
    "deepSource": false
  },
  "probe": {
    "room": "the vaulted cellar with a small binary board above five height bins",
    "who": "Two full-size identical Tyas attend matrix rows and column-height bars; H attends the histogram.",
    "impossible": "six one-cells glow as a 2-by-3 rectangle while bars 3,1,3,2,2 stand below",
    "means": "accumulate consecutive ones down each column, resetting at zeros; on each row solve the largest rectangle in that histogram with a monotonic stack"
  },
  "notes": "The designated Go reference carries column heights down the binary matrix and invokes a monotonic-stack largest-histogram routine at every row. The pictured 4x5 matrix rows are 10100,10111,11111,10010. After row three, heights are [3,1,3,2,2]; columns three through five support a width-three, height-two rectangle across rows two and three, area 6. The image highlights exactly those six one-cells, and the five physical bars have the stated heights. The fourth row remains visible as input but does not improve the maximum. Worst-case O(m*n) time and O(n) auxiliary space; one continuous green route denotes traversal of the total cell state space, not O(m+n). Hard rug shows three stripes. Ben the optional witness and the old framed runtime sign are removed; five textures remain secondary. Array-dimension cue: The input binary matrix is two-dimensional; the histogram is one-dimensional. Exactly two full-size identical tya figures occupy its two directions; they are not minions.",
  "danger": {
    "complexity": "O(m*n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "hairline left brick-wall crack"
    },
    {
      "surface": "furniture",
      "detail": "chipped histogram-bin lip",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on Tya pointing finger"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "ground",
      "detail": "dark doorway floor scuff"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../../memory-language/characters/tya/tya.md)
- Support beacon: [`taller-arrival`](../../../../../assets/beacons/taller-arrival/prompt.md) performed by [H](../../../../../memory-language/characters/h/h.md)
- Prop: [`high-water-peg`](../../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 3 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(m*n) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_452 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable brick-vaulted pantry: compact binary board over five histogram bins, near rug and deep arch.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body with full grounded legs. Bandaged pointing finger touches the lower-left gold border of the selected six-cell rectangle.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:taller-arrival performed by H] canonical Tya, Dex and Ness in a receding height-ordered row, exact face, hair, costume and palette; canonical H strides in at the near end while shorter lineup members step a half-pace aside; no generic figure or repeated identity — beside histogram bars 3,1,3,2,2, pointing to result six; Arrival — brows up, mouth closed with the corners up, chin up, chest forward, mid-stride, weight on the front foot

[DIMENSIONS] 2D array: tya plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Tya at binary matrix rows; identical Tya at column-height bars. Keep the array and answer uncovered.

[MODIFIERS] high-water-peg: single numeral-six result medallion beside the winning rectangle

[DATA] Four digit-tile rows: 10100, 10111, 11111, 10010. Third-row height bins: 3,1,3,2,2. Highlight rows two and three, columns three through five, as the all-one 2-by-3 rectangle; result 6.

[ODDITY] A gold border encloses exactly six one-cells while the five column-height bars beneath the board rise 3,1,3,2,2.

[TONE] comic chaos, medium: One warm doorway-side beam keys the board; the far arch stays secondary. Preserve each authored expression: TYA: mouth closed; H: mouth closed with the corners up.

[RUG] undyed neutral wool rug with 3 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline left brick-wall crack; chipped histogram-bin lip; bandage on Tya pointing finger; frayed near rug corner; dark doorway floor scuff.
```

## Recall probe (§15)
1. **Which room?** the vaulted cellar with a small binary board above five height bins
2. **Who is in it, doing what?** Two full-size identical Tyas attend matrix rows and column-height bars; H attends the histogram.
3. **What is impossible?** six one-cells glow as a 2-by-3 rectangle while bars 3,1,3,2,2 stand below
4. **What does it mean?** accumulate consecutive ones down each column, resetting at zeros; on each row solve the largest rectangle in that histogram with a monotonic stack

## Encoder notes
The designated Go reference carries column heights down the binary matrix and invokes a monotonic-stack largest-histogram routine at every row. The pictured 4x5 matrix rows are 10100,10111,11111,10010. After row three, heights are [3,1,3,2,2]; columns three through five support a width-three, height-two rectangle across rows two and three, area 6. The image highlights exactly those six one-cells, and the five physical bars have the stated heights. The fourth row remains visible as input but does not improve the maximum. Worst-case O(m*n) time and O(n) auxiliary space; one continuous green route denotes traversal of the total cell state space, not O(m+n). Hard rug shows three stripes. Ben the optional witness and the old framed runtime sign are removed; five textures remain secondary. Array-dimension cue: The input binary matrix is two-dimensional; the histogram is one-dimensional. Exactly two full-size identical tya figures occupy its two directions; they are not minions.
