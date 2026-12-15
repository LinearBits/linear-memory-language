# Swap Adjacent in LR String — memory room

> Medium · Strings / Strings · pattern: Two Pointers · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-swap-adjacent-in-lr-string/` · legacy plate: `memory-scenes/problems/strings/swap-adjacent-in-lr-string.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two equal-length strings start and target made of 'L', 'R' and 'X', where one move replaces an occurrence of "XL" with "LX" or of "RX" with "XR", return true if some sequence of moves turns start into target, otherwise false.
- **Idea:** Skip X gaps with two cursors, require the remaining L/R order to match, forbid L from moving right, and forbid R from moving left.
- **Recipe:** skip X with two pointers; preserve L/R order, forbid L moving right, and forbid R moving left
- **Tags:** string · **Shared code:** —

## The turn (five words)
**L slides left, R right**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-swap-adjacent-in-lr-string",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Sunlit print shop with two nine-tile START and TARGET racks on the compositor bench.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Start Buffer and target Buffer compare the exact nine-tile racks beside a green confirmation check.",
    "face": "Unbothered serenity: half-lidded eyes, tiny smile, head level along the rail, one deliberate hand riding the sliding tile, weight even"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "The second Buffer stands by the TARGET rack, checking matching non-X letter order.",
      "face": "Unbothered serenity: half-lidded eyes, tiny smile, head turned to the upper rail, tile held up in both hands, weight even"
    }
  ],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace inside on the side wall, donut in hand, head and chest snapped toward the self-sliding tile",
    "face": "Wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the sliding L, weight back, donut forgotten"
  },
  "null_marker": null,
  "data": "START RXXLRXRXL transforms to TARGET XRLXXRRLX under legal XL→LX and RX→XR moves; answer true.",
  "modifiers": [],
  "props": [
    {
      "id": "spacer-blanks",
      "where": "each X tile is a skipped spacer in the two nine-tile racks"
    }
  ],
  "turn": "L slides left, R right",
  "oddity": "The L tile slides leftward on its own under Buffer's hand, riding the blank tiles toward the spot where the target Buffer's L waits",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Bright flat daylight through the shop windows, hard edges, the sliding tile the one moving thing, Ben mid-startle",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Simulate the swaps — a BFS over every reachable string — instead of matching the non-X letters in order.",
  "probe": {
    "room": "the sunlit print shop with START and TARGET nine-tile racks",
    "who": "two Buffers comparing the complete racks while Ben looks on",
    "impossible": "the legal target arrangement settling into place beside the green check",
    "means": "skip X on both; letters must match in order; an L may only move left (i >= j), an R only right (i <= j)"
  },
  "notes": "Published example uses the full nine-character strings, not the former four-tile illustration. Both views show exact strings and true."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`spacer-blanks`](../../../../assets/props/spacer-blanks/prompt.md) — delimiters
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_364 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Sunlit print shop with two nine-tile START and TARGET racks on the compositor bench.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Start Buffer and target Buffer compare the exact nine-tile racks beside a green confirmation check.; Unbothered serenity: half-lidded eyes, tiny smile, head level along the rail, one deliberate hand riding the sliding tile, weight even

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — The second Buffer stands by the TARGET rack, checking matching non-X letter order.; Unbothered serenity: half-lidded eyes, tiny smile, head turned to the upper rail, tile held up in both hands, weight even

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace inside on the side wall, donut in hand, head and chest snapped toward the self-sliding tile; Wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the sliding L, weight back, donut forgotten

[MODIFIERS] spacer-blanks: each X tile is a skipped spacer in the two nine-tile racks

[DATA] START RXXLRXRXL transforms to TARGET XRLXXRRLX under legal XL→LX and RX→XR moves; answer true.

[ODDITY] The L tile slides leftward on its own under Buffer's hand, riding the blank tiles toward the spot where the target Buffer's L waits

[TONE] comic chaos, theatrical: Bright flat daylight through the shop windows, hard edges, the sliding tile the one moving thing, Ben mid-startle. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Simulate the swaps — a BFS over every reachable string — instead of matching the non-X letters in order.)
```

## Recall probe (§15)
1. **Which room?** the sunlit print shop with START and TARGET nine-tile racks
2. **Who is in it, doing what?** two Buffers comparing the complete racks while Ben looks on
3. **What is impossible?** the legal target arrangement settling into place beside the green check
4. **What does it mean?** skip X on both; letters must match in order; an L may only move left (i >= j), an R only right (i <= j)

## Encoder notes
Published example uses the full nine-character strings, not the former four-tile illustration. Both views show exact strings and true.
