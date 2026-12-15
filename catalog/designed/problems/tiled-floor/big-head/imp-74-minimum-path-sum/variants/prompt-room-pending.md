# Minimum Path Sum — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Grid DP min path sum · O(m*n)
> Folder: `problems/tiled-floor/big-head/imp-74-minimum-path-sum/` · legacy plate: `memory-scenes/problems/dynamic-programming/minimum-path-sum.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n grid of non-negative integers, return the minimum sum of the values along a path from the top-left cell to the bottom-right cell that moves only right or down.
- **Idea:** Each cell adds the cheaper of its top or left neighbor.
- **Recipe:** Grid DP min path sum; Each cell adds the cheaper of its top or left neighbor
- **Tags:** dynamic-programming, grid · **Shared code:** running-best, grid-dims, memo-hit

## The turn (five words)
**Each cell adds cheaper neighbour.**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-74-minimum-path-sum",
  "grammar": "v2.17",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "Ferry-house hall: a narrow checkerboard floor running door to far corner, benches on one wall, wooden skirting.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "h",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the board, one hand points to the top-left starting chip while the cheapest route across the top and down the right lights up.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "h",
    "link"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "h",
    "positions": [
      "H at grid rows",
      "identical H at grid columns"
    ]
  },
  "witness": {
    "human": "link",
    "doing": "beside the board, holding a mop upright in both hands and watching the glowing route",
    "face": "Curious attention — brows raised, eyes on the glowing path, shoulders still"
  },
  "null_marker": null,
  "data": "The three-by-three cost grid reads [1,3,1], [1,5,1], [4,2,1]. The marked right-right-down-down route adds 1 + 3 + 1 + 1 + 1 = 7.",
  "modifiers": [],
  "props": [],
  "turn": "Each cell adds cheaper neighbour.",
  "oddity": "One gold route touches the five 1,3,1,1,1 costs, ending at a separate seven medallion.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Even amber wash from the door side, sleeves-rolled daylight; short shadows off the chips; still warm air.",
    "deepSource": false
  },
  "probe": {
    "room": "the ferry-house hall's narrow checkerboard floor",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed tall man low over one tile, a boy with a mop on the side wall; the identical full-size h twin attends the second array dimension.",
    "impossible": "nine cost tiles hold one glowing right-right-down-down path that totals seven",
    "means": "each cell adds the cheaper of its top and left neighbour, edges accumulated first"
  },
  "notes": "The Go reference accumulates the first row and column, then replaces each cell with its cost plus min(top,left). The selected 1+3+1+1+1 path totals 7. Exact time O(m·n), in-place auxiliary space O(1). Five small wear details remain subordinate to all nine tiles. Array-dimension cue: The input grid is two-dimensional and is updated in place. Exactly two full-size identical h figures occupy its two directions; they are not minions.",
  "danger": {
    "complexity": "O(m·n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "ground",
      "detail": "fine cracked grout beside route",
      "nearCue": true
    },
    {
      "surface": "architecture",
      "detail": "tiny chip on window sill"
    },
    {
      "surface": "rug",
      "detail": "frayed front rug corner"
    },
    {
      "surface": "asset",
      "detail": "scuffed mop handle"
    },
    {
      "surface": "person",
      "detail": "small bandage on H wrist"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [H](../../../../../memory-language/characters/h/h.md)
- Witness: [LINK](../../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(m·n) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_431 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Ferry-house hall: a narrow checkerboard floor running door to far corner, benches on one wall, wooden skirting.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:big-head performed by H] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the board, one hand points to the top-left starting chip while the cheapest route across the top and down the right lights up.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — beside the board, holding a mop upright in both hands and watching the glowing route; Curious attention — brows raised, eyes on the glowing path, shoulders still

[DIMENSIONS] 2D array: h plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. H at grid rows; identical H at grid columns. Keep the array and answer uncovered.

[DATA] The three-by-three cost grid reads [1,3,1], [1,5,1], [4,2,1]. The marked right-right-down-down route adds 1 + 3 + 1 + 1 + 1 = 7.

[ODDITY] One gold route touches the five 1,3,1,1,1 costs, ending at a separate seven medallion.

[TONE] steady craft, subtle: Even amber wash from the door side, sleeves-rolled daylight; short shadows off the chips; still warm air. Only LINK reacts. Preserve each authored expression: H: mouth closed; LINK: eyes on the glowing path.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] fine cracked grout beside route; tiny chip on window sill; frayed front rug corner; scuffed mop handle; small bandage on H wrist.
```

## Recall probe (§15)
1. **Which room?** the ferry-house hall's narrow checkerboard floor
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed tall man low over one tile, a boy with a mop on the side wall; the identical full-size h twin attends the second array dimension.
3. **What is impossible?** nine cost tiles hold one glowing right-right-down-down path that totals seven
4. **What does it mean?** each cell adds the cheaper of its top and left neighbour, edges accumulated first

## Encoder notes
The Go reference accumulates the first row and column, then replaces each cell with its cost plus min(top,left). The selected 1+3+1+1+1 path totals 7. Exact time O(m·n), in-place auxiliary space O(1). Five small wear details remain subordinate to all nine tiles. Array-dimension cue: The input grid is two-dimensional and is updated in place. Exactly two full-size identical h figures occupy its two directions; they are not minions.
