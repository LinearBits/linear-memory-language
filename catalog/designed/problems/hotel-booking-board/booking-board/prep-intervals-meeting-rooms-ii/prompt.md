# Meeting Rooms II — memory room

> Medium · Intervals / Intervals · pattern: Sort Starts/Ends + Sweep · O(n log n)
> Folder: `problems/hotel-booking-board/booking-board/prep-intervals-meeting-rooms-ii/` · legacy plate: `memory-scenes/problems/intervals/meeting-rooms-ii.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array intervals of meetings [start, end] (start < end) in any order, where a meeting occupies its room during [start, end) so a room freed at time t can host a meeting starting at t, return the minimum number of rooms needed to hold all the meetings.
- **Idea:** Separate starts and ends, sort each independently.
- **Recipe:** Separate starts and ends, sort each independently; Sweep through starts: if `starts[i] < ends[endIdx]`, a new room is needed; else reuse a room (`endIdx++`)
- **Tags:** intervals, sorting · **Shared code:** guard-empty, dequeue, enqueue, sort-call, swap

## The turn (five words)
**Count what the sweep crosses.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-intervals-meeting-rooms-ii",
  "setting": "hotel-booking-board",
  "kit": "booking-board",
  "settingLine": "Narrow night-desk alcove: ledge board of grooves, brass key hooks at the row ends, no window.",
  "anchor": {
    "owner": null,
    "beacon": "booking-board",
    "performer": "bruno",
    "action": "Bruno points to the two room rows while Tya checks that [5,10] and [15,20] can reuse Room B.",
    "face": "Counting focus: eyes on the two room rows and their three meeting bars."
  },
  "support": [],
  "cast": [
    "bruno",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "beside the desk checking that the short meetings reuse Room B",
    "face": "Relief that two rooms suffice even though three meetings are drawn."
  },
  "null_marker": null,
  "data": "Three meetings [0,30], [5,10], [15,20] occupy two room rows: [0,30] in A and the two shorter non-overlapping meetings in B.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "meeting starts and ends align on the shared time axis above the two room rows"
    }
  ],
  "props": [],
  "turn": "Count what the sweep crosses.",
  "oddity": "Room B’s key returns after [5,10] and is reused for [15,20] while Room A remains occupied through 30.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of desk-lamp light on the board as the room's primary source, the alcove's ends in long shadow",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Simulate every minute of the day, or compare every pair of meetings.",
  "probe": {
    "room": "the narrow night-desk alcove with its ledge board",
    "who": "Bruno points to the two room rows while Tya checks that [5,10] and [15,20] can reuse Room B.",
    "impossible": "Room B’s key returns after [5,10] and is reused for [15,20] while Room A remains occupied through 30.",
    "means": "a meeting overlaps [0,30] during 5..10 and 15..20, so two rooms are necessary and sufficient"
  },
  "notes": "Worked-example audit: Exact published three-meeting case needs 2 rooms, not the old scene’s three simultaneously active bookings and four keys."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`hotel-booking-board`](../../../../assets/settings/hotel-booking-board/prompt.md) — Hotel booking board
- Anchor beacon: [`booking-board`](../../../../assets/beacons/booking-board/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_362 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Narrow night-desk alcove: ledge board of grooves, brass key hooks at the row ends, no window.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:booking-board performed by BRUNO] a plain wooden wall board of ledges and shallow vertical grooves, smooth coloured slats along the ledges, a vertical brass rod in the grooves, one brass key with a round blank tag on a hook at each row's end; no writing anywhere — Bruno points to the two room rows while Tya checks that [5,10] and [15,20] can reuse Room B.; Counting focus: eyes on the two room rows and their three meeting bars.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — beside the desk checking that the short meetings reuse Room B; Relief that two rooms suffice even though three meetings are drawn.

[MODIFIERS] sorting: meeting starts and ends align on the shared time axis above the two room rows

[DATA] Three meetings [0,30], [5,10], [15,20] occupy two room rows: [0,30] in A and the two shorter non-overlapping meetings in B.

[ODDITY] Room B’s key returns after [5,10] and is reused for [15,20] while Room A remains occupied through 30.

[TONE] quiet suspense, medium: One pool of desk-lamp light on the board as the room's primary source, the alcove's ends in long shadow. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Simulate every minute of the day, or compare every pair of meetings.)
```

## Recall probe (§15)
1. **Which room?** the narrow night-desk alcove with its ledge board
2. **Who is in it, doing what?** Bruno points to the two room rows while Tya checks that [5,10] and [15,20] can reuse Room B.
3. **What is impossible?** Room B’s key returns after [5,10] and is reused for [15,20] while Room A remains occupied through 30.
4. **What does it mean?** a meeting overlaps [0,30] during 5..10 and 15..20, so two rooms are necessary and sufficient

## Encoder notes
Worked-example audit: Exact published three-meeting case needs 2 rooms, not the old scene’s three simultaneously active bookings and four keys.
