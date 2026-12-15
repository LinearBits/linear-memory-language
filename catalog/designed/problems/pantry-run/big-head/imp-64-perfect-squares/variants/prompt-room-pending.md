# Perfect Squares — memory room

> Medium · Dynamic Programming / Reference problems · pattern: DP least perfect squares · O(n * sqrt(n))
> Folder: `problems/pantry-run/big-head/imp-64-perfect-squares/` · legacy plate: `memory-scenes/problems/dynamic-programming/perfect-squares.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return the least number of perfect squares (1, 4, 9, 16 and so on, each usable any number of times) that sum to n.
- **Idea:** For each i, peel off some square j*j as the last term.
- **Recipe:** DP least perfect squares; For each i, peel off some square j*j as the last term
- **Tags:** dynamic-programming, math · **Shared code:** dequeue, enqueue, visited-mark, dp-transition

## The turn (five words)
**Peel one square, ask again.**

## Room spec (grammar v2.15)
```json
{
  "id": "imp-64-perfect-squares",
  "grammar": "v2.15",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "Walkable whitewashed stonemason vault with arched amount niches, a near bench, a deep warm corridor, and one glowing square opening.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "prof-quest",
    "action": "Bottom-up body with compact upper half above grounded legs. Bandaged hand holds one 2x2 square tablet; the other hand points from target niche twelve back to solved niche eight.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "prof-quest",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "a pace inside on the side wall, a mason's mallet loose in one hand",
    "face": "Wide wonder: brows high, lids wide, mouth open, head craned toward the sliding hole, weight up on the toes"
  },
  "null_marker": null,
  "data": "Candidate niches 1, 4, 9 show physical 1x1, 2x2, 3x3 unit grids. Solved niche 8 holds two 2x2 tablets. Niche 12 holds two more 2x2 tablets; Quest holds the third, and its answer cup has three pebbles.",
  "modifiers": [],
  "props": [],
  "turn": "Peel one square, ask again.",
  "oddity": "A square hole glows between niche twelve and solved niche eight while the held 2x2 tablet joins the target; the cup settles at three pebbles.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "The deep blue square opening is the single primary light; far orange heat and embers remain ambient.",
    "deepSource": true
  },
  "probe": {
    "room": "the whitewashed vault with square candidate grids and amount niches",
    "who": "Quest holds a 2x2 stone and points back to solved eight while Dex watches",
    "impossible": "a glowing square opening joins target twelve to solved eight as the cup counts three",
    "means": "for each amount, try every square j*j that fits and take one square plus the saved answer for the remainder; twelve uses three fours"
  },
  "notes": "The designated Go solution fills dp[0..n], initializes dp[i]=i, and tries every j with j*j<=i, taking min(dp[i],dp[i-j*j]+1). For target 12, the candidate square mosaics are 1,4,9; choosing 4 leaves solved amount 8 with two 4s, so dp[12]=3. The pictured target niche contains two 4 tablets plus the one held by Quest; the answer cup has three pebbles. Greedy 9+1+1+1 would take four. Exact worst-case time is O(n * sqrt(n)) and space O(n). The runtime cipher lacks a sqrt family, so the reviewed O(n²) environment is explicitly a conservative upper-envelope mnemonic, not the exact bound; the exact bound remains stated here and in danger.complexity. The far orange shimmer does not override the deep blue primary light. Medium rug has two stripes; five textures remain subordinate.",
  "danger": {
    "complexity": "O(n * sqrt(n))",
    "family": "O(n²)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "hairline plaster crack beside twelve"
    },
    {
      "surface": "asset",
      "detail": "chipped held square-stone edge",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on Quest thumb"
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
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [PROF. QUEST](../../../../../memory-language/characters/prof-quest/prof-quest.md)
- Witness: [DEX](../../../../../memory-language/characters/dex/dex.md)
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(n * sqrt(n)) (worst-case); family O(n²)

## Render prompt — paste-ready (§12 order)

_393 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable whitewashed stonemason vault with arched amount niches, a near bench, a deep warm corridor, and one glowing square opening.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:big-head performed by PROF. QUEST] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body with compact upper half above grounded legs. Bandaged hand holds one 2x2 square tablet; the other hand points from target niche twelve back to solved niche eight.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — a pace inside on the side wall, a mason's mallet loose in one hand; Wide wonder: brows high, lids wide, mouth open, head craned toward the sliding hole, weight up on the toes

[DATA] Candidate niches 1, 4, 9 show physical 1x1, 2x2, 3x3 unit grids. Solved niche 8 holds two 2x2 tablets. Niche 12 holds two more 2x2 tablets; Quest holds the third, and its answer cup has three pebbles.

[ODDITY] A square hole glows between niche twelve and solved niche eight while the held 2x2 tablet joins the target; the cup settles at three pebbles.

[TONE] hushed wonder, theatrical: The deep blue square opening is the single primary light; far orange heat and embers remain ambient. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts. Preserve each authored expression: PROF. QUEST: mouth closed; DEX: lids wide, mouth open, head craned toward the sliding hole.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Orange heat shimmer and scattered embers across a wide floor area; several safe steps remain. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline plaster crack beside twelve; chipped held square-stone edge; bandage on Quest thumb; frayed near rug corner; dark doorway floor scuff.
```

## Recall probe (§15)
1. **Which room?** the whitewashed vault with square candidate grids and amount niches
2. **Who is in it, doing what?** Quest holds a 2x2 stone and points back to solved eight while Dex watches
3. **What is impossible?** a glowing square opening joins target twelve to solved eight as the cup counts three
4. **What does it mean?** for each amount, try every square j*j that fits and take one square plus the saved answer for the remainder; twelve uses three fours

## Encoder notes
The designated Go solution fills dp[0..n], initializes dp[i]=i, and tries every j with j*j<=i, taking min(dp[i],dp[i-j*j]+1). For target 12, the candidate square mosaics are 1,4,9; choosing 4 leaves solved amount 8 with two 4s, so dp[12]=3. The pictured target niche contains two 4 tablets plus the one held by Quest; the answer cup has three pebbles. Greedy 9+1+1+1 would take four. Exact worst-case time is O(n * sqrt(n)) and space O(n). The runtime cipher lacks a sqrt family, so the reviewed O(n²) environment is explicitly a conservative upper-envelope mnemonic, not the exact bound; the exact bound remains stated here and in danger.complexity. The far orange shimmer does not override the deep blue primary light. Medium rug has two stripes; five textures remain subordinate.
