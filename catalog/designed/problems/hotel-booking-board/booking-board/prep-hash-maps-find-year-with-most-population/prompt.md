# Find year with most population — memory room

> Medium · Hash Maps / Hash maps · pattern: Sweep line / delta map · O(n log n)
> Folder: `problems/hotel-booking-board/booking-board/prep-hash-maps-find-year-with-most-population/` · legacy plate: `memory-scenes/problems/hash-maps/find-year-with-most-population.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a non-empty list of people as [birth, death] year pairs, where each person counts as alive in every year from birth through death inclusive, return the earliest year in which the largest number of people were alive.
- **Idea:** +1 at birth, -1 at death+1; sweep years tracking running population.
- **Recipe:** delta[birth]++, delta[death+1]--; prefix-sum, track peak year
- **Tags:** hash-map · **Shared code:** guard-empty, sort-call, hashmap-count

## The turn (five words)
**Births add, deaths subtract, peak**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-hash-maps-find-year-with-most-population",
  "setting": "hotel-booking-board",
  "kit": "booking-board",
  "settingLine": "Seaside hotel lobby board: three ledges, shallow year grooves, a brass rod, one key hook per row end, no writing.",
  "anchor": {
    "owner": null,
    "beacon": "booking-board",
    "performer": "tya",
    "action": "Tya sweeps birth and death-plus-one events, records first peak 1 at 1993, and retains 1993 when the second lifespan also reaches 1.",
    "face": "Shock: O-mouth, round eyes, whole body twisted toward the rod growing in her hand."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Two lifespans [1993,1999] and [2000,2010] do not overlap. The delta sweep peaks at population 1 in both spans; the earliest year reaching that peak is 1993.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the slats laid along the ledges in start order — sorted(delta.keys()); the loose tray feeding them"
    }
  ],
  "props": [
    {
      "id": "board-loose-slat-tray",
      "where": "a shallow tray of jumbled slats at the door-side depth station, no hand on it, the board beyond holding its slats in order"
    }
  ],
  "turn": "Births add, deaths subtract, peak",
  "oddity": "Two separate timeline slats brighten one at a time; the earliest peak notch stays fixed at 1993 after the later tie.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash from a sea-facing window, sleeves-rolled calm, flat shadows, still salt air.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "For every year count who is alive — one scan of the people per year.",
  "probe": {
    "room": "the seaside hotel lobby with the three-ledge board",
    "who": "a small girl in a pink hoodie sliding the brass rod, a key held out",
    "impossible": "the rod growing at each slat start and shrinking at each end, a notch at its tallest",
    "means": "+1 at birth, -1 at death+1; sweep sorted years with a running sum; the peak year"
  },
  "notes": "Delta map + sorted sweep tracking the running count = sweep line over lifespans → booking-board fires and anchors at the sweep instant (active count = keys out). Sorting modifier via the loose slat tray; the delta map's cabinet never appears in an intervals room (rides in notes); best-so-far peg banned here — the peak is the notch in the oddity. Tya cast for variety after H/Bruno. Direct contact (rod growing in hand; booking-board is not a state beacon): Tya takes the reaction, solo cast. Steady craft, medium (room 7 is suspense). Element count 5. Worked-example audit: Exactly two nonoverlapping Learn lifespans [1993,1999] and [2000,2010]. Delta at birth and death+1 makes population 1 the peak and 1993 the earliest peak year."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`hotel-booking-board`](../../../../assets/settings/hotel-booking-board/prompt.md) — Hotel booking board
- Anchor beacon: [`booking-board`](../../../../assets/beacons/booking-board/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`board-loose-slat-tray`](../../../../assets/props/board-loose-slat-tray/prompt.md) — the unsorted input and intervals.sort(key=start) before the sweep
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_324 words after the style block, budget 340 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Seaside hotel lobby board: three ledges, shallow year grooves, a brass rod, one key hook per row end, no writing.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:booking-board performed by TYA] a plain wooden wall board of ledges and shallow vertical grooves, smooth coloured slats along the ledges, a vertical brass rod in the grooves, one brass key with a round blank tag on a hook at each row's end; no writing anywhere — Tya sweeps birth and death-plus-one events, records first peak 1 at 1993, and retains 1993 when the second lifespan also reaches 1.; Shock: O-mouth.

[MODIFIERS] sorting: the slats laid along the ledges in start order — sorted(delta.keys()); the loose tray feeding them · board-loose-slat-tray: a shallow tray of jumbled slats at the door-side depth station, no hand on it, the board beyond holding its slats in order

[DATA] Two lifespans [1993,1999] and [2000,2010] do not overlap. The delta sweep peaks at population 1 in both spans; the earliest year reaching that peak is 1993.

[ODDITY] Two separate timeline slats brighten one at a time; the earliest peak notch stays fixed at 1993 after the later tie.

[TONE] steady craft, medium: Warm even wash from a sea-facing window, sleeves-rolled calm, flat shadows, still salt air.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (For every year count who is alive — one scan of the people per year.)
```

## Recall probe (§15)
1. **Which room?** the seaside hotel lobby with the three-ledge board
2. **Who is in it, doing what?** a small girl in a pink hoodie sliding the brass rod, a key held out
3. **What is impossible?** the rod growing at each slat start and shrinking at each end, a notch at its tallest
4. **What does it mean?** +1 at birth, -1 at death+1; sweep sorted years with a running sum; the peak year

## Encoder notes
Delta map + sorted sweep tracking the running count = sweep line over lifespans → booking-board fires and anchors at the sweep instant (active count = keys out). Sorting modifier via the loose slat tray; the delta map's cabinet never appears in an intervals room (rides in notes); best-so-far peg banned here — the peak is the notch in the oddity. Tya cast for variety after H/Bruno. Direct contact (rod growing in hand; booking-board is not a state beacon): Tya takes the reaction, solo cast. Steady craft, medium (room 7 is suspense). Element count 5. Worked-example audit: Exactly two nonoverlapping Learn lifespans [1993,1999] and [2000,2010]. Delta at birth and death+1 makes population 1 the peak and 1993 the earliest peak year.
