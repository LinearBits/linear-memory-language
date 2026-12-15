# Climbing Stairs — memory room

> Easy · Dynamic Programming / 1-D tables · pattern: 1D DP / Fibonacci · O(n)
> Folder: `problems/pantry-run/big-head/climbing-stairs/` · legacy plate: `memory-scenes/problems/dynamic-programming/climbing-stairs.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n (the number of stairs), where each move climbs either 1 or 2 steps, return the number of distinct move sequences that reach the top.
- **Idea:** Each step is reached from one-below or two-below.
- **Recipe:** 1D DP / Fibonacci; Each step is reached from one-below or two-below
- **Tags:** dynamic-programming, math · **Shared code:** —

## The turn (five words)
**Each stair sums two below**

## Room spec (grammar v2.15)
```json
{
  "id": "climbing-stairs",
  "grammar": "v2.15",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "A deep walkable larder with a stepped work shelf, a near rug, and an open far pantry route.",
  "anchor": {
    "owner": null,
    "beacon": "rolled-sheet",
    "performer": "leo",
    "action": "Bottom-up 3:1 waist-down body with compact head and chest. One hand holds a clipboard sheet with only stacked 5 and 8; the free hand drops a blank torn page into a bin while two pebble streams form 13 at step 6. No retained answer row.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the new 13, not the bin."
  },
  "support": [],
  "cast": [
    "leo",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "At the side of the shelf with a flour sack on his shoulder, feet planted wide",
    "face": "Startled witness: eyes wide, mouth parted, chest turned toward the flying pebbles"
  },
  "null_marker": null,
  "data": "At step 6, the clipboard keeps only live counts 5 and 8; two streams join at one new answer tile 13. Earlier pages in the bin are blank.",
  "modifiers": [],
  "props": [],
  "turn": "Each stair sums two below",
  "oddity": "Two small brass-pebble streams rise from the live 5 and 8 marks and meet at a single 13 tile on step 6.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash raking in from beside and above the doorway, flour dust hanging over the bins",
    "deepSource": false
  },
  "danger": {
    "complexity": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "branched plaster crack above Leo"
    },
    {
      "surface": "asset",
      "detail": "chipped shelf beside 13",
      "nearCue": true
    },
    {
      "surface": "person",
      "detail": "bandage on Bruno knee"
    },
    {
      "surface": "rug",
      "detail": "frayed near-right rug corner"
    },
    {
      "surface": "ground",
      "detail": "short scuff in floor varnish"
    }
  ],
  "trap": "Recurse on n-1 and n-2 with no memo — the same stair recounted exponentially many times.",
  "probe": {
    "room": "the deep larder with one step-6 work niche and no stored answer row",
    "who": "long-legged bottom-up Leo keeps two live counts on one clipboard while Bruno reacts beside him",
    "impossible": "two pebble streams from 5 and 8 form the new 13 tile without an extra hand",
    "means": "keep only prev and cur; each new stair count is their sum before rolling them forward"
  },
  "notes": "The designated Go solution returns n for n<=2, then keeps only prev and cur while advancing from i=3 through n; at i=6 the live 5 and 8 produce 13. Time O(n), extra space O(1), both worst-case. Rolled-sheet is the no-table sub-cue of big-head, so the established big-head folder remains the family location while the selected beacon is rolled-sheet. The discarded page is blank, and the only live state is on the clipboard; the stepped shelf is workspace, not a stored DP array. Bruno is the sole startled witness."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`rolled-sheet`](../../../../../assets/beacons/rolled-sheet/prompt.md) performed by [LEO](../../../../../memory-language/characters/leo/leo.md)
- Witness: [BRUNO](../../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 1 stripe
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(n) (worst-case); family O(n)
- Trap door: [`trap-door`](../../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_398 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A deep walkable larder with a stepped work shelf, a near rug, and an open far pantry route.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:rolled-sheet performed by LEO] bottom-up face/chest at 50% scale, waist-to-sole 3× waist-to-crown; compact-upper-sized clipboard with one sheet/two marks; torn blank pages at the boot; no retained table — Bottom-up 3:1 waist-down body with compact head and chest. One hand holds a clipboard sheet with only stacked 5 and 8; the free hand drops a blank torn page into a bin while two pebble streams form 13 at step 6. No retained answer row.; Calm upward build: brows level, mouth closed, gaze on the new 13, not the bin.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — At the side of the shelf with a flour sack on his shoulder, feet planted wide; Startled witness: eyes wide, mouth parted, chest turned toward the flying pebbles

[DATA] At step 6, the clipboard keeps only live counts 5 and 8; two streams join at one new answer tile 13. Earlier pages in the bin are blank.

[ODDITY] Two small brass-pebble streams rise from the live 5 and 8 marks and meet at a single 13 tile on step 6.

[TONE] steady craft, medium: Warm even wash raking in from beside and above the doorway, flour dust hanging over the bins. Only BRUNO reacts. Preserve each authored expression: LEO: mouth closed; BRUNO: Startled witness: eyes wide, mouth parted.

[RUG] undyed neutral wool rug with 1 border stripe; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recurse on n-1 and n-2 with no memo — the same stair recounted exponentially many times.)

[TEXTURE] branched plaster crack above Leo; chipped shelf beside 13; bandage on Bruno knee; frayed near-right rug corner; short scuff in floor varnish.
```

## Recall probe (§15)
1. **Which room?** the deep larder with one step-6 work niche and no stored answer row
2. **Who is in it, doing what?** long-legged bottom-up Leo keeps two live counts on one clipboard while Bruno reacts beside him
3. **What is impossible?** two pebble streams from 5 and 8 form the new 13 tile without an extra hand
4. **What does it mean?** keep only prev and cur; each new stair count is their sum before rolling them forward

## Encoder notes
The designated Go solution returns n for n<=2, then keeps only prev and cur while advancing from i=3 through n; at i=6 the live 5 and 8 produce 13. Time O(n), extra space O(1), both worst-case. Rolled-sheet is the no-table sub-cue of big-head, so the established big-head folder remains the family location while the selected beacon is rolled-sheet. The discarded page is blank, and the only live state is on the clipboard; the stepped shelf is workspace, not a stored DP array. Bruno is the sole startled witness.
