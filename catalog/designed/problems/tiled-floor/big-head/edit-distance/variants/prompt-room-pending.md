# Edit Distance — memory room

> Medium · Dynamic Programming / 2-D tables · pattern: 2D DP edit distance · O(m*n)
> Folder: `problems/tiled-floor/big-head/edit-distance/` · legacy plate: `memory-scenes/problems/dynamic-programming/edit-distance.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two strings word1 and word2 of lowercase letters, return the minimum number of single-character insertions, deletions, and replacements needed to turn word1 into word2.
- **Idea:** Grid: equal chars take the diagonal; else 1+min(up,left,diag).
- **Recipe:** 2D DP edit distance; Grid: equal chars take the diagonal; else 1+min(up,left,diag)
- **Tags:** dynamic-programming, string · **Shared code:** —

## The turn (five words)
**Equal letters take the diagonal**

## Room spec (grammar v2.17)
```json
{
  "id": "edit-distance",
  "grammar": "v2.17",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "A walkable checkerboard workshop with top and left letter rails, receding benches and an open far doorway.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "link",
    "action": "Bottom-up body: compact face and chest over 3:1 waist-down legs. At the O/O crossing, one hand points back to the H/R diagonal 1 and the other places the new 1; both feet stay clear of the chips.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the new O/O 1."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Finishing the top HORSE rail, holding only a blank spare tile",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, each tile laid perfectly straight"
    },
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Finishing the left ROS rail, holding only a blank spare tile",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, the tile held perfectly straight"
    }
  ],
  "cast": [
    "link"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "link",
    "positions": [
      "Link at HORSE column rail",
      "identical Link at ROS row rail"
    ]
  },
  "witness": null,
  "null_marker": null,
  "data": "Top HORSE, left ROS; corner 0; H/R=1, O/R=2, H/O=2, O/O=1; final S/E=3. The O tiles align at the unchanged 1.",
  "modifiers": [],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "each answered cell is a palm-sized chip in the floor's own checker pattern"
    },
    {
      "id": "skirting-bounds",
      "where": "top and left wooden rails meet at the 0 chip for both empty-prefix base cases"
    }
  ],
  "turn": "Equal letters take the diagonal",
  "oddity": "The H/R chip marked 1 tips along a short glowing diagonal into the O/O chip, which stays 1 because the letters match.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden late rake from beside and above the doorway across the tiles, dust motes, lifted chins",
    "deepSource": false
  },
  "danger": {
    "complexity": "O(m·n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "branched side-wall plaster crack"
    },
    {
      "surface": "asset",
      "detail": "chipped grid divider beside O/O",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on Buffer knee"
    },
    {
      "surface": "rug",
      "detail": "frayed near-left rug corner"
    },
    {
      "surface": "ground",
      "detail": "short floor scuff before rug"
    }
  ],
  "probe": {
    "room": "the checkerboard workshop floor with letter rails on its top and left edges",
    "who": "bottom-up Link with a compact upper body and dominant long legs, flanked by two calm Buffers at the letter rails; the identical full-size link twin attends the second array dimension.",
    "impossible": "the solved H/R chip moves itself diagonally into the equal O/O cell without increasing its value",
    "means": "equal letters reuse the diagonal; a mismatch takes one plus the smallest of above, left, and diagonal"
  },
  "notes": "The designated Go solution fills a (m+1) by (n+1) table from empty-prefix bases, compares word1[i-1] with word2[j-1], and returns dp[m][n]. HORSE to ROS costs 3; at O/O the diagonal 1 is reused, while the up and left alternatives are 2. Time O(m·n) and extra space O(m·n), both worst-case; the green route encodes linear work in total table cells, not a claim that m and n are one equal scale. Big-head bottom-up anchors, two Buffers support the separate word rails. The optional trap is omitted to keep the full input, worked cell, final value, three canonical characters, and five textures legible. Array-dimension cue: DP prefix table indexes source and target prefixes. Exactly two full-size identical link figures occupy its two directions; they are not minions."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [LINK](../../../../../memory-language/characters/link/link.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`checker-chip-state`](../../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Prop: [`skirting-bounds`](../../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(m·n) (worst-case); family O(n)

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

[SETTING] A walkable checkerboard workshop with top and left letter rails, receding benches and an open far doorway.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:big-head performed by LINK] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body: compact face and chest over 3:1 waist-down legs. At the O/O crossing, one hand points back to the H/R diagonal 1 and the other places the new 1; both feet stay clear of the chips.; Calm upward build: brows level, mouth closed, gaze on the new O/O 1.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Finishing the top HORSE rail, holding only a blank spare tile; Unbothered serenity — half-lidded, tiny smile, deliberate hands, each tile laid perfectly straight

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Finishing the left ROS rail, holding only a blank spare tile; Unbothered serenity — half-lidded, tiny smile, deliberate hands, the tile held perfectly straight

[DIMENSIONS] 2D array: link plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Link at HORSE column rail; identical Link at ROS row rail. Keep the array and answer uncovered.

[MODIFIERS] checker-chip-state: each answered cell is a palm-sized chip in the floor's own checker pattern · skirting-bounds: top and left wooden rails meet at the 0 chip for both empty-prefix base cases

[DATA] Top HORSE, left ROS; corner 0; H/R=1, O/R=2, H/O=2, O/O=1; final S/E=3. The O tiles align at the unchanged 1.

[ODDITY] The H/R chip marked 1 tips along a short glowing diagonal into the O/O chip, which stays 1 because the letters match.

[TONE] warm triumph, medium: Golden late rake from beside and above the doorway across the tiles, dust motes, lifted chins. Preserve each authored expression: BUFFER 1: Unbothered serenity — half-lidded, tiny smile; BUFFER 2: Unbothered serenity — half-lidded, tiny smile; LINK: mouth closed.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] branched side-wall plaster crack; chipped grid divider beside O/O; bandage on Buffer knee; frayed near-left rug corner; short floor scuff before rug.
```

## Recall probe (§15)
1. **Which room?** the checkerboard workshop floor with letter rails on its top and left edges
2. **Who is in it, doing what?** bottom-up Link with a compact upper body and dominant long legs, flanked by two calm Buffers at the letter rails; the identical full-size link twin attends the second array dimension.
3. **What is impossible?** the solved H/R chip moves itself diagonally into the equal O/O cell without increasing its value
4. **What does it mean?** equal letters reuse the diagonal; a mismatch takes one plus the smallest of above, left, and diagonal

## Encoder notes
The designated Go solution fills a (m+1) by (n+1) table from empty-prefix bases, compares word1[i-1] with word2[j-1], and returns dp[m][n]. HORSE to ROS costs 3; at O/O the diagonal 1 is reused, while the up and left alternatives are 2. Time O(m·n) and extra space O(m·n), both worst-case; the green route encodes linear work in total table cells, not a claim that m and n are one equal scale. Big-head bottom-up anchors, two Buffers support the separate word rails. The optional trap is omitted to keep the full input, worked cell, final value, three canonical characters, and five textures legible. Array-dimension cue: DP prefix table indexes source and target prefixes. Exactly two full-size identical link figures occupy its two directions; they are not minions.
