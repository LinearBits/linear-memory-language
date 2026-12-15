# Find Right Interval — memory room

> Medium · Binary Search / Reference problems · pattern: Binary search largest smaller · O(n log n)
> Folder: `problems/hotel-booking-board/too-hot-too-cold/imp-50-find-right-interval/` · legacy plate: `memory-scenes/problems/binary-search/imp-50-find-right-interval.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array intervals where intervals[i] = [start_i, end_i] and all starts are distinct, return an array whose i-th entry is the index j of the interval with the smallest start_j such that start_j ≥ end_i (j may equal i), or -1 if no such interval exists.
- **Idea:** Sort the starts; on start < end record mid and search right; the right interval is the next slot.
- **Recipe:** Binary search largest smaller; Sort the starts; on start < end record mid and search right; the right interval is the next slot
- **Tags:** binary-search · **Shared code:** binary-search-init, binary-search-mid

## The turn (five words)
**Record last below; answer next.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-50-find-right-interval",
  "setting": "hotel-booking-board",
  "kit": "too-hot-too-cold",
  "settingLine": "A hotel booking board of ledges and grooves in a narrowing alcove, brass day-rod and row key hooks intact.",
  "anchor": {
    "owner": null,
    "beacon": "too-hot-too-cold",
    "performer": "h",
    "action": "Frozen mid-test: palm flat on the slat at the exact middle groove still open under the heat lamp, other hand sliding the left partition shut.",
    "face": "Too cold: leaning in, brows knotted, lips pursed, palm still ON the middle slat, weight shifted off the closed left side."
  },
  "support": [],
  "cast": [
    "h",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "mid-depth beside the board, a loose slat hugged to her chest, gaze on the stretching slat",
    "face": "Quick shock: brows shot up, eyes round, mouth open, chin thrown up at the growing slat, heels back."
  },
  "null_marker": null,
  "data": "Three interval slats in original order: index 0 [3,4] maps to -1; index 1 [2,3] maps to 0; index 2 [1,2] maps to 1.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the slats already lie in start order along the ledge, the jumbled tray emptied at the door before the search"
    }
  ],
  "props": [
    {
      "id": "board-loose-slat-tray",
      "where": "a shallow tray of jumbled slats at the door-side depth station, no hand on it, the board beyond already in order"
    },
    {
      "id": "high-water-peg",
      "where": "a sliding peg on the door-jamb parked at the last slat that started before the key — res"
    }
  ],
  "turn": "Record last below; answer next.",
  "oddity": "The peg's remembered slat keeps stretching rightward under his palm, its far end chasing the brass rod deeper into the board.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One lamp pool over the middle grooves, the shut half of the board in shadow, wood dust hanging still.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Compare every interval against every other — the starts were already in order, so one halving search answers each end.",
  "probe": {
    "room": "the hotel booking board of ledges and grooves, walls sliding in",
    "who": "a tall man in a navy shirt with his palm on the middle slat, closing a partition",
    "impossible": "the remembered slat stretching itself rightward, chasing the brass rod",
    "means": "binary search the sorted starts: on a start below the key, record it and search right, else search left"
  },
  "notes": "The reference search records the last sorted start below an end, then takes the next slot as the first start at least that end. Input intervals and outputs are [-1,0,1]. H and Tya witness the original-order mapping. 2 humans, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`hotel-booking-board`](../../../../assets/settings/hotel-booking-board/prompt.md) — Hotel booking board
- Anchor beacon: [`too-hot-too-cold`](../../../../assets/beacons/too-hot-too-cold/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`board-loose-slat-tray`](../../../../assets/props/board-loose-slat-tray/prompt.md) — the unsorted input and intervals.sort(key=start) before the sweep
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_393 words after the style block, budget 415 · faces compressed to their tell · dropped from the tail: [TRAP]. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A hotel booking board of ledges and grooves in a narrowing alcove, brass day-rod and row key hooks intact.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:too-hot-too-cold performed by H] a narrowing place (sliding partitions or stacked grooves closing off visibly half); at the exact middle of what remains, the tested thing with steam or frost on it; one bare hand on it — Frozen mid-test: palm flat on the slat at the exact middle groove still open under the heat lamp, other hand sliding the left partition shut.; Too cold: leaning in.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — mid-depth beside the board, a loose slat hugged to her chest, gaze on the stretching slat; Quick shock: brows shot up.

[MODIFIERS] sorting: the slats already lie in start order along the ledge, the jumbled tray emptied at the door before the search · board-loose-slat-tray: a shallow tray of jumbled slats at the door-side depth station, no hand on it, the board beyond already in order · high-water-peg: a sliding peg on the door-jamb parked at the last slat that started before the key — res

[DATA] Three interval slats in original order: index 0 [3,4] maps to -1; index 1 [2,3] maps to 0; index 2 [1,2] maps to 1.

[ODDITY] The peg's remembered slat keeps stretching rightward under his palm, its far end chasing the brass rod deeper into the board.

[TONE] quiet suspense, medium: One lamp pool over the middle grooves, the shut half of the board in shadow, wood dust hanging still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the hotel booking board of ledges and grooves, walls sliding in
2. **Who is in it, doing what?** a tall man in a navy shirt with his palm on the middle slat, closing a partition
3. **What is impossible?** the remembered slat stretching itself rightward, chasing the brass rod
4. **What does it mean?** binary search the sorted starts: on a start below the key, record it and search right, else search left

## Encoder notes
The reference search records the last sorted start below an end, then takes the next slot as the first start at least that end. Input intervals and outputs are [-1,0,1]. H and Tya witness the original-order mapping. 2 humans, 1 DATA group.
