# Quick sort — memory room

> **Published scene-texture painting:** [`room-audit-scene-texture-v1.png`](room-audit-scene-texture-v1.png) is the selected art for this room. Earlier candidate and prior-selection notes below describe the review state before publication.

## Current local review cue (grammar v2.14)

Use [`room-audit-scene-texture-v1.png`](room-audit-scene-texture-v1.png), a review-only candidate based on the first-partition plate. Rear input jars are `[5,2,8,1,9,3,7]`; front ACTION blocks are `[5,2,1,3,7,8,9]`, with only the gold `7` fixed. A jagged splintered crack directly below the gold pivot and a chipped lower trap-door plank are the two clear textures. The spiral picture hangs on the left interior wall of the 3D pantry, and both Medium rug stripes remain uninterrupted. The selected published image is unchanged.

The older v2.2 design notes below are historical; the canonical current spec is [`../prompt.md`](../prompt.md).

> Medium · Arrays / Sorting · pattern: Lomuto partition quicksort · O(n log n) average · O(n²) worst
> Folder: `problems/pantry-run/minions/quick-sort/` · legacy plate: `memory-scenes/problems/sorting/quick-sort.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Sort the array in ascending order with partition-based quicksort.
- **Idea:** Pick a pivot, partition smaller values left and larger right with Lomuto, seat the pivot, then sort each side — driven by an explicit range stack.
- **Recipe:** choose the tail pivot; partition smaller values left; seat the pivot; process both remaining ranges
- **Tags:** array, sorting · **Shared code:** enqueue, swap

## The turn (five words)
**pivot fixed; process both sides**

## Room spec (grammar v2.2)
```json
{
  "id": "quick-sort",
  "setting": "pantry-run",
  "kit": "minions",
  "settingLine": "A brick-walled cellar pantry with one large two-row wooden number board showing the published input and its first tail-pivot partition.",
  "anchor": {
    "owner": null,
    "beacon": "minions",
    "performer": "prof-quest",
    "action": "Full-size Quest stands to the left with open palms; two half-size Quests stand separately on the floor beside him, assigned to the ranges on either side of the fixed pivot 7",
    "face": "Attentive surprise, mouth slightly open and eyes on the two subranges"
  },
  "support": [
    {
      "owner": null,
      "beacon": "long-arms",
      "performer": "bruno",
      "doing": "centered behind the board with both straight arms and sleeves stretched horizontally across the seven input tiles, one visible hand on each outer end",
      "face": "Brows raised, eyes on the input span, weight square"
    }
  ],
  "cast": [
    "prof-quest",
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Upper input tiles: 5, 2, 8, 1, 9, 3, 7. Lower after-partition tiles: 5, 2, 1, 3, 7, 8, 9. Gold 7 and thin dividers mark the pivot fixed after the first Lomuto partition; the lower row is an intermediate state, not the final sorted output 1, 2, 3, 5, 7, 8, 9. Canonical Dex and Tya stand once each, grounded at the right, taller to shorter without numerals.",
  "modifiers": [
    {
      "name": "partitioning",
      "where": "the gold 7 in the lower row has thin vertical dividers on each side; the four left values are smaller than 7 and the two right values are larger"
    }
  ],
  "props": [],
  "turn": "pivot fixed; process both sides",
  "oddity": "Two half-size Quests have stepped out of the full-size Quest to work the separate subranges as the gold pivot 7 locks into place.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "warm hanging-lamp pools across the board, with every digit and the fixed gold pivot legible",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n²) worst; O(n log n) average"
  },
  "trap": "partitioning into two new lists and concatenating: not in place, the whole point of the write index lost",
  "probe": {
    "room": "the brick cellar pantry with a two-row seven-tile partition board",
    "who": "Quest holds open palms beside two floor minions; Bruno spans the input row with both long arms; Dex and Tya stand grounded at the right",
    "impossible": "Quest has two half-size working copies and the 7 locks itself into a gold fixed slot",
    "means": "partition the published input around tail pivot 7 into 5,2,1,3,7,8,9; process each side before the final sorted output"
  },
  "notes": "The board uses the exact published seven-value input. The lower row shows only the first Lomuto partition, with the pivot fixed but left values still unsorted; Quest's two minions cue the remaining subranges. Bruno alone has long arms across the same input row. Dex and Tya form a separate grounded canonical height cue with no numbers on their bodies. No jar row or platform duplicates the data."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`minions`](../../../../../assets/beacons/minions/prompt.md) performed by [PROF. QUEST](../../../../../memory-language/characters/prof-quest/prof-quest.md)
- Support beacon: [`long-arms`](../../../../../assets/beacons/long-arms/prompt.md) performed by [BRUNO](../../../../../memory-language/characters/bruno/bruno.md)
- Data cue: [`height-lineup`](../../../../../assets/beacons/height-lineup/prompt.md) shown by Dex and Tya, grounded beside the board
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Climb: [`climb-picture`](../../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../../assets/channels/trap-door/prompt.md)

## Render prompt — paste-ready (§12 order)

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
key light from beside and above the doorway raking across the room at 45°, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. Readable text is limited to the board labels
"input" and "after partition", the exact tile numerals, and canonical costume text.

[SETTING] A brick-walled cellar pantry with one large two-row wooden number board showing the published input and its first tail-pivot partition.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:minions performed by PROF. QUEST] Full-size Quest stands to the left with open palms at waist height; exactly two uniformly half-size copies of Quest stand separately on the floor beside him, one for each remaining subrange. No overlapping silhouettes or extra copies.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by BRUNO] Bruno is centered behind the board; both straight arms and black sleeves stretch horizontally at least three times canon length across the seven input tiles, with one visible hand on each outer end of the board. Only Bruno has stretched arms; every other figure keeps canon proportions.

[MODIFIERS] partitioning: a gold 7 in the lower row with thin vertical dividers immediately beside it; four smaller values left and two larger values right. This is one partition, not a fully sorted result.

[DATA] Upper row labeled input: exactly seven tiles 5, 2, 8, 1, 9, 3, 7. Lower row labeled after partition: exactly seven tiles 5, 2, 1, 3, 7, 8, 9. Only the lower 7 is gold. No extra, missing, or reordered numerals. The final output after both remaining ranges are processed is 1, 2, 3, 5, 7, 8, 9; do not label the lower row final.

[DATA CUE:height-lineup] Canonical Dex and Tya stand once each on the floor beside the board, Dex taller at left and Tya shorter at right, in their exact clothes and without numerals. No raised platform, duplicate, or grey mannequin.

[ODDITY] Two half-size Quests have stepped out of the full-size Quest to work the separate subranges as the gold pivot 7 locks into place.

[TONE] quiet suspense, medium: warm hanging-lamp pools across the board, with every digit and the fixed gold pivot legible. The primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of A straight run broken by switchback landings — the long climb of O(n) with the little zigzag repeating at every landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the brick cellar pantry with a two-row seven-tile partition board
2. **Who is in it, doing what?** Quest holds open palms beside two floor minions; Bruno spans the input row with both long arms; Dex and Tya stand grounded at the right
3. **What is impossible?** Quest has two half-size working copies and the 7 locks itself into a gold fixed slot
4. **What does it mean?** partition the published input around tail pivot 7 into 5,2,1,3,7,8,9; process each side before the final sorted output

## Encoder notes
The board uses the exact published seven-value input. The lower row shows only the first Lomuto partition, with the pivot fixed but left values still unsorted; Quest's two minions cue the remaining subranges. Bruno alone has long arms across the same input row. Dex and Tya form a separate grounded canonical height cue with no numbers on their bodies. No jar row or platform duplicates the data.
