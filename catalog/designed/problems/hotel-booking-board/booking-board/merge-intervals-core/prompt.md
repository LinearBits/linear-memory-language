# Merge intervals — memory room

> Medium · Intervals / Foundation · pattern: Sort-by-Start Interval Sweep + Merge · O(n log n)
> Folder: `problems/hotel-booking-board/booking-board/merge-intervals-core/` · legacy plate: `memory-scenes/problems/intervals/merge-intervals.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of closed intervals [start, end] in any order, merge every group of overlapping intervals (intervals that merely touch, like [1,4] and [4,5], overlap) and return the resulting disjoint intervals sorted by start.
- **Idea:** Sort by start time, then greedily merge: if `curr[0] <= last[1]`, extend `last[1] = max(last[1], curr[1])`.
- **Recipe:** Sort by start time, then greedily merge: if `curr[0] <= last[1]`, extend `last[1] = max(last[1], curr[1])`; Otherwise, start a new interval
- **Equation:** last[1] = max(last[1], curr[1])
- **Tags:** intervals, sorting, greedy · **Shared code:** —

## The turn (five words)
**Overlapping bookings fuse into one.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "merge-intervals-core",
  "setting": "hotel-booking-board",
  "kit": "booking-board",
  "settingLine": "Grand hotel front desk: brass-railed lobby board of ledges and grooves above a marble check-in counter.",
  "anchor": {
    "owner": null,
    "beacon": "booking-board",
    "performer": "link",
    "action": "Link points from the overlapping [1,3] and [2,6] slats to their fused [1,6] slat; Ben watches the two unchanged slats.",
    "face": "Counting focus: eyes on the two overlapping input slats and their single fused output."
  },
  "support": [],
  "cast": [
    "link",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "at the counter end watching the board with a donut in one hand",
    "face": "Wide-eyed surprise at two bookings becoming one while the other two remain separate."
  },
  "null_marker": null,
  "data": "Input slats [1,3], [2,6], [8,10], [15,18] on the booking board; the first pair overlaps and the other two are separate.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "booking cards already stacked by start day on the desk nearer the camera, the stack physically feeding the board"
    }
  ],
  "props": [],
  "turn": "Overlapping bookings fuse into one.",
  "oddity": "The first two coloured slats physically fuse into one [1,6] slat while [8,10] and [15,18] remain untouched.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden-hour key raking past the viewer down the desk to the board, dust motes, no lamp",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Compare every pair of intervals for overlap instead of sorting once and sweeping.",
  "probe": {
    "room": "the grand hotel lobby with the ledge board",
    "who": "Link points from the overlapping [1,3] and [2,6] slats to their fused [1,6] slat; Ben watches the two unchanged slats.",
    "impossible": "The first two coloured slats physically fuse into one [1,6] slat while [8,10] and [15,18] remain untouched.",
    "means": "sort by start, then extend the running end for overlap; emit [[1,6],[8,10],[15,18]]"
  },
  "notes": "Worked-example audit: Exact published case: [1,3] overlaps [2,6] and merges to [1,6]; [8,10] and [15,18] remain separate. The old generic slats did not identify the input or output intervals."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`hotel-booking-board`](../../../../assets/settings/hotel-booking-board/prompt.md) — Hotel booking board
- Anchor beacon: [`booking-board`](../../../../assets/beacons/booking-board/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_360 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Grand hotel front desk: brass-railed lobby board of ledges and grooves above a marble check-in counter.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:booking-board performed by LINK] a plain wooden wall board of ledges and shallow vertical grooves, smooth coloured slats along the ledges, a vertical brass rod in the grooves, one brass key with a round blank tag on a hook at each row's end; no writing anywhere — Link points from the overlapping [1,3] and [2,6] slats to their fused [1,6] slat; Ben watches the two unchanged slats.; Counting focus: eyes on the two overlapping input slats and their single fused output.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — at the counter end watching the board with a donut in one hand; Wide-eyed surprise at two bookings becoming one while the other two remain separate.

[MODIFIERS] sorting: booking cards already stacked by start day on the desk nearer the camera, the stack physically feeding the board

[DATA] Input slats [1,3], [2,6], [8,10], [15,18] on the booking board; the first pair overlaps and the other two are separate.

[ODDITY] The first two coloured slats physically fuse into one [1,6] slat while [8,10] and [15,18] remain untouched.

[TONE] warm triumph, medium: Golden-hour key raking past the viewer down the desk to the board, dust motes, no lamp. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every pair of intervals for overlap instead of sorting once and sweeping.)
```

## Recall probe (§15)
1. **Which room?** the grand hotel lobby with the ledge board
2. **Who is in it, doing what?** Link points from the overlapping [1,3] and [2,6] slats to their fused [1,6] slat; Ben watches the two unchanged slats.
3. **What is impossible?** The first two coloured slats physically fuse into one [1,6] slat while [8,10] and [15,18] remain untouched.
4. **What does it mean?** sort by start, then extend the running end for overlap; emit [[1,6],[8,10],[15,18]]

## Encoder notes
Worked-example audit: Exact published case: [1,3] overlaps [2,6] and merges to [1,6]; [8,10] and [15,18] remain separate. The old generic slats did not identify the input or output intervals.
