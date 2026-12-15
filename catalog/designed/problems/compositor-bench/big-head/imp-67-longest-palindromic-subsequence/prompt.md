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

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-67-longest-palindromic-subsequence",
  "grammar": "v2.2",
  "setting": "compositor-bench",
  "kit": "big-head",
  "settingLine": "A bookbinder's bench room: one long letter-tile rail, a shelf of interval jars behind, shuttered window.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; one hand points from four linked b tiles across the a, the other points to the final interval jar labeled 4.",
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
  "witness": null,
  "null_marker": null,
  "data": "Five source tiles read b b b a b. Four b tiles glow and link across the a, while the final interval jar is labeled 4.",
  "modifiers": [],
  "props": [
    {
      "id": "cross-empty-slot",
      "where": "the widest interval jar still bare on the shelf until her hand fills it"
    },
    {
      "id": "spacer-blanks",
      "where": "a blank lower spacer tile capping each end of the rail's run"
    }
  ],
  "turn": "Matching ends add two inside.",
  "oddity": "Four b tiles glow and draw golden arcs over the a tile while the empty final interval jar lights up with length 4.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim shop where the linked b tiles and final interval jar cast the primary warm glow.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": "Expand around every centre like the substring version — a subsequence may skip letters, so contiguity is the wrong invariant.",
  "probe": {
    "room": "the bookbinder's bench room with one letter-tile rail and a shelf of interval jars",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed small girl pointing from four linked b tiles to the jar labeled 4, with a tortoise at each end of the rail",
    "impossible": "four b tiles lighting up and linking across the skipped a while the final interval jar glows with 4",
    "means": "dp[i][j] = dp[i+1][j-1] + 2 when the ends match, else max of dropping either end"
  },
  "notes": "Rules fired: interval DP (big-head) and a string compared from both ends (two Buffers at opposite ends of one rail, §3.5 palindrome combo). Big Idea test: 'matching ends add two to the inside' is the recurrence, so paradigm big-head anchors and the Buffers support. Cast Tya (small frame, big head) — she last starred four rooms back and the neighbour starred H. Hushed wonder invokes the deep-source exception (named); the oddity is an event, entangled with her pointing hands. State-forward exemption named: element count 7 — a witness would make 8, and Buffer may never witness. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Prop: [`spacer-blanks`](../../../../assets/props/spacer-blanks/prompt.md) — delimiters
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_464 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A bookbinder's bench room: one long letter-tile rail, a shelf of interval jars behind, shuttered window.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; one hand points from four linked b tiles across the a, the other points to the final interval jar labeled 4.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the rail's left end, both hands on the outermost letter tile, his short rail laid under it; Serene tile-laying: lids half-closed, tiny closed smile, head level, hands flat on the end tile

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — at the rail's right end, both hands on the outermost letter tile, mirroring the left tortoise; Serene tile-laying: lids half-closed, tiny closed smile, chin level, hands flat on the end tile

[MODIFIERS] cross-empty-slot: the widest interval jar still bare on the shelf until her hand fills it · spacer-blanks: a blank lower spacer tile capping each end of the rail's run

[DATA] Five source tiles read b b b a b. Four b tiles glow and link across the a, while the final interval jar is labeled 4.

[ODDITY] Four b tiles glow and draw golden arcs over the a tile while the empty final interval jar lights up with length 4.

[TONE] hushed wonder, theatrical: Cool dim shop where the linked b tiles and final interval jar cast the primary warm glow. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Expand around every centre like the substring version — a subsequence may skip letters, so contiguity is the wrong invariant.)
```

## Recall probe (§15)
1. **Which room?** the bookbinder's bench room with one letter-tile rail and a shelf of interval jars
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed small girl pointing from four linked b tiles to the jar labeled 4, with a tortoise at each end of the rail
3. **What is impossible?** four b tiles lighting up and linking across the skipped a while the final interval jar glows with 4
4. **What does it mean?** dp[i][j] = dp[i+1][j-1] + 2 when the ends match, else max of dropping either end

## Encoder notes
Rules fired: interval DP (big-head) and a string compared from both ends (two Buffers at opposite ends of one rail, §3.5 palindrome combo). Big Idea test: 'matching ends add two to the inside' is the recurrence, so paradigm big-head anchors and the Buffers support. Cast Tya (small frame, big head) — she last starred four rooms back and the neighbour starred H. Hushed wonder invokes the deep-source exception (named); the oddity is an event, entangled with her pointing hands. State-forward exemption named: element count 7 — a witness would make 8, and Buffer may never witness. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
