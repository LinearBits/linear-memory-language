# Filling Bookcase Shelves — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Bottom-Up DP · O(n²)
> Folder: `problems/pantry-run/big-head/imp-62-filling-bookcase-shelves/` · legacy plate: `memory-scenes/problems/dynamic-programming/filling-bookcase-shelves.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given books[i] = [thicknessᵢ, heightᵢ] and an integer shelfWidth, place the books on shelves in their given order, each shelf holding books of total thickness at most shelfWidth and standing as tall as its tallest book; return the minimum possible total height of the bookcase.
- **Idea:** Try each shelf start j..i; dp[i] = min height ending at book i.
- **Recipe:** Bottom-Up DP; Try each shelf start j..i; dp[i] = min height ending at book i
- **Tags:** dynamic-programming · **Shared code:** running-best, window-slide, prefix-sum, dp-transition

## The turn (five words)
**A shelf costs its tallest.**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-62-filling-bookcase-shelves",
  "grammar": "v2.17",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "Walkable clerestory reading room: one three-tier oak bookcase at mid-depth, worktables receding behind, doorway floor clear.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Bottom-up body with compact upper half over long grounded legs. Bandaged finger points backward along four books on the lowest shelf while the brass gauge marks capacity four.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "tya",
    "h"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "tya",
    "positions": [
      "Tya at ordered book-index shelf",
      "identical Tya at each book width-height pair"
    ]
  },
  "witness": {
    "human": "h",
    "doing": "standing beside the shelves, one hand at his chin while observing their heights",
    "face": "Measured recognition — brows raised, mouth closed, gaze on the shelf-height arrows"
  },
  "null_marker": null,
  "data": "Seven ordered books occupy three shelves: top one narrow short green (1,1); middle two wide tall blue (2,3),(2,3); bottom narrow green, red, green, purple (1,1),(1,1),(1,1),(1,2). Every shelf fits width 4. Brass height pegs 1,3,2 lead to cup 6.",
  "modifiers": [
    {
      "name": "prefix accumulation",
      "where": "brass width-four gauge moves backward from the last book along the bottom shelf"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "individual brass shelf-height pegs 1, 3, and 2"
    }
  ],
  "turn": "A shelf costs its tallest.",
  "oddity": "A small brass pointer sweeps backward along the bottom four books while three shelf-height pegs feed the single result cup 6.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Cool clerestory daylight keys the bookcase; embers stay behind the cast.",
    "deepSource": false
  },
  "probe": {
    "room": "the clerestory reading room with three book shelves and a brass width gauge",
    "who": "long-legged Tya points backward over the last four books while H watches; the identical full-size tya twin attends the second array dimension.",
    "impossible": "three height pegs 1,3,2 feed a cup marked 6 as a pointer revisits the current shelf start",
    "means": "for each book prefix i, walk the last shelf start j backward while width fits, taking the minimum previous height dp[j-1] plus tallest height on j..i"
  },
  "notes": "The designated Go solution scans all possible starts of the current shelf backward for each prefix. It stops when accumulated width exceeds shelfWidth and minimizes dp[j-1] plus the maximum height from j through i. With widths-heights [(1,1),(2,3),(2,3),(1,1),(1,1),(1,1),(1,2)] and shelfWidth 4, the pictured grouping [first], [second and third], [last four] costs 1+3+2=6. Seven books remain in input order. This worked grouping reaches the reference minimum 6. Worst-case O(n²) time, O(n) space; orange room-depth shimmer and sparse embers carry the quadratic danger behind the cast. Two rug stripes mark Medium. The five small textures do not obscure the shelves. Array-dimension cue: The books input is a two-dimensional sequence of width-height pairs. Exactly two full-size identical tya figures occupy its two directions; they are not minions.",
  "danger": {
    "complexity": "O(n²)",
    "family": "O(n²)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "hairline plaster crack by door"
    },
    {
      "surface": "furniture",
      "detail": "chipped lower shelf lip",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on Tya finger"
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
- Witness: [H](../../../../../memory-language/characters/h/h.md)
- Prop: [`high-water-peg`](../../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(n²) (worst-case); family O(n²)

## Render prompt — paste-ready (§12 order)

_434 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable clerestory reading room: one three-tier oak bookcase at mid-depth, worktables receding behind, doorway floor clear.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body with compact upper half over long grounded legs. Bandaged finger points backward along four books on the lowest shelf while the brass gauge marks capacity four.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — standing beside the shelves, one hand at his chin while observing their heights; Measured recognition — brows raised, mouth closed, gaze on the shelf-height arrows

[DIMENSIONS] 2D array: tya plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Tya at ordered book-index shelf; identical Tya at each book width-height pair. Keep the array and answer uncovered.

[MODIFIERS] prefix accumulation: brass width-four gauge moves backward from the last book along the bottom shelf · high-water-peg: individual brass shelf-height pegs 1, 3, and 2

[DATA] Seven ordered books occupy three shelves: top one narrow short green (1,1); middle two wide tall blue (2,3),(2,3); bottom narrow green, red, green, purple (1,1),(1,1),(1,1),(1,2). Every shelf fits width 4. Brass height pegs 1,3,2 lead to cup 6.

[ODDITY] A small brass pointer sweeps backward along the bottom four books while three shelf-height pegs feed the single result cup 6.

[TONE] steady craft, medium: Cool clerestory daylight keys the bookcase; embers stay behind the cast. Only H reacts. Preserve each authored expression: TYA: mouth closed; H: mouth closed.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Orange heat shimmer and scattered embers across a wide floor area; several safe steps remain. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline plaster crack by door; chipped lower shelf lip; bandage on Tya finger; frayed near rug corner; dark doorway floor scuff.
```

## Recall probe (§15)
1. **Which room?** the clerestory reading room with three book shelves and a brass width gauge
2. **Who is in it, doing what?** long-legged Tya points backward over the last four books while H watches; the identical full-size tya twin attends the second array dimension.
3. **What is impossible?** three height pegs 1,3,2 feed a cup marked 6 as a pointer revisits the current shelf start
4. **What does it mean?** for each book prefix i, walk the last shelf start j backward while width fits, taking the minimum previous height dp[j-1] plus tallest height on j..i

## Encoder notes
The designated Go solution scans all possible starts of the current shelf backward for each prefix. It stops when accumulated width exceeds shelfWidth and minimizes dp[j-1] plus the maximum height from j through i. With widths-heights [(1,1),(2,3),(2,3),(1,1),(1,1),(1,1),(1,2)] and shelfWidth 4, the pictured grouping [first], [second and third], [last four] costs 1+3+2=6. Seven books remain in input order. This worked grouping reaches the reference minimum 6. Worst-case O(n²) time, O(n) space; orange room-depth shimmer and sparse embers carry the quadratic danger behind the cast. Two rug stripes mark Medium. The five small textures do not obscure the shelves. Array-dimension cue: The books input is a two-dimensional sequence of width-height pairs. Exactly two full-size identical tya figures occupy its two directions; they are not minions.
