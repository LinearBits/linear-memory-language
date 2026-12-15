# Draw skyline — memory room

> Hard · Intervals / Intervals · pattern: Sweep line with height events · O(n^2)
> Folder: `problems/hotel-booking-board/booking-board/prep-intervals-draw-skyline/` · legacy plate: `memory-scenes/problems/intervals/draw-skyline.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given buildings as [left, right, height] triples (left < right, height > 0), return the skyline's key points [x, height] in increasing x: each point is where the outline's height changes, consecutive points have different heights, and the last one drops to 0.
- **Idea:** Sweep x events; keep a multiset of active heights; emit when the max changes.
- **Recipe:** start=-h, end=+h; sort by (x,height); track height counts; record max changes
- **Equation:** start = -h
- **Tags:** intervals · **Shared code:** dequeue, enqueue, sort-call, swap, hashmap-count

## The turn (five words)
**Emit when the maximum changes.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-intervals-draw-skyline",
  "setting": "hotel-booking-board",
  "kit": "booking-board",
  "settingLine": "Rooftop caretaker's office: ledge board beneath a tall city window, brass divider rod, chip crate on the floor.",
  "anchor": {
    "owner": null,
    "beacon": "booking-board",
    "performer": "h",
    "action": "H holds a key beside the event sweep while Leo studies the changing maximum at x=2,3,7,12.",
    "face": "Counting focus: eyes on the orange maximum-height outline and its four marked changes."
  },
  "support": [],
  "cast": [
    "h",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "seated beside the board tracing the four key points",
    "face": "Recognizing why the outline stays at height twelve after x equals seven."
  },
  "null_marker": null,
  "data": "Three translucent buildings [2,9,10], [3,7,15], [5,12,12] overlap under one orange maximum-height outline.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the building start and end positions are ordered along the horizontal board"
    },
    {
      "name": "frequency counting",
      "where": "the visible skyline tracks the maximum active height after each event"
    }
  ],
  "props": [],
  "turn": "Emit when the maximum changes.",
  "oddity": "The skyline outline rises to 10 at 2 and 15 at 3, drops to 12 at 7 when the tall building ends, then falls to 0 at 12.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim office where the risen rooftops are themselves the single glowing primary source, the air motionless",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": "Sample the height at every x position across the whole width instead of only at the events.",
  "probe": {
    "room": "the rooftop caretaker's office with the ledge board under a city window",
    "who": "H holds a key beside the event sweep while Leo studies the changing maximum at x=2,3,7,12.",
    "impossible": "The skyline outline rises to 10 at 2 and 15 at 3, drops to 12 at 7 when the tall building ends, then falls to 0 at 12.",
    "means": "sweep building start and end events; output a key point only when the active maximum changes: (2,10),(3,15),(7,12),(12,0)"
  },
  "notes": "Worked-example audit: Exact published buildings produce four key points. There is no point at x=9 because the height-12 building remains active after the height-10 building ends."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`hotel-booking-board`](../../../../assets/settings/hotel-booking-board/prompt.md) — Hotel booking board
- Anchor beacon: [`booking-board`](../../../../assets/beacons/booking-board/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_377 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Rooftop caretaker's office: ledge board beneath a tall city window, brass divider rod, chip crate on the floor.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:booking-board performed by H] a plain wooden wall board of ledges and shallow vertical grooves, smooth coloured slats along the ledges, a vertical brass rod in the grooves, one brass key with a round blank tag on a hook at each row's end; no writing anywhere — H holds a key beside the event sweep while Leo studies the changing maximum at x=2,3,7,12.; Counting focus: eyes on the orange maximum-height outline and its four marked changes.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — seated beside the board tracing the four key points; Recognizing why the outline stays at height twelve after x equals seven.

[MODIFIERS] sorting: the building start and end positions are ordered along the horizontal board · frequency counting: the visible skyline tracks the maximum active height after each event

[DATA] Three translucent buildings [2,9,10], [3,7,15], [5,12,12] overlap under one orange maximum-height outline.

[ODDITY] The skyline outline rises to 10 at 2 and 15 at 3, drops to 12 at 7 when the tall building ends, then falls to 0 at 12.

[TONE] hushed wonder, theatrical: Cool dim office where the risen rooftops are themselves the single glowing primary source, the air motionless. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sample the height at every x position across the whole width instead of only at the events.)
```

## Recall probe (§15)
1. **Which room?** the rooftop caretaker's office with the ledge board under a city window
2. **Who is in it, doing what?** H holds a key beside the event sweep while Leo studies the changing maximum at x=2,3,7,12.
3. **What is impossible?** The skyline outline rises to 10 at 2 and 15 at 3, drops to 12 at 7 when the tall building ends, then falls to 0 at 12.
4. **What does it mean?** sweep building start and end events; output a key point only when the active maximum changes: (2,10),(3,15),(7,12),(12,0)

## Encoder notes
Worked-example audit: Exact published buildings produce four key points. There is no point at x=9 because the height-12 building remains active after the height-10 building ends.
