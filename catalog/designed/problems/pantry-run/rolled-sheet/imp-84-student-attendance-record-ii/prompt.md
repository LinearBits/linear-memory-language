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

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-84-student-attendance-record-ii",
  "grammar": "v2.2",
  "setting": "pantry-run",
  "kit": "rolled-sheet",
  "settingLine": "A narrow scullery pantry: one run of identical bins along a whitewashed wall under a louvred vent.",
  "anchor": {
    "owner": null,
    "beacon": "rolled-sheet",
    "performer": "dex",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; Big head over a half-height body, torso-sized clipboard tilted to the work, free hand dropping a torn page into the bin at his boot without looking.",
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
  "oddity": "Eight valid record cards arrange themselves into two neat rows while the old tally page drops away and the answer plaque lights 8.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Hard warm rake from beside and above the doorway, ash flakes hanging bright in the beam",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Generate every P/L/A record of length n and check each one — 3^n strings where six running counters suffice.",
  "probe": {
    "room": "the narrow scullery bin run under a louvred vent",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed wizard boy with a torso-sized clipboard, a big kid recoiling; a tortoise at the tile tray",
    "impossible": "eight valid two-day record cards arranging themselves into rows while the old tally page falls away",
    "means": "carry six counts (absences by lates) and roll them forward one day at a time, modulo 1e9+7"
  },
  "notes": "One anchor-grade rule fires: the state array is replaced wholesale each step (dp = nd) with no table kept, which is rolled-state DP — rolled-sheet, not big-head, and no table of answers appears anywhere in frame. Buffer is kept as support because the records themselves are strings of P, L and A and the DATA is letter tiles; noted as a judgement call since the arithmetic touches no string. rolled-sheet is a state beacon, so the reaction goes to Ben as cast witness. Dex cast for a small frame under the big head and for variety; theatrical binding holds — his tearing hand and the burning pages are one unit. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`rolled-sheet`](../../../../assets/beacons/rolled-sheet/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`under-arm-temp`](../../../../assets/props/under-arm-temp/prompt.md) — the temp variable of an in-place swap
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_417 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A narrow scullery pantry: one run of identical bins along a whitewashed wall under a louvred vent.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:rolled-sheet performed by DEX] bottom-up face/chest at 50% scale, waist-to-sole 3× waist-to-crown; compact-upper-sized clipboard with one sheet/two marks; torn blank pages at the boot; no retained table — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; Big head over a half-height body, torso-sized clipboard tilted to the work, free hand dropping a torn page into the bin at his boot without looking.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Laying the P, L and A tiles into the shallow tray on the bin ledge, one at a time; Unbothered serenity — half-lidded, tiny smile, deliberate hands, tile footprints behind him

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — beside the record display with his donut, watching the eight cards; Warm recognition — brows raised, eyes on the valid records, a small smile

[MODIFIERS] under-arm-temp: the two-mark rolling clipboard and the old torn page discarded beside the bin

[DATA] For n = 2 days, exactly eight awardable record cards read PP, PL, LP, LL, PA, AP, AL, LA. The result plaque reads 8.

[ODDITY] Eight valid record cards arrange themselves into two neat rows while the old tally page drops away and the answer plaque lights 8.

[TONE] comic chaos, theatrical: Hard warm rake from beside and above the doorway, ash flakes hanging bright in the beam. Only BEN reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Generate every P/L/A record of length n and check each one — 3^n strings where six running counters suffice.)
```

## Recall probe (§15)
1. **Which room?** the narrow scullery bin run under a louvred vent
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed wizard boy with a torso-sized clipboard, a big kid recoiling; a tortoise at the tile tray
3. **What is impossible?** eight valid two-day record cards arranging themselves into rows while the old tally page falls away
4. **What does it mean?** carry six counts (absences by lates) and roll them forward one day at a time, modulo 1e9+7

## Encoder notes
One anchor-grade rule fires: the state array is replaced wholesale each step (dp = nd) with no table kept, which is rolled-state DP — rolled-sheet, not big-head, and no table of answers appears anywhere in frame. Buffer is kept as support because the records themselves are strings of P, L and A and the DATA is letter tiles; noted as a judgement call since the arithmetic touches no string. rolled-sheet is a state beacon, so the reaction goes to Ben as cast witness. Dex cast for a small frame under the big head and for variety; theatrical binding holds — his tearing hand and the burning pages are one unit. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
