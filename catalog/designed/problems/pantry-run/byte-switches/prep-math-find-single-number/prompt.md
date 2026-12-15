# Find single number — memory room

> Easy · Math / Math · pattern: Singleton XOR · O(n)
> Folder: `problems/pantry-run/byte-switches/prep-math-find-single-number/` · legacy plate: `memory-scenes/problems/math/single-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a non-empty integer array nums in which every value appears exactly twice except for one value that appears once, return that single value.
- **Idea:** Pairs cancel under XOR; the lonely value survives.
- **Recipe:** acc=0; acc^=each num; return acc
- **Tags:** math · **Shared code:** hashmap-count, xor-fold

## The turn (five words)
**Pairs cancel; the loner survives.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-find-single-number",
  "setting": "pantry-run",
  "kit": "byte-switches",
  "settingLine": "A tile workshop holds one five-value input row and a single-number board.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "dex",
    "action": "A child points at the glowing 4 while the repeated 1 and 2 tiles remain separate in the original input order.",
    "face": "Methodical: brows level, lips pressed, index finger on one switch, arm straight along the row, eyes on that switch, head still."
  },
  "support": [],
  "cast": [
    "dex",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall, donut in one hand, the other flat on the bin run's edge",
    "face": "Wide-eyed surprise: brows shot up, round O-mouth, chin pulled back, weight rocked onto his heels, body and gaze turned to the cancelling jars"
  },
  "null_marker": null,
  "data": "The board reads nums=[4,1,2,1,2] and single=4; the five tiles repeat 4,1,2,1,2 without misleading grouping bands.",
  "modifiers": [
    {
      "name": "duplicate detection",
      "where": "the two unmistakably identical striped jars sitting among the plain ones in the run"
    }
  ],
  "props": [],
  "turn": "Pairs cancel; the loner survives.",
  "oddity": "The two striped jars meet over his switch hand and cancel into nothing, leaving two bare bins and the amber jar standing alone.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim cellar; the surviving amber jar is the room's single source, its glow pooling on the switch board.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Counting every value into a hash map first — a whole extra structure the XOR fold never needed.",
  "probe": {
    "room": "the tile workshop with five input tiles",
    "who": "a wizard boy with one finger on a toggle, arm along the row",
    "impossible": "the lone 4 staying bright while each duplicate value cancels conceptually",
    "means": "fold every value with XOR into one accumulator; equal pairs cancel and the survivor is the answer"
  },
  "notes": "Published Example 1 is [4,1,2,1,2] with answer 4. An intermediate draft incorrectly banded 1 with 2; the approved images omit those bands."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_364 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A tile workshop holds one five-value input row and a single-number board.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by DEX] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — A child points at the glowing 4 while the repeated 1 and 2 tiles remain separate in the original input order.; Methodical: brows level, lips pressed, index finger on one switch, arm straight along the row, eyes on that switch, head still.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall, donut in one hand, the other flat on the bin run's edge; Wide-eyed surprise: brows shot up, round O-mouth, chin pulled back, weight rocked onto his heels, body and gaze turned to the cancelling jars

[MODIFIERS] duplicate detection: the two unmistakably identical striped jars sitting among the plain ones in the run

[DATA] The board reads nums=[4,1,2,1,2] and single=4; the five tiles repeat 4,1,2,1,2 without misleading grouping bands.

[ODDITY] The two striped jars meet over his switch hand and cancel into nothing, leaving two bare bins and the amber jar standing alone.

[TONE] hushed wonder, theatrical: Cool dim cellar; the surviving amber jar is the room's single source, its glow pooling on the switch board. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Counting every value into a hash map first — a whole extra structure the XOR fold never needed.)
```

## Recall probe (§15)
1. **Which room?** the tile workshop with five input tiles
2. **Who is in it, doing what?** a wizard boy with one finger on a toggle, arm along the row
3. **What is impossible?** the lone 4 staying bright while each duplicate value cancels conceptually
4. **What does it mean?** fold every value with XOR into one accumulator; equal pairs cancel and the survivor is the answer

## Encoder notes
Published Example 1 is [4,1,2,1,2] with answer 4. An intermediate draft incorrectly banded 1 with 2; the approved images omit those bands.
