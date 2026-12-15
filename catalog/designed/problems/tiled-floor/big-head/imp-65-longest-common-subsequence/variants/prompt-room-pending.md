# Longest Common Subsequence — memory room

> Medium · Dynamic Programming / Reference problems · pattern: 2D DP longest common subsequence · O(m*n)
> Folder: `problems/tiled-floor/big-head/imp-65-longest-common-subsequence/` · legacy plate: `memory-scenes/problems/dynamic-programming/longest-common-subsequence.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two strings text1 and text2, return the length of their longest common subsequence: the longest sequence of characters that appears in both strings in the same relative order, not necessarily contiguously (0 if they share no character).
- **Idea:** Match extends the diagonal by 1; else carry max(up,left).
- **Recipe:** 2D DP longest common subsequence; Match extends the diagonal by 1; else carry max(up,left)
- **Tags:** dynamic-programming, string · **Shared code:** running-best, memo-hit, dp-transition

## The turn (five words)
**Matched ends extend the diagonal.**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-65-longest-common-subsequence",
  "grammar": "v2.17",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "Walkable drying room from the doorway: a compact checkerboard DP floor at mid-depth, two letter rails at its edges, far room beyond.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "ness",
    "action": "Bottom-up body with compact upper half above visible long grounded legs. Bandaged hand points over diagonal match chips as two Buffers steady the complete letter rails.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the lower rail of letter tiles A C E",
      "face": "Serene tile-laying: lids half-closed, tiny closed smile, head level, hands deliberate on the next tile"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the upper rail of letter tiles A B C D E",
      "face": "Serene tile-laying: lids half-closed, tiny closed smile, chin level, both hands flat on the tile"
    }
  ],
  "cast": [
    "ness"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "ness",
    "positions": [
      "Ness at ABCDE source rows",
      "identical Ness at ACE target columns"
    ]
  },
  "witness": null,
  "null_marker": null,
  "data": "Left rail A B C D E; upper rail A C E. Gold match chips rise 1,2,3 along A/C/E. A quiet nonmatch cell receives value-2 chips from above and left and keeps 2. Answer jar holds three pebbles.",
  "modifiers": [],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "small physical numeric chips inset into the checker floor for the selected match and nonmatch cells"
    }
  ],
  "turn": "Matched ends extend the diagonal.",
  "oddity": "A gold 1-to-2-to-3 match trail runs diagonally between the letter rails while a separate two-arrow fork preserves 2 at a nonmatch cell.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "One warm doorway-side wash across the floor; the back room remains readable.",
    "deepSource": false
  },
  "probe": {
    "room": "the drying-room checkerboard with complete ABCDE and ACE edge rails",
    "who": "long-legged Ness points to match chips while two Buffers steady the rails; the identical full-size ness twin attends the second array dimension.",
    "impossible": "gold match chips advance 1,2,3 while a quieter two-arrow nonmatch cell stays at 2",
    "means": "matching letters extend the diagonal previous result by one; otherwise keep the larger result from above or left, yielding LCS length 3"
  },
  "notes": "The designated Go solution fills a (m+1)x(n+1) table for text1=ABCDE and text2=ACE. On equality it writes diagonal+1; otherwise it writes max(above,left). Selected match chips A/C/E have values 1/2/3. A nonmatching cell such as D versus E inherits 2 from both adjacent predecessors rather than extending the gold chain. The result is length 3. The jar has three pebbles and both full input rails remain visible. Exact worst-case time and space are O(m*n); the continuous green route represents one traversal of the total table cell space, not O(m+n). The two-stripe rug denotes Medium. Five distinct textures remain subordinate. Array-dimension cue: The retained DP table indexes both string prefixes. Exactly two full-size identical ness figures occupy its two directions; they are not minions.",
  "danger": {
    "complexity": "O(m*n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "hairline plaster crack on side"
    },
    {
      "surface": "ground",
      "detail": "chipped tile by C match",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on Ness hand"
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
- Setting: [`tiled-floor`](../../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [NESS](../../../../../memory-language/characters/ness/ness.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`checker-chip-state`](../../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(m*n) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_482 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable drying room from the doorway: a compact checkerboard DP floor at mid-depth, two letter rails at its edges, far room beyond.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by NESS] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body with compact upper half above visible long grounded legs. Bandaged hand points over diagonal match chips as two Buffers steady the complete letter rails.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the lower rail of letter tiles A C E; Serene tile-laying: lids half-closed, tiny closed smile, head level, hands deliberate on the next tile

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the upper rail of letter tiles A B C D E; Serene tile-laying: lids half-closed, tiny closed smile, chin level, both hands flat on the tile

[DIMENSIONS] 2D array: ness plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Ness at ABCDE source rows; identical Ness at ACE target columns. Keep the array and answer uncovered.

[MODIFIERS] checker-chip-state: small physical numeric chips inset into the checker floor for the selected match and nonmatch cells

[DATA] Left rail A B C D E; upper rail A C E. Gold match chips rise 1,2,3 along A/C/E. A quiet nonmatch cell receives value-2 chips from above and left and keeps 2. Answer jar holds three pebbles.

[ODDITY] A gold 1-to-2-to-3 match trail runs diagonally between the letter rails while a separate two-arrow fork preserves 2 at a nonmatch cell.

[TONE] steady craft, subtle: One warm doorway-side wash across the floor; the back room remains readable. Preserve each authored expression: BUFFER 1: Serene tile-laying: lids half-closed, tiny closed smile; BUFFER 2: Serene tile-laying: lids half-closed, tiny closed smile; NESS: mouth closed.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline plaster crack on side; chipped tile by C match; bandage on Ness hand; frayed near rug corner; dark doorway floor scuff.
```

## Recall probe (§15)
1. **Which room?** the drying-room checkerboard with complete ABCDE and ACE edge rails
2. **Who is in it, doing what?** long-legged Ness points to match chips while two Buffers steady the rails; the identical full-size ness twin attends the second array dimension.
3. **What is impossible?** gold match chips advance 1,2,3 while a quieter two-arrow nonmatch cell stays at 2
4. **What does it mean?** matching letters extend the diagonal previous result by one; otherwise keep the larger result from above or left, yielding LCS length 3

## Encoder notes
The designated Go solution fills a (m+1)x(n+1) table for text1=ABCDE and text2=ACE. On equality it writes diagonal+1; otherwise it writes max(above,left). Selected match chips A/C/E have values 1/2/3. A nonmatching cell such as D versus E inherits 2 from both adjacent predecessors rather than extending the gold chain. The result is length 3. The jar has three pebbles and both full input rails remain visible. Exact worst-case time and space are O(m*n); the continuous green route represents one traversal of the total table cell space, not O(m+n). The two-stripe rug denotes Medium. Five distinct textures remain subordinate. Array-dimension cue: The retained DP table indexes both string prefixes. Exactly two full-size identical ness figures occupy its two directions; they are not minions.
