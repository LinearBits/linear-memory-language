# Is square — memory room

> Easy · Intervals / Intervals · pattern: Compare six pairwise distances · O(1)
> Folder: `problems/key-cabinet/magnifying-glass/prep-intervals-is-square/` · legacy plate: `memory-scenes/problems/intervals/is-square.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array points of exactly four points with integer coordinates, listed in any order, return true if they are the four corners of a square with positive side length (the square may be rotated) and false otherwise.
- **Idea:** A square has 4 equal sides, 2 equal diagonals, and side != diagonal.
- **Recipe:** 6 pairwise dists; counts[side]==4 && counts[diag]==2 && side!=diag
- **Tags:** intervals · **Shared code:** guard-empty, sort-call, hashmap-count

## The turn (five words)
**Four equal sides, two diagonals.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-intervals-is-square",
  "setting": "key-cabinet",
  "kit": "magnifying-glass",
  "settingLine": "Surveyor’s entry hall: a large coordinate board holds four plotted corners and their six pairwise distances.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "leo",
    "action": "Leo inspects the four equal green sides and two purple diagonals through his lens while H checks the true result.",
    "face": "Detail fascination: magnifying glass on the equal green sides and crossed purple diagonals."
  },
  "support": [],
  "cast": [
    "leo",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "at full height beside the coordinate board checking the four-plus-two distance tally",
    "face": "Measured recognition that the four sides share squared distance four and both diagonals share eight."
  },
  "null_marker": null,
  "data": "Four plotted points (0,0), (0,2), (2,2), (2,0) make four squared side distances of 4 and two squared diagonal distances of 8.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "the board groups four equal squared side distances and two equal squared diagonals"
    }
  ],
  "props": [],
  "turn": "Four equal sides, two diagonals.",
  "oddity": "The four side edges glow together around the plotted square and the two equal diagonals cross through its centre.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim hall where the fused tag itself is the single glowing primary source, motionless air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Check the four sides in the order the points were given, assuming they arrive around the square.",
  "probe": {
    "room": "the surveyor’s entry hall with a plotted square on the coordinate board",
    "who": "Leo inspects the four equal green sides and two purple diagonals through his lens while H checks the true result.",
    "impossible": "The four side edges glow together around the plotted square and the two equal diagonals cross through its centre.",
    "means": "check all six pairwise squared distances: four equal nonzero values 4 and two equal larger values 8 imply a square"
  },
  "notes": "Worked-example audit: Exact published points form a side-length-2 square. Four pairwise squared sides are 4 each; two pairwise squared diagonals are 8 each. A draft wrongly labeled aggregate 16 as one side squared and was replaced."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_354 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Surveyor’s entry hall: a large coordinate board holds four plotted corners and their six pairwise distances.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by LEO] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Leo inspects the four equal green sides and two purple diagonals through his lens while H checks the true result.; Detail fascination: magnifying glass on the equal green sides and crossed purple diagonals.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — at full height beside the coordinate board checking the four-plus-two distance tally; Measured recognition that the four sides share squared distance four and both diagonals share eight.

[MODIFIERS] frequency counting: the board groups four equal squared side distances and two equal squared diagonals

[DATA] Four plotted points (0,0), (0,2), (2,2), (2,0) make four squared side distances of 4 and two squared diagonal distances of 8.

[ODDITY] The four side edges glow together around the plotted square and the two equal diagonals cross through its centre.

[TONE] hushed wonder, theatrical: Cool dim hall where the fused tag itself is the single glowing primary source, motionless air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Check the four sides in the order the points were given, assuming they arrive around the square.)
```

## Recall probe (§15)
1. **Which room?** the surveyor’s entry hall with a plotted square on the coordinate board
2. **Who is in it, doing what?** Leo inspects the four equal green sides and two purple diagonals through his lens while H checks the true result.
3. **What is impossible?** The four side edges glow together around the plotted square and the two equal diagonals cross through its centre.
4. **What does it mean?** check all six pairwise squared distances: four equal nonzero values 4 and two equal larger values 8 imply a square

## Encoder notes
Worked-example audit: Exact published points form a side-length-2 square. Four pairwise squared sides are 4 each; two pairwise squared diagonals are 8 each. A draft wrongly labeled aggregate 16 as one side squared and was replaced.
