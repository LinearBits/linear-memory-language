# Count intervals range — memory room

> Medium · Intervals / Intervals · pattern: Sort + merge coverage · O(n log n)
> Folder: `problems/hotel-booking-board/booking-board/prep-intervals-count-intervals-range/` · legacy plate: `memory-scenes/problems/intervals/count-intervals-range.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of inclusive integer intervals [start, end] in any order, return the number of distinct integers covered by at least one interval.
- **Idea:** Merge touching intervals; sum each merged group's span.
- **Recipe:** sort by start; extend while start<=end+1; add end-start+1
- **Tags:** intervals, sorting · **Shared code:** guard-empty, sort-call, window-slide

## The turn (five words)
**Count each merged span.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-intervals-count-intervals-range",
  "setting": "hotel-booking-board",
  "kit": "booking-board",
  "settingLine": "Seaside guesthouse back office: salt-bleached ledge board, rope-hung lamp, a graduated glass measure on the sill.",
  "anchor": {
    "owner": null,
    "beacon": "booking-board",
    "performer": "tya",
    "action": "Tya points to the two merged spans on the booking board while H checks inclusive counts 6 and 4.",
    "face": "Counting focus: eyes on the two merged spans and the gap at integer seven."
  },
  "support": [],
  "cast": [
    "tya",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "beside the board checking the two inclusive span counts",
    "face": "Measured delight at six plus four covered integers, with seven excluded."
  },
  "null_marker": null,
  "data": "Four input slats [1,3], [2,6], [8,10], [9,11] form merged spans [1,6] and [8,11], leaving integer 7 uncovered.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the four input intervals are displayed in increasing start order above the two merged spans"
    },
    {
      "name": "prefix accumulation",
      "where": "the board totals the inclusive counts six and four into ten"
    }
  ],
  "props": [],
  "turn": "Count each merged span.",
  "oddity": "Two pairs of slats fuse into [1,6] and [8,11]; the single unoccupied groove at 7 stays visibly empty as the total rises to 10.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash off a salt-hazed window, no pools, still air over the ledge",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Walk every covered integer one at a time and tally them.",
  "probe": {
    "room": "the seaside guesthouse back office with the bleached ledge board",
    "who": "Tya points to the two merged spans on the booking board while H checks inclusive counts 6 and 4.",
    "impossible": "Two pairs of slats fuse into [1,6] and [8,11]; the single unoccupied groove at 7 stays visibly empty as the total rises to 10.",
    "means": "merge overlapping inclusive intervals, then sum 6 integers from 1..6 and 4 from 8..11 to get 10"
  },
  "notes": "Worked-example audit: Exact published case has 10 distinct covered integers: 1..6 and 8..11. The old room claimed three intervals formed one chain across one-groove gaps, contradicting the case."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`hotel-booking-board`](../../../../assets/settings/hotel-booking-board/prompt.md) — Hotel booking board
- Anchor beacon: [`booking-board`](../../../../assets/beacons/booking-board/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_370 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Seaside guesthouse back office: salt-bleached ledge board, rope-hung lamp, a graduated glass measure on the sill.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:booking-board performed by TYA] a plain wooden wall board of ledges and shallow vertical grooves, smooth coloured slats along the ledges, a vertical brass rod in the grooves, one brass key with a round blank tag on a hook at each row's end; no writing anywhere — Tya points to the two merged spans on the booking board while H checks inclusive counts 6 and 4.; Counting focus: eyes on the two merged spans and the gap at integer seven.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — beside the board checking the two inclusive span counts; Measured delight at six plus four covered integers, with seven excluded.

[MODIFIERS] sorting: the four input intervals are displayed in increasing start order above the two merged spans · prefix accumulation: the board totals the inclusive counts six and four into ten

[DATA] Four input slats [1,3], [2,6], [8,10], [9,11] form merged spans [1,6] and [8,11], leaving integer 7 uncovered.

[ODDITY] Two pairs of slats fuse into [1,6] and [8,11]; the single unoccupied groove at 7 stays visibly empty as the total rises to 10.

[TONE] steady craft, subtle: Warm even wash off a salt-hazed window, no pools, still air over the ledge. Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Walk every covered integer one at a time and tally them.)
```

## Recall probe (§15)
1. **Which room?** the seaside guesthouse back office with the bleached ledge board
2. **Who is in it, doing what?** Tya points to the two merged spans on the booking board while H checks inclusive counts 6 and 4.
3. **What is impossible?** Two pairs of slats fuse into [1,6] and [8,11]; the single unoccupied groove at 7 stays visibly empty as the total rises to 10.
4. **What does it mean?** merge overlapping inclusive intervals, then sum 6 integers from 1..6 and 4 from 8..11 to get 10

## Encoder notes
Worked-example audit: Exact published case has 10 distinct covered integers: 1..6 and 8..11. The old room claimed three intervals formed one chain across one-groove gaps, contradicting the case.
