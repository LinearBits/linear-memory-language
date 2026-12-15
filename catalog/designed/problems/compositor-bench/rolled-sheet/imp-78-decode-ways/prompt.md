# Decode Ways — memory room

> Medium · Dynamic Programming / Reference problems · pattern: 1D DP decode ways · O(n)
> Folder: `problems/compositor-bench/rolled-sheet/imp-78-decode-ways/` · legacy plate: `memory-scenes/problems/dynamic-programming/decode-ways.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s of digits, return the number of ways to split it into codes 1–26 and read each code as a letter (1 → A through 26 → Z); a code never starts with 0, so '06' is invalid, and the answer is 0 when s cannot be decoded.
- **Idea:** Single digit and two-digit (10-26) transitions with rolling prev.
- **Recipe:** 1D DP decode ways; Single digit and two-digit (10-26) transitions with rolling prev
- **Tags:** dynamic-programming, string · **Shared code:** guard-empty

## The turn (five words)
**One digit, or two together.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-78-decode-ways",
  "grammar": "v2.2",
  "setting": "compositor-bench",
  "kit": "rolled-sheet",
  "settingLine": "Station telegraph office: a short digit-tile rail on a counter bench, brass fittings, frosted glass partition.",
  "anchor": {
    "owner": null,
    "beacon": "rolled-sheet",
    "performer": "leo",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; At the counter rail's live end, torso-sized clipboard tilted in with two tally marks, free hand dropping a torn page into the bin without looking.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "holding the digit rail at its left end while the three digit tiles glow in sequence",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even"
    }
  ],
  "cast": [
    "leo",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace inside at the counter's far end, donut in one hand, elbow on the brass rail",
    "face": "Bright surprise — brows lifted, eyes wide, a small delighted smile, head and chest turned toward the digit rail"
  },
  "null_marker": null,
  "data": "Three digit tiles on the short rail read 2, 2, 6. A result cup labeled 3 holds three way pebbles.",
  "modifiers": [],
  "props": [],
  "turn": "One digit, or two together.",
  "oddity": "Two golden arcs spring over adjacent digits to mark the valid pairs 22 and 26 as three white way pebbles collect in the result cup.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One amber pool on the digit rail; the office beyond in blue-grey shadow; steam drifting past the partition.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Enumerate every way of splitting the digits into pieces and validate each — exponential branching for a two-term recurrence.",
  "probe": {
    "room": "the station telegraph office with a short digit rail on the counter",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; with a two-mark clipboard, a tortoise setting digit tiles, a big kid at the rail",
    "impossible": "two glowing arcs leaping over the adjacent pairs 22 and 26 while exactly three way pebbles gather in the cup",
    "means": "carry two running counts: this digit alone if non-zero, plus the pair when it reads ten to twenty-six"
  },
  "notes": "Two rules fire: Buffer (the input is a string) and rolled-sheet (prev and cur only, O(1) space, no table in frame). Ladder puts paradigm above Buffer's substrate rung, so rolled-sheet anchors and Buffer supports. The ten-to-twenty-six test is a value check, not a positional one, so no Mr. Null (invalidity of that kind stays with a human's recoil). rolled-sheet is a state beacon and Buffer may never witness, so Ben is cast beacon-free for the reaction — three characters, at cap. Same anchor and setting as the balanced-string room three doors back, so this one differs by architecture (telegraph counter vs composing bench), performer, register and oddity. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`rolled-sheet`](../../../../assets/beacons/rolled-sheet/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_429 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Station telegraph office: a short digit-tile rail on a counter bench, brass fittings, frosted glass partition.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:rolled-sheet performed by LEO] bottom-up face/chest at 50% scale, waist-to-sole 3× waist-to-crown; compact-upper-sized clipboard with one sheet/two marks; torn blank pages at the boot; no retained table — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; At the counter rail's live end, torso-sized clipboard tilted in with two tally marks, free hand dropping a torn page into the bin without looking.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — holding the digit rail at its left end while the three digit tiles glow in sequence; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level, weight even

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace inside at the counter's far end, donut in one hand, elbow on the brass rail; Bright surprise — brows lifted, eyes wide, a small delighted smile, head and chest turned toward the digit rail

[DATA] Three digit tiles on the short rail read 2, 2, 6. A result cup labeled 3 holds three way pebbles.

[ODDITY] Two golden arcs spring over adjacent digits to mark the valid pairs 22 and 26 as three white way pebbles collect in the result cup.

[TONE] quiet suspense, medium: One amber pool on the digit rail; the office beyond in blue-grey shadow; steam drifting past the partition. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Enumerate every way of splitting the digits into pieces and validate each — exponential branching for a two-term recurrence.)
```

## Recall probe (§15)
1. **Which room?** the station telegraph office with a short digit rail on the counter
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; with a two-mark clipboard, a tortoise setting digit tiles, a big kid at the rail
3. **What is impossible?** two glowing arcs leaping over the adjacent pairs 22 and 26 while exactly three way pebbles gather in the cup
4. **What does it mean?** carry two running counts: this digit alone if non-zero, plus the pair when it reads ten to twenty-six

## Encoder notes
Two rules fire: Buffer (the input is a string) and rolled-sheet (prev and cur only, O(1) space, no table in frame). Ladder puts paradigm above Buffer's substrate rung, so rolled-sheet anchors and Buffer supports. The ten-to-twenty-six test is a value check, not a positional one, so no Mr. Null (invalidity of that kind stays with a human's recoil). rolled-sheet is a state beacon and Buffer may never witness, so Ben is cast beacon-free for the reaction — three characters, at cap. Same anchor and setting as the balanced-string room three doors back, so this one differs by architecture (telegraph counter vs composing bench), performer, register and oddity. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
