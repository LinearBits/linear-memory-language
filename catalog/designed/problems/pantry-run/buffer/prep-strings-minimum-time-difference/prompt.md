# Minimum Time Difference — memory room

> Medium · Strings / Strings · pattern: Sort + Wrap-around · O(n log n)
> Folder: `problems/pantry-run/buffer/prep-strings-minimum-time-difference/` · legacy plate: `memory-scenes/problems/strings/minimum-time-difference.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of at least two 24-hour times in "HH:MM" format, return the minimum difference in minutes between any two of them, measured the shorter way around the clock (23:59 and 00:00 are 1 minute apart).
- **Idea:** Convert each clock time to minutes, sort them on a 1440-minute circle, and compare adjacent gaps plus the midnight wrap-around.
- **Recipe:** convert times to minutes, sort them, compare adjacent gaps, and include the midnight wrap-around gap
- **Tags:** string, sorting · **Shared code:** guard-empty, sort-call, running-best

## The turn (five words)
**the clock wraps past midnight**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-minimum-time-difference",
  "setting": "pantry-run",
  "kit": "buffer",
  "settingLine": "Blue pantry with two clock crates for 23:59 and 00:00 beside one midnight-wrap arrow.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer checks the 23:59 and 00:00 crates as a curved arrow identifies the one-minute midnight gap.",
    "face": "Unbothered serenity: lids half-lowered, tiny closed smile, head level between the two bins, deliberate hands, weight even."
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "one pace in on the side wall, a spare dial in his hand, body turned to the runaway bin",
    "face": "Measured double-take: brows up, mouth closed, head and chest turned to the runaway bin, chin lifted, one hand paused mid-gesture, weight back on the heels."
  },
  "null_marker": null,
  "data": "Input [\"23:59\",\"00:00\"] has a circular wrap gap of 1 minute; no third example time is present.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the two time crates are compared after converting their labels to minutes"
    }
  ],
  "props": [
    {
      "id": "adjacent-hands",
      "where": "Buffer checks the two adjacent clock crates across midnight"
    }
  ],
  "turn": "the clock wraps past midnight",
  "oddity": "The 00:00 bin has slid the whole length of the run on its own to butt against the 23:59 bin beside Buffer's hands.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dim pantry, the dials' pale faces the single primary source, slow still air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "compare every pair of times — sort once, and only neighbours plus the wrap can be closest",
  "probe": {
    "room": "the blue pantry with only two clock crates, 23:59 and 00:00",
    "who": "Buffer checking the midnight wrap while H watches",
    "impossible": "a one-minute arrow curving across midnight between the two crates",
    "means": "convert to minutes, sort, take the smallest adjacent gap, and the wrap gap 1440 minus last plus first"
  },
  "notes": "Published example is 23:59 and 00:00, output 1 minute. Both views show only those two times."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Prop: [`adjacent-hands`](../../../../assets/props/adjacent-hands/prompt.md) — adjacent-pair comparison
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_348 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Blue pantry with two clock crates for 23:59 and 00:00 beside one midnight-wrap arrow.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer checks the 23:59 and 00:00 crates as a curved arrow identifies the one-minute midnight gap.; Unbothered serenity: lids half-lowered, tiny closed smile, head level between the two bins, deliberate hands, weight even.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — one pace in on the side wall, a spare dial in his hand, body turned to the runaway bin; Measured double-take: brows up, mouth closed, head and chest turned to the runaway bin, chin lifted, one hand paused mid-gesture, weight back on the heels.

[MODIFIERS] sorting: the two time crates are compared after converting their labels to minutes · adjacent-hands: Buffer checks the two adjacent clock crates across midnight

[DATA] Input ["23:59","00:00"] has a circular wrap gap of 1 minute; no third example time is present.

[ODDITY] The 00:00 bin has slid the whole length of the run on its own to butt against the 23:59 bin beside Buffer's hands.

[TONE] hushed wonder, theatrical: cool dim pantry, the dials' pale faces the single primary source, slow still air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (compare every pair of times — sort once, and only neighbours plus the wrap can be closest)
```

## Recall probe (§15)
1. **Which room?** the blue pantry with only two clock crates, 23:59 and 00:00
2. **Who is in it, doing what?** Buffer checking the midnight wrap while H watches
3. **What is impossible?** a one-minute arrow curving across midnight between the two crates
4. **What does it mean?** convert to minutes, sort, take the smallest adjacent gap, and the wrap gap 1440 minus last plus first

## Encoder notes
Published example is 23:59 and 00:00, output 1 minute. Both views show only those two times.
