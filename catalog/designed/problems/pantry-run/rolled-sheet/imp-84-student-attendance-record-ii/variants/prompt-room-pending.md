# Student Attendance Record II — memory room

> Hard · Dynamic Programming / Reference problems · pattern: DP with 6 states [2A][3L] · O(n)
> Folder: `problems/pantry-run/rolled-sheet/imp-84-student-attendance-record-ii/` · legacy plate: `memory-scenes/problems/dynamic-programming/student-attendance-record-ii.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given n, return how many attendance records of length n over the letters 'A' (absent), 'L' (late) and 'P' (present) are eligible for an award, meaning fewer than 2 'A' in total and never 3 or more consecutive 'L'. Return the count modulo 10⁹ + 7.
- **Idea:** Transition on P/L/A with mod 1e9+7.
- **Recipe:** DP with 6 states [2A][3L]; Transition on P/L/A with mod 1e9+7
- **Tags:** dynamic-programming · **Shared code:** —

## The turn (five words)
**Six running counts remember everything**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-84-student-attendance-record-ii",
  "grammar": "v2.17",
  "setting": "pantry-run",
  "kit": "rolled-sheet",
  "settingLine": "A narrow scullery pantry: one run of identical bins along a whitewashed wall under a louvred vent.",
  "anchor": {
    "owner": null,
    "beacon": "rolled-sheet",
    "performer": "dex",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; torso-sized clipboard tilted to the work, free hand dropping a torn page into the bin at his boot without looking.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Laying the P, L and A tiles into the shallow tray on the bin ledge, one at a time",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands, tile footprints behind him"
    }
  ],
  "cast": [
    "dex",
    "ben"
  ],
  "dimensionClones": {
    "rank": 2,
    "human": "dex",
    "positions": [
      "Dex at absence-count row",
      "identical Dex at late-streak column"
    ]
  },
  "witness": {
    "human": "ben",
    "doing": "beside the record display with his donut, watching the eight cards",
    "face": "Warm recognition — brows raised, eyes on the valid records, a small smile"
  },
  "null_marker": null,
  "data": "For n = 2 days, exactly eight awardable record cards read PP, PL, LP, LL, PA, AP, AL, LA. The result plaque reads 8.",
  "modifiers": [],
  "props": [
    {
      "id": "under-arm-temp",
      "where": "the two-mark rolling clipboard and the old torn page discarded beside the bin"
    }
  ],
  "turn": "Six running counts remember everything",
  "oddity": "Eight valid two-day cards fill the board while a six-light A-by-L state clipboard stays in hand and the old page falls away.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Hard warm rake from beside and above the doorway, ash flakes hanging bright in the beam",
    "deepSource": false
  },
  "probe": {
    "room": "the narrow scullery bin run under a louvred vent",
    "who": "Two full-size identical Dex boys work the absence and late-streak directions; Ben reacts with his donut and Buffer lays letter tiles.",
    "impossible": "eight valid two-day record cards arranging themselves into rows while the old tally page falls away",
    "means": "carry six counts (absences by lates) and roll them forward one day at a time, modulo 1e9+7"
  },
  "notes": "For two days the eight valid cards are PP, PL, LP, LL, PA, AP, AL, LA; AA is the only excluded two-day record. Dex holds exactly six rolling counters in a 2x3 grid: absence count A0/A1 by trailing late streak L0/L1/L2. The Go reference rolls these states one day at a time modulo 1,000,000,007; exact O(n) time and O(1) space. Array-dimension cue: The six rolling counters form a fixed two-by-three array. Exactly two full-size identical dex figures occupy its two directions; they are not minions. Fired-rule overflow: two dimension copies, Ben as reaction witness, and required Buffer make four characters.",
  "danger": {
    "complexity": "O(n)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "hairline plaster crack by cards"
    },
    {
      "surface": "architecture",
      "detail": "chipped louver slat"
    },
    {
      "surface": "asset",
      "detail": "small dent on discard-bin rim",
      "nearCue": true
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "person",
      "detail": "bandage on Dex dropping finger"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`rolled-sheet`](../../../../../assets/beacons/rolled-sheet/prompt.md) performed by [DEX](../../../../../memory-language/characters/dex/dex.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../../memory-language/characters/ben/ben.md)
- Prop: [`under-arm-temp`](../../../../../assets/props/under-arm-temp/prompt.md) — the temp variable of an in-place swap
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 3 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(n) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_476 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A narrow scullery pantry: one run of identical bins along a whitewashed wall under a louvred vent.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:rolled-sheet performed by DEX] bottom-up face/chest at 50% scale, waist-to-sole 3× waist-to-crown; compact-upper-sized clipboard with one sheet/two marks; torn blank pages at the boot; no retained table — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; torso-sized clipboard tilted to the work, free hand dropping a torn page into the bin at his boot without looking.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Laying the P, L and A tiles into the shallow tray on the bin ledge, one at a time; Unbothered serenity — half-lidded, tiny smile, deliberate hands, tile footprints behind him

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — beside the record display with his donut, watching the eight cards; Warm recognition — brows raised, eyes on the valid records, a small smile

[DIMENSIONS] 2D array: dex plus one full-size twin, exactly two identical people total. Same face, hair, costume and technique-body silhouette; no tiny minions. Dex at absence-count row; identical Dex at late-streak column. Keep the array and answer uncovered.

[MODIFIERS] under-arm-temp: the two-mark rolling clipboard and the old torn page discarded beside the bin

[DATA] For n = 2 days, exactly eight awardable record cards read PP, PL, LP, LL, PA, AP, AL, LA. The result plaque reads 8.

[ODDITY] Eight valid two-day cards fill the board while a six-light A-by-L state clipboard stays in hand and the old page falls away.

[TONE] comic chaos, theatrical: Hard warm rake from beside and above the doorway, ash flakes hanging bright in the beam. Only BEN reacts. Preserve each authored expression: BUFFER: Unbothered serenity — half-lidded, tiny smile; DEX: mouth closed; BEN: eyes on the valid records, a small smile.

[RUG] undyed neutral wool rug with 3 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline plaster crack by cards; chipped louver slat; small dent on discard-bin rim; frayed near rug corner; bandage on Dex dropping finger.
```

## Recall probe (§15)
1. **Which room?** the narrow scullery bin run under a louvred vent
2. **Who is in it, doing what?** Two full-size identical Dex boys work the absence and late-streak directions; Ben reacts with his donut and Buffer lays letter tiles.
3. **What is impossible?** eight valid two-day record cards arranging themselves into rows while the old tally page falls away
4. **What does it mean?** carry six counts (absences by lates) and roll them forward one day at a time, modulo 1e9+7

## Encoder notes
For two days the eight valid cards are PP, PL, LP, LL, PA, AP, AL, LA; AA is the only excluded two-day record. Dex holds exactly six rolling counters in a 2x3 grid: absence count A0/A1 by trailing late streak L0/L1/L2. The Go reference rolls these states one day at a time modulo 1,000,000,007; exact O(n) time and O(1) space. Array-dimension cue: The six rolling counters form a fixed two-by-three array. Exactly two full-size identical dex figures occupy its two directions; they are not minions. Fired-rule overflow: two dimension copies, Ben as reaction witness, and required Buffer make four characters.
