# Bubble sort — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Easy · Arrays / Sorting · pattern: Adjacent-swap sorting · O(n²)
> Folder: `problems/pantry-run/height-lineup/bubble-sort/` · legacy plate: `memory-scenes/problems/sorting/bubble-sort.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums, sort it in place into non-decreasing order with bubble sort (repeatedly swapping adjacent out-of-order elements); the function returns nothing.
- **Idea:** After each full pass, the largest remaining value is fixed at the end of the unsorted range.
- **Recipe:** scan adjacent pairs; swap inversions; shrink the unsorted prefix as the fixed suffix grows; stop after a pass with no swaps
- **Tags:** array, sorting · **Shared code:** guard-empty, window-slide, swap, binary-search-init, two-pointer-move

## The turn (five words)
**largest floats to the end**

## Room spec (reviewed legacy wall-runtime variant under grammar v2.14)
```json
{
  "id": "bubble-sort",
  "setting": "pantry-run",
  "kit": "height-lineup",
  "settingLine": "A deep walkable honey-pine pantry with one front-facing rectangular sorting table: two matching six-socket rails, rear INPUT and front ACTION, brass row plates at left, a clear aisle, receding shelves, and a distinct far wall.",
  "anchor": {
    "owner": null,
    "beacon": null,
    "performer": "tya",
    "action": "Tya presses the front ACTION 5 into slot 2 against front ACTION 2 in slot 1; soap foam bursts between the two cubes, recording the first adjacent swap of input [5,2,8,1,9,3] into [2,5,8,1,9,3].",
    "face": "Shock: round eyes and O-mouth aimed at the foam impact under her hand while the two front numerals stay readable"
  },
  "support": [],
  "cast": [
    "tya",
    "h",
    "ness",
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The shared table has exactly two fully occupied six-socket rails. Rear brass INPUT row: [5,2,8,1,9,3], untouched. Front brass ACTION row: [2,5,8,1,9,3], the state immediately after the first adjacent 5/2 swap; only those two positions change. The rows are time records of one in-place array. The later first full pass [2,5,1,8,3,9] and final [1,2,3,5,8,9] belong in the explanation, not as extra visible rows.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "The foam impact links only neighboring front ACTION cubes 2 and 5, showing the first adjacent inversion has swapped; later passes continue along the same array, fixing the largest remaining value at the right"
    }
  ],
  "props": [
    {
      "id": "adjacent-hands",
      "where": "Tya's hand presses front ACTION 5 beside front ACTION 2; their collision is a neighboring comparison, not a long-distance or end-pointer swap"
    }
  ],
  "turn": "largest floats to the end",
  "oddity": "A dense white soap-foam burst crushes between the seated front ACTION 2 and 5 as Tya slams 5 into its swapped slot; a few small bubbles spray outward without hiding any digit or touching the pristine INPUT row.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "warm workshop light across Tya and the table, with deep shelves and a clear route to the far wall",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": "rescanning the already fixed suffix on every pass and continuing after a swap-free pass, instead of shrinking the unsorted prefix and stopping early",
  "probe": {
    "room": "the shared two-rail INPUT/ACTION sorting table in the deep pantry",
    "who": "Tya faces us behind the table, slamming the front ACTION 5 beside 2",
    "impossible": "a forceful foam explosion bursts from the adjacent ACTION pair while all twelve digits stay intact",
    "means": "compare and swap adjacent inversions in place; each pass fixes the next-largest at the right, shrinks the unsorted prefix, and stops early after a swap-free pass"
  },
  "notes": "The reviewed scene-texture painting is selected for this room. This is the common sorting-series table: two identical six-socket rails with brass INPUT behind ACTION, no third result shelf. INPUT [5,2,8,1,9,3] is pristine; ACTION [2,5,8,1,9,3] is exactly one neighboring swap later. The foam affects only the front 2/5 pair; 8,1,9,3 do not move in this step. The first full pass [2,5,1,8,3,9] and final [1,2,3,5,8,9] are later explanation states, not depicted. Tya performs; H, Ness, and Dex stand at different heights on one grounded back-floor line. The unlettered square-spiral picture is on an interior wall of the 3D room and is the sole runtime cue. The near-right boarded trapdoor and Destiny remain subordinate without extra numbered arrays. Two clear scene textures are a chipped split in the table's front face directly below the swapped ACTION 2/5 pair and a frayed cut in the plain rug field, clear of its Easy stripe. Keep deep near/middle/far space and explain shrinking the unsorted prefix and stopping after a swap-free pass."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Sorting data cue: [`height-lineup`](../../../../assets/beacons/height-lineup/prompt.md) shown by H, Ness, and Dex; [TYA](../../../../memory-language/characters/tya/tya.md) performs the adjacent swap
- Prop: [`adjacent-hands`](../../../../assets/props/adjacent-hands/prompt.md) — adjacent-pair comparison
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral, 1 stripe for Easy
- Reviewed legacy wall-runtime climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²) square spiral
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — selected scene

```text
[STYLE] Cinematic 16:9 chibi 3D memory room, one warm primary light, deep focus from one-stripe Easy rug to far wall. Deep pantry with receding shelves, a clear aisle, and one modest unlettered square-spiral O(n²) picture on the side wall.

[SHARED TABLE] Same broad rectangular honey-pine table in all three images, frontal eye-level view. Exactly TWO matching recessed six-socket rails: rear brass INPUT plate, front brass ACTION plate. Each row has exactly six seated legible cubes; no third row, output shelf, duplicate cube, or obscured digit. Leave walkable near, middle, and far depth.

[CAST] Tya in pink hoodie and T tee stands behind the table facing us; H, Ness, and Dex remain grounded at different heights in the rear. Destiny peers from the near-right boarded trap, which has no extra numbered rows.

[DATA] INPUT [5,2,8,1,9,3] untouched. ACTION [2,5,8,1,9,3] after exactly ONE adjacent 5/2 swap. Only front slots 1 and 2 change. Later first-pass [2,5,1,8,3,9] and final [1,2,3,5,8,9] are explanation states, not pictured.

[ACTION] Tya's palm crushes front ACTION 5 into slot 2 beside front ACTION 2 in slot 1. Compact white soap foam explodes between the pair, with a few little bubbles below them. Keep every numeral intact and the INPUT row pristine.

[TEXTURE] A visible chipped split runs down the table's front face directly below the swapped ACTION 2/5 pair; a short frayed cut mars the rug's plain field, clear of its Easy stripe. The spiral picture stays on the interior wall of this 3D room.
```

## Recall probe (§15)
1. **Which room?** the common INPUT/ACTION table in the deep pantry
2. **Who acts?** Tya crushes soap foam between ACTION 2 and 5
3. **What is impossible?** the adjacent swapped pair erupts in foam without hiding any digit
4. **What does it mean?** swap neighboring inversions; continue passes, shrink the unsorted prefix, and stop after a swap-free pass

## Encoder notes
The three sorting candidates share the exact same two-rail table. Rear INPUT is original; front ACTION is the state after the featured step. Bubble ACTION [2,5,8,1,9,3] is after one adjacent swap, not a full pass. The later first pass and final state are lesson explanation only. H–Ness–Dex remain a grounded height cue; the wall picture and boarded Destiny trap stay subordinate. The reviewed scene-texture painting is selected for this room.
