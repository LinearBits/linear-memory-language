# Longest Palindromic Subsequence — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Interval DP palindromic subsequence · O(n²)
> Folder: `problems/compositor-bench/big-head/imp-67-longest-palindromic-subsequence/` · legacy plate: `memory-scenes/problems/dynamic-programming/longest-palindromic-subsequence.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s, return the length of its longest palindromic subsequence: the longest sequence of its characters, kept in their original order but not necessarily adjacent, that reads the same forwards and backwards.
- **Idea:** Expand intervals outward; matching ends add 2 to the inside.
- **Recipe:** Interval DP palindromic subsequence; Expand intervals outward; matching ends add 2 to the inside
- **Tags:** dynamic-programming, string · **Shared code:** running-best, memo-hit, dp-transition

## The turn (five words)
**Matching ends add two inside.**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-67-longest-palindromic-subsequence",
  "grammar": "v2.17",
  "setting": "compositor-bench",
  "kit": "big-head",
  "settingLine": "Walkable blue bookbinder room from the doorway: one compact letter-tile bench, interval jars, shelves and a deep shuttered window.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Bottom-up body with full legs visible behind the bench. Bandaged finger points from matched outer b tiles to final interval jar while two Buffers steady the rail ends.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the rail's left end, both hands on the outermost letter tile, his short rail laid under it",
      "face": "Serene tile-laying: lids half-closed, tiny closed smile, head level, hands flat on the end tile"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "at the rail's right end, both hands on the outermost letter tile, mirroring the left tortoise",
      "face": "Serene tile-laying: lids half-closed, tiny closed smile, chin level, hands flat on the end tile"
    }
  ],
  "cast": [
    "tya"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "tya",
    "positions": [
      "Tya at interval start",
      "identical Tya at interval end"
    ]
  },
  "witness": null,
  "null_marker": null,
  "data": "Five separate rail tiles read b,b,b,a,b. The two inner b tiles feed a jar with two white pebbles; matching outer b tiles add two more, and the final jar has exactly four pebbles and numeral 4. The a stays dim.",
  "modifiers": [],
  "props": [],
  "turn": "Matching ends add two inside.",
  "oddity": "Gold arcs join the two outer b tiles around an inner matched b pair; the dim a is skipped as two inner pebbles become four in the final jar.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "The interval jars cast the primary cool glow; warm embers stay deep and ambient.",
    "deepSource": true
  },
  "probe": {
    "room": "the blue bookbinder bench with five single-letter tiles and interval jars",
    "who": "Tya points from outer b tiles to a four-pebble jar as two Buffers hold the rail; the identical full-size tya twin attends the second array dimension.",
    "impossible": "gold outer b arcs embrace the saved inner two while a stays dim and the result jar counts four",
    "means": "matching interval ends add two to the saved inside answer; otherwise drop one end and keep the better interval, yielding length 4"
  },
  "notes": "The designated Go solution fills interval dp by increasing length. For source bbbab, the outer b characters match, and the interior bba has LPS length 2 from its two b characters. The outer pair adds 2 to give dp[0][4]=4; the a is skipped. The rail uses five individual lower-case tiles, not a word sign. Inner and final jars hold two and four pebbles respectively. Exact worst-case O(n²) time and space; orange heat and sparse embers remain behind the cast as the quadratic environmental signature. Medium neutral rug has two stripes. Five small textures include the pointing-finger bandage beside the cue. Array-dimension cue: The retained DP table indexes both ends of an interval. Exactly two full-size identical tya figures occupy its two directions; they are not minions.",
  "danger": {
    "complexity": "O(n²)",
    "family": "O(n²)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "hairline side-wall plaster crack"
    },
    {
      "surface": "asset",
      "detail": "splintered boarded-door corner"
    },
    {
      "surface": "person",
      "detail": "bandage on Tya pointing finger",
      "nearCue": true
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
- Setting: [`compositor-bench`](../../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../../memory-language/characters/tya/tya.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(n²) (worst-case); family O(n²)

## Render prompt — paste-ready (§12 order)

_493 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable blue bookbinder room from the doorway: one compact letter-tile bench, interval jars, shelves and a deep shuttered window.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body with full legs visible behind the bench. Bandaged finger points from matched outer b tiles to final interval jar while two Buffers steady the rail ends.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the rail's left end, both hands on the outermost letter tile, his short rail laid under it; Serene tile-laying: lids half-closed, tiny closed smile, head level, hands flat on the end tile

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the rail's right end, both hands on the outermost letter tile, mirroring the left tortoise; Serene tile-laying: lids half-closed, tiny closed smile, chin level, hands flat on the end tile

[DIMENSIONS] 2D array: tya plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Tya at interval start; identical Tya at interval end. Keep the array and answer uncovered.

[DATA] Five separate rail tiles read b,b,b,a,b. The two inner b tiles feed a jar with two white pebbles; matching outer b tiles add two more, and the final jar has exactly four pebbles and numeral 4. The a stays dim.

[ODDITY] Gold arcs join the two outer b tiles around an inner matched b pair; the dim a is skipped as two inner pebbles become four in the final jar.

[TONE] hushed wonder, theatrical: The interval jars cast the primary cool glow; warm embers stay deep and ambient. The single primary source sits deep in the room, not at the door (deep-source exception, named). Preserve each authored expression: BUFFER 1: Serene tile-laying: lids half-closed, tiny closed smile; BUFFER 2: Serene tile-laying: lids half-closed, tiny closed smile; TYA: mouth closed.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Orange heat shimmer and scattered embers across a wide floor area; several safe steps remain. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline side-wall plaster crack; splintered boarded-door corner; bandage on Tya pointing finger; frayed near rug corner; dark doorway floor scuff.
```

## Recall probe (§15)
1. **Which room?** the blue bookbinder bench with five single-letter tiles and interval jars
2. **Who is in it, doing what?** Tya points from outer b tiles to a four-pebble jar as two Buffers hold the rail; the identical full-size tya twin attends the second array dimension.
3. **What is impossible?** gold outer b arcs embrace the saved inner two while a stays dim and the result jar counts four
4. **What does it mean?** matching interval ends add two to the saved inside answer; otherwise drop one end and keep the better interval, yielding length 4

## Encoder notes
The designated Go solution fills interval dp by increasing length. For source bbbab, the outer b characters match, and the interior bba has LPS length 2 from its two b characters. The outer pair adds 2 to give dp[0][4]=4; the a is skipped. The rail uses five individual lower-case tiles, not a word sign. Inner and final jars hold two and four pebbles respectively. Exact worst-case O(n²) time and space; orange heat and sparse embers remain behind the cast as the quadratic environmental signature. Medium neutral rug has two stripes. Five small textures include the pointing-finger bandage beside the cue. Array-dimension cue: The retained DP table indexes both ends of an interval. Exactly two full-size identical tya figures occupy its two directions; they are not minions.
