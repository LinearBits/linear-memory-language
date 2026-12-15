# Schedule meetings — memory room

> Medium · Intervals / Intervals · pattern: Sort by start + adjacency check · O(n log n)
> Folder: `problems/hotel-booking-board/booking-board/prep-intervals-schedule-meetings/` · legacy plate: `memory-scenes/problems/intervals/schedule-meetings.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array intervals of meetings {start, end} (start < end) in any order, return true if one person can attend all of them, meaning no two meetings overlap (a meeting may start exactly when another ends), and false otherwise.
- **Idea:** Sort by start; any meeting starting before the previous end conflicts.
- **Recipe:** sort by start; sorted[i].Start < sorted[i-1].End -> false
- **Tags:** intervals, sorting · **Shared code:** sort-call

## The turn (five words)
**One overlap and everything fails.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-intervals-schedule-meetings",
  "setting": "hotel-booking-board",
  "kit": "booking-board",
  "settingLine": "Village hall caretaker's cupboard office: one short ledge board of grooves, mop and pail, a bare bulb.",
  "anchor": {
    "owner": null,
    "beacon": "booking-board",
    "performer": "dex",
    "action": "Dex points at [5,10] starting before [0,30] ends while Link reacts to the second conflict [15,20].",
    "face": "Counting focus: eyes on the [5,10] bar inside [0,30] and the red conflict arrow."
  },
  "support": [],
  "cast": [
    "dex",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "beside the board reacting to the second conflict at [15,20]",
    "face": "Alarm at two shorter meetings overlapping the long one."
  },
  "null_marker": null,
  "data": "Three meeting slats [0,30], [5,10], [15,20]; each shorter one lies inside [0,30], creating conflicts.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "slats already laid in start order along the ledge, the door-side tray emptied behind"
    }
  ],
  "props": [],
  "turn": "One overlap and everything fails.",
  "oddity": "Two red overlap arrows strike the [0,30] slat where the shorter meetings conflict with it.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Bare-bulb light keeps the three meeting bars and two red conflict arrows legible.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Compare every pair of meetings for a conflict instead of sorting and checking neighbours.",
  "probe": {
    "room": "the village hall caretaker's cupboard office with its short ledge board",
    "who": "Dex points at [5,10] starting before [0,30] ends while Link reacts to the second conflict [15,20].",
    "impossible": "Two red overlap arrows strike the [0,30] slat where the shorter meetings conflict with it.",
    "means": "sort by start and compare each start with the prior end; 5 < 30, so the schedule is impossible and returns false"
  },
  "notes": "Worked-example audit: Exact published three-meeting case returns false. The old room described merely touching slats and a one-groove conflict without these intervals."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`hotel-booking-board`](../../../../assets/settings/hotel-booking-board/prompt.md) — Hotel booking board
- Anchor beacon: [`booking-board`](../../../../assets/beacons/booking-board/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_325 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Village hall caretaker's cupboard office: one short ledge board of grooves, mop and pail, a bare bulb.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:booking-board performed by DEX] a plain wooden wall board of ledges and shallow vertical grooves, smooth coloured slats along the ledges, a vertical brass rod in the grooves, one brass key with a round blank tag on a hook at each row's end; no writing anywhere — Dex points at [5,10] starting before [0,30] ends while Link reacts to the second conflict [15,20].; Counting focus: eyes on the [5,10] bar inside [0,30] and the red conflict arrow.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — beside the board reacting to the second conflict at [15,20]; Alarm at two shorter meetings overlapping the long one.

[MODIFIERS] sorting: slats already laid in start order along the ledge, the door-side tray emptied behind

[DATA] Three meeting slats [0,30], [5,10], [15,20]; each shorter one lies inside [0,30], creating conflicts.

[ODDITY] Two red overlap arrows strike the [0,30] slat where the shorter meetings conflict with it.

[TONE] quiet suspense, medium: Bare-bulb light keeps the three meeting bars and two red conflict arrows legible. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every pair of meetings for a conflict instead of sorting and checking neighbours.)
```

## Recall probe (§15)
1. **Which room?** the village hall caretaker's cupboard office with its short ledge board
2. **Who is in it, doing what?** Dex points at [5,10] starting before [0,30] ends while Link reacts to the second conflict [15,20].
3. **What is impossible?** Two red overlap arrows strike the [0,30] slat where the shorter meetings conflict with it.
4. **What does it mean?** sort by start and compare each start with the prior end; 5 < 30, so the schedule is impossible and returns false

## Encoder notes
Worked-example audit: Exact published three-meeting case returns false. The old room described merely touching slats and a one-groove conflict without these intervals.
