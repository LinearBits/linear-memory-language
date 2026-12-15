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

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-65-longest-common-subsequence",
  "grammar": "v2.2",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "A drying-room floor of bold checkerboard tiles, two letter-tile rails set along its near and left edges.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "ness",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside two tile rails and pointing to the three matched letters A, C and E as their links glow.",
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
  "witness": null,
  "null_marker": null,
  "data": "The long rail reads a b c d e and the short rail reads a c e; the a, c and e matches lead to the final LCS length 3.",
  "modifiers": [],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "each answered cell's value as a palm-sized chip laid into the floor's own checker pattern"
    },
    {
      "id": "skirting-bounds",
      "where": "the wooden skirting strip along the zero row and column, every chip on it blank"
    }
  ],
  "turn": "Matched ends extend the diagonal.",
  "oddity": "Three golden links trace A to A, C to C and E to E while the unmatched B and D stay dim.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash from the door side across the whole floor, no lamp lit, the air perfectly still.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m*n)"
  },
  "trap": "Hunt the longest common substring instead — a subsequence may skip letters, so the contiguous answer comes out short.",
  "probe": {
    "room": "the drying-room checkerboard floor with a letter-tile rail on two edges",
    "who": "the bottom-up performer with a compact upper body over long grounded legs; Ness pointing to three matching letters with a tortoise at each rail end",
    "impossible": "three golden links tracing the A, C and E matches between the two rails",
    "means": "dp[i][j] = dp[i-1][j-1] + 1 on a match, else max(dp[i-1][j], dp[i][j-1])"
  },
  "notes": "Rules fired: 2-D DP (big-head) and strings with two strings compared character by character (two Buffers, §3.5 combo). Big Idea test: 'a match extends the diagonal', a paradigm sentence, so big-head anchors and the Buffers support — the tiled-floor guard explicitly assigns a cell built from earlier answered cells to big-head, never tile-march. Setting is the dp grid, with the two string rails nested as edge furniture at working scale. Cast Ness for the lean-frame contrast; Quest starred the neighbour. State-forward exemption named: element count 7 (Ness, two Buffers, the rails' data, the chip grid, the oddity, the climb) — a witness would make 8, and Buffer may never witness. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`checker-chip-state`](../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Prop: [`skirting-bounds`](../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_433 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A drying-room floor of bold checkerboard tiles, two letter-tile rails set along its near and left edges.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by NESS] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside two tile rails and pointing to the three matched letters A, C and E as their links glow.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the lower rail of letter tiles A C E; Serene tile-laying: lids half-closed, tiny closed smile, head level, hands deliberate on the next tile

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the upper rail of letter tiles A B C D E; Serene tile-laying: lids half-closed, tiny closed smile, chin level, both hands flat on the tile

[MODIFIERS] checker-chip-state: each answered cell's value as a palm-sized chip laid into the floor's own checker pattern · skirting-bounds: the wooden skirting strip along the zero row and column, every chip on it blank

[DATA] The long rail reads a b c d e and the short rail reads a c e; the a, c and e matches lead to the final LCS length 3.

[ODDITY] Three golden links trace A to A, C to C and E to E while the unmatched B and D stay dim.

[TONE] steady craft, subtle: Warm even wash from the door side across the whole floor, no lamp lit, the air perfectly still.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Hunt the longest common substring instead — a subsequence may skip letters, so the contiguous answer comes out short.)
```

## Recall probe (§15)
1. **Which room?** the drying-room checkerboard floor with a letter-tile rail on two edges
2. **Who is in it, doing what?** the bottom-up performer with a compact upper body over long grounded legs; Ness pointing to three matching letters with a tortoise at each rail end
3. **What is impossible?** three golden links tracing the A, C and E matches between the two rails
4. **What does it mean?** dp[i][j] = dp[i-1][j-1] + 1 on a match, else max(dp[i-1][j], dp[i][j-1])

## Encoder notes
Rules fired: 2-D DP (big-head) and strings with two strings compared character by character (two Buffers, §3.5 combo). Big Idea test: 'a match extends the diagonal', a paradigm sentence, so big-head anchors and the Buffers support — the tiled-floor guard explicitly assigns a cell built from earlier answered cells to big-head, never tile-march. Setting is the dp grid, with the two string rails nested as edge furniture at working scale. Cast Ness for the lean-frame contrast; Quest starred the neighbour. State-forward exemption named: element count 7 (Ness, two Buffers, the rails' data, the chip grid, the oddity, the climb) — a witness would make 8, and Buffer may never witness. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
