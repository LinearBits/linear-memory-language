# Quick sort — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Medium · Arrays / Sorting · pattern: Lomuto partition quicksort · O(n log n) average · O(n²) worst
> Folder: `problems/pantry-run/minions/quick-sort/` · legacy plate: `memory-scenes/problems/sorting/quick-sort.webp` (v1.x render — reference only, regenerate to this spec)

## The problem, in one breath
- **Ask:** Given an integer array nums, sort it in place into non-decreasing order with quicksort (partition around a pivot, then sort each side); the function returns nothing.
- **Idea:** Pick the last value as the pivot, move smaller values left of a boundary (Lomuto), seat the pivot at that boundary, then sort each side the same way.
- **Recipe:** choose the tail pivot; partition smaller values left; seat the pivot; process both remaining ranges
- **Tags:** array, sorting · **Shared code:** enqueue, swap

## The turn (five words)
**pivot crashes; sides recurse separately**

## Room spec (selected scene texture under grammar v2.14)
```json
{
  "id": "quick-sort",
  "setting": "pantry-run",
  "kit": "minions",
  "settingLine": "A deep walkable honey-pine pantry with a front-facing two-rail sorting table: seven numbered jars on the raised rear input rail, seven numbered blocks on the lower front ACTION rail, a clear aisle, receding shelves, and a far wall.",
  "anchor": {
    "owner": null,
    "beacon": "minions",
    "performer": "prof-quest",
    "action": "Quest opens both palms as the tail pivot 7 crashes into its fixed slot after the first in-place Lomuto partition; two half-size matching Quests begin the separate left and right subranges.",
    "face": "Astonished focus: eyes on the crashing gold 7, mouth open, palms spread and knees braced."
  },
  "support": [
    {
      "owner": null,
      "beacon": "long-arms",
      "performer": "bruno",
      "doing": "Bruno stands behind the shared table with both long arms stretched horizontally across the full rear input rail, one hand at each outer end; the span marks read and write work on the same array.",
      "face": "Strained concentration: shoulders squared, eyes on the pivot, both hands gripping the ends of the input rail."
    }
  ],
  "cast": [
    "prof-quest",
    "bruno",
    "dex",
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The shared table has exactly two seven-position time records of one array. Raised rear input jars, left to right: [5,2,8,1,9,3,7], untouched and visually identified by position. Lower front rail with brass ACTION plate: [5,2,1,3,7,8,9], the state immediately after the first Lomuto partition around tail pivot 7. Only the gold 7 at index 4 is fixed; the left subrange [5,2,1,3] remains unsorted, while [8,9] lies to the right. The final [1,2,3,5,7,8,9] is a later result and is not pictured. Dex and Tya stand grounded behind the table at visibly different heights without numbers on their bodies.",
  "modifiers": [
    {
      "name": "partitioning",
      "where": "gold 7 slams into front ACTION slot 5 (zero-based index 4) between two upright divider posts; four smaller values remain left and two larger values right"
    }
  ],
  "props": [],
  "turn": "pivot crashes; sides recurse separately",
  "oddity": "A bright gold impact burst locks 7 into the front rail between two divider posts as two half-size Quests run toward the still-unfinished subranges; no other values are declared sorted.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "warm hanging-lamp light catches the pivot burst and wood dust while the long pantry shelves and far wall remain legible",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n²) worst; O(n log n) average"
  },
  "trap": "Near-right boarded door ajar with Destiny peeking from behind it; two blank trays in the recess suggest the wrong approach of copying values into two new lists and concatenating them, which loses the in-place write-index partition.",
  "probe": {
    "room": "the deep honey-pine pantry with the shared rear input and front ACTION sorting table",
    "who": "Quest holds open palms beside two floor-size copies; Bruno stretches both arms across the upper row; Dex and Tya stand at different heights behind the table",
    "impossible": "the pivot 7 crashes into a gold slot between two dividers while Quest has two smaller working copies",
    "means": "partition the one array around tail pivot 7 into [5,2,1,3,7,8,9], then recurse on the two unfinished sides"
  },
  "notes": "The reviewed scene-texture painting is selected for this room. The rear row is the original input and has no printed INPUT plate in the candidate; the front row has an ACTION plate. This shares the two-rail sorting-series table language while extending it to seven positions. The gold impact marks only pivot 7 fixed after the first Lomuto partition; do not imply the left side is sorted or display a third final row. Quest plus exactly two matching half-size floor copies cues recursion; Bruno alone carries the long-arms beacon. Grounded Dex and Tya give distinct height order. Modest unlettered average O(n log n) stair picture hangs on the left interior wall of the 3D room; the documented worst O(n²) is not drawn. Medium amber rug has two uninterrupted border stripes. A jagged splintered table crack below fixed pivot 7 and a chipped lower plank on the near-right trap door are the two visible textures. The ajar trap door has canonical tiny russet horned Destiny behind the leaf and two blank trays for the non-in-place copy-and-concatenate error. Preserve the deep walkable aisle."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`minions`](../../../../assets/beacons/minions/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Support beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — selected scene

```text
[STYLE] Warm cinematic 3D animation still, soft rounded forms, expressive faces, eye-level view from the doorway, 16:9. Keep the long walkable pantry aisle, receding honey-pine shelves, and far wall sharp. The two number rails and gold pivot impact are the first read.

[SETTING] One front-facing rectangular sorting table with a raised rear seven-jar input rail and a lower front seven-block ACTION rail. Both rails are fully visible, aligned, and equally spaced. Deep room behind the cast.

[CAST AND BEACONS] Full-size white-haired Quest stands left of the table, goggles on his forehead, backpack and khaki expedition clothes, both palms open in astonishment. Exactly two matching half-size Quests stand separately on the floor at the left and right ends of the front rail, ready to process the two unfinished ranges. Bruno stands behind the table, bald and bearded, with both arms and sleeves stretched horizontally to touch the two ends of the upper row. Grounded purple-clad Dex and shorter pink-clad Tya stand behind the right end; their different heights are visible.

[DATA] Rear input row, exactly seven numbered jars: 5, 2, 8, 1, 9, 3, 7. Front ACTION row, exactly seven numbered blocks: 5, 2, 1, 3, 7, 8, 9. The front 7 at fifth position is gold and crashes into its socket in a spray of sparks and wood dust, between two upright divider posts. Do not change, omit, duplicate, or reorder any digit. These are two time records of one in-place array. The front row is the first partition, not the fully sorted result; only 7 is fixed.

[ODDITY] The violent pivot landing and two matching half-size Quests make the partition and the pending recursive work unforgettable. Every other block remains in its exact socket.

[RUG] Under the table and feet, a medium amber rug with two understated border stripes.

[CLIMB] On the left wall, one modest unlettered framed picture of a long diagonal staircase with short switchbacks at each landing, for average O(n log n). No runtime text on the wall.

[TRAP] At the near right, a boarded door stands ajar. Tiny russet horned Destiny peeks from behind its leaf; two blank trays in the recess hint at copying into separate lists and concatenating. Keep the trap subordinate to the partition.

[TEXT] The only scene label is the front brass ACTION plate; the raised upper row is identified as the input by position. Other readable marks are the fourteen exact digits and canonical costume text.

[TEXTURE] A jagged splintered crack in the front table face directly below gold pivot 7; a chipped corner on the lower plank of the near-right boarded trap door, clear of Destiny and the blank trays. The two Medium rug stripes remain whole. The stair picture hangs inside this 3D room.
```

## Recall probe (§15)
1. **Which room?** Deep pantry with the rear input and front ACTION sorting rails.
2. **Who is in it?** Quest and his two small copies face the pivot; Bruno spans the upper row; Dex and Tya differ in height behind the table.
3. **What is impossible?** The gold 7 crashes between divider posts as Quest's copies start both subranges.
4. **What does it mean?** In-place Lomuto partition around tail 7 yields [5,2,1,3,7,8,9]; recurse on each unfinished side.

## Encoder notes
The two rails show before and first-partition states, not input and final output. Only 7 is fixed after this partition. The upper row has no printed INPUT plate in the selected painting. The reviewed scene-texture painting is selected for this room.
