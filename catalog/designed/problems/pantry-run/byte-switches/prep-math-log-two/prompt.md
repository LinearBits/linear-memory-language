# Log two — memory room

> Easy · Math / Math · pattern: Integer log base 2 · O(log n)
> Folder: `problems/pantry-run/byte-switches/prep-math-log-two/` · legacy plate: `memory-scenes/problems/math/log-two.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return floor(log₂ n), the number of times n can be halved (rounding down) before it reaches 1, or −1 if n ≤ 0.
- **Idea:** Shift right until 1; count the shifts.
- **Recipe:** bits=0; while n>1 { n>>=1; bits++ }
- **Tags:** math · **Shared code:** —

## The turn (five words)
**Count the halvings until one.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-log-two",
  "setting": "pantry-run",
  "kit": "byte-switches",
  "settingLine": "A wood workshop has one integer-halving ladder on a chalkboard.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "ness",
    "action": "A student points to the final 1 after five right shifts.",
    "face": "Methodical: brows level, lips pressed, fingertip on the switch, arm along the row, eyes on that switch, head still."
  },
  "support": [],
  "cast": [
    "ness",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in under the slope, both hands at his sides, head tilted back to the beads rising into the rafters",
    "face": "Shy wonder: brows high, lids wide behind the huge glasses, mouth open, chin lifted, weight on the toes, gaze on the halves falling upward"
  },
  "null_marker": null,
  "data": "The ladder is 37→18→9→4→2→1; five shifts give floor(log₂37)=5.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "the graduated cup in Ness's free hand, three chips deep — the shift count carried forward"
    }
  ],
  "props": [],
  "turn": "Count the halvings until one.",
  "oddity": "The bead pile halves itself each time the pattern steps right, and the discarded halves fall upward into the sloped ceiling.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of lamplight low on the switch beam, the rafters above it unlit.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Using a floating-point log and rounding the result — the shift count is exact where the float is not.",
  "probe": {
    "room": "the workshop with one six-value halving ladder",
    "who": "a teen detective pushing the lit pattern one place right, a graduated cup in her free hand",
    "impossible": "each rightward step halving and truncating the prior integer",
    "means": "shift right until the value is 1, counting the shifts — that count is the integer log base two"
  },
  "notes": "Published Example 1 uses n=37 and returns 5. The previous scene lacked a checkable input or output."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_346 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A wood workshop has one integer-halving ladder on a chalkboard.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by NESS] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — A student points to the final 1 after five right shifts.; Methodical: brows level, lips pressed, fingertip on the switch, arm along the row, eyes on that switch, head still.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in under the slope, both hands at his sides, head tilted back to the beads rising into the rafters; Shy wonder: brows high, lids wide behind the huge glasses, mouth open, chin lifted, weight on the toes, gaze on the halves falling upward

[MODIFIERS] running total or prefix accumulation: the graduated cup in Ness's free hand, three chips deep — the shift count carried forward

[DATA] The ladder is 37→18→9→4→2→1; five shifts give floor(log₂37)=5.

[ODDITY] The bead pile halves itself each time the pattern steps right, and the discarded halves fall upward into the sloped ceiling.

[TONE] quiet suspense, medium: One pool of lamplight low on the switch beam, the rafters above it unlit. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Using a floating-point log and rounding the result — the shift count is exact where the float is not.)
```

## Recall probe (§15)
1. **Which room?** the workshop with one six-value halving ladder
2. **Who is in it, doing what?** a teen detective pushing the lit pattern one place right, a graduated cup in her free hand
3. **What is impossible?** each rightward step halving and truncating the prior integer
4. **What does it mean?** shift right until the value is 1, counting the shifts — that count is the integer log base two

## Encoder notes
Published Example 1 uses n=37 and returns 5. The previous scene lacked a checkable input or output.
