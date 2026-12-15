# Insertion sort — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v2.png`](variants/room-audit-scene-texture-v2.png) teaches this room.

> Easy · Arrays / Sorting · pattern: Insertion sort · O(n²)
> Folder: `problems/pantry-run/height-lineup/insertion-sort/` · legacy plate: `memory-scenes/problems/sorting/insertion-sort.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums, sort it in place into non-decreasing order with insertion sort (insert each element into the sorted prefix before it); the function returns nothing.
- **Idea:** Grow a sorted prefix by taking each next element as a key, shifting larger sorted elements right, and dropping the key into the gap.
- **Recipe:** take the next key; shift larger prefix values right; place the key into the opened gap
- **Tags:** array, sorting · **Shared code:** window-slide, swap, binary-search-mid

## The turn (five words)
**shift larger right, drop key in**

## Room spec (selected scene texture under grammar v2.14)
```json
{
  "id": "insertion-sort",
  "setting": "pantry-run",
  "kit": "height-lineup",
  "settingLine": "A deep walkable honey-pine pantry with one front-facing rectangular sorting table: two matching six-socket rails, rear INPUT and front ACTION, brass row plates at left, a clear aisle, receding shelves, and a distinct far wall.",
  "anchor": {
    "owner": null,
    "beacon": null,
    "performer": "bruno",
    "action": "Bruno slams the key 1 into front ACTION slot 1 while a single rightward shove wave fixes 2,5,8 in slots 2,3,4; the two-row table records original input [5,2,8,1,9,3] and the state after inserting 1, [1,2,5,8,9,3].",
    "face": "Focused force: feet planted, eyes on the front ACTION 1 beneath his palm while the shift wave cracks through 2,5,8"
  },
  "support": [],
  "cast": [
    "bruno",
    "ness",
    "dex",
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The shared table has exactly two fully occupied six-socket rails. Rear brass INPUT row: [5,2,8,1,9,3], the original untouched array. After processing keys 2 and 8, the unseen working prefix is [2,5,8] and the array is [2,5,8,1,9,3]. Front brass ACTION row: [1,2,5,8,9,3], immediately after key 1 is inserted: larger prefix values shift in order 8,5,2 to the right before 1 fills slot 1; 9 and 3 do not move. These rows are time records of one in-place array; final [1,2,3,5,8,9] is explained, not shown as a third row.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "The front ACTION 1 has just filled the gap; the connected rightward impact wave over 2,5,8 records the larger-prefix shift. Ness, Dex, and Tya remain grounded behind Bruno at visibly different heights."
    }
  ],
  "props": [],
  "turn": "shift larger right, drop key in",
  "oddity": "Bruno's palm compresses the front ACTION 1 into its socket with a bright dust-and-spark burst; three connected rightward impact strokes over ACTION 2,5,8 record the shift while 9 and 3 stay still.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "warm pantry light cutting through a sharp impact burst at the front gap, with the rear lockers legible in depth",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": null,
  "probe": {
    "room": "the shared two-rail INPUT/ACTION sorting table in the deep pantry",
    "who": "Bruno drives front ACTION 1 down while Ness, Dex, and Tya stand at distinct heights behind him",
    "impossible": "a single crushing palm strike ripples rightward through the shifted 2,5,8 cubes without disturbing 9 or 3",
    "means": "take the next key; shift each larger prefix value one right; drop the key into the gap"
  },
  "notes": "The reviewed scene-texture painting is selected for this room. This is the common sorting-series table: two identical six-socket rails with brass INPUT behind ACTION, no third result shelf. INPUT [5,2,8,1,9,3] is pristine. Processing 2 and 8 first creates working [2,5,8,1,9,3]; then 8,5,2 shift right in that order and key 1 lands, so ACTION is [1,2,5,8,9,3]. The impact wave shows those shifts, not an adjacent swap; 9 and 3 are untouched. Final [1,2,3,5,8,9] is narrative only. Bruno performs while Ness, Dex, and Tya stand grounded behind at different heights. Under-arm-temp and open-lids-behind are excluded. Retain deep near/middle/far space, the one-stripe Easy rug, and the unlettered O(n²) picture on an interior wall of the 3D room; no trapdoor. Two emphatic textures tie to the key impact: a jagged splintered crack in the table face below ACTION 1 and a worn cream bandage around Bruno's striking wrist without hiding his hand."
}
```

## Assets this room uses
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — gym-storage pantry with a walkable aisle
- Anchor: the sorting modifier performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Grounded height lineup: [NESS](../../../../memory-language/characters/ness/ness.md), [DEX](../../../../memory-language/characters/dex/dex.md), and [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, one stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)

`under-arm-temp` and `open-lids-behind` are not part of this selected scene. The former encodes a two-item swap with only two disturbed bins; the latter requires every processed open bin to remain full. Neither matches a key held in one hand while several larger prefix values shift through a gap.

## Render prompt — selected scene

```text
[STYLE] Cinematic 16:9 chibi 3D memory room, one warm primary light, deep focus from one-stripe Easy rug to far wall. Deep pantry with receding shelves, a clear aisle, and one modest unlettered square-spiral O(n²) picture on the side wall.

[SHARED TABLE] Same broad rectangular honey-pine table in all three images, frontal eye-level view. Exactly TWO matching recessed six-socket rails: rear brass INPUT plate, front brass ACTION plate. Each row has exactly six seated legible cubes; no third row, output shelf, duplicate cube, or obscured digit. Leave walkable near, middle, and far depth.

[CAST] Bruno, bald bearded man in black UNO shirt, stands behind the table facing us. Ness, medium Dex in purple wizard coat, and small Tya in pink hoodie remain grounded behind at different heights. No trapdoor or open lids.

[DATA] INPUT [5,2,8,1,9,3] untouched original. After processing 2 and 8, the unseen working state is [2,5,8,1,9,3]. ACTION [1,2,5,8,9,3] after key 1 is inserted: larger prefix values shift right in order 8,5,2. Values 9 and 3 stay still. Final [1,2,3,5,8,9] is explanation only, not pictured.

[ACTION] Bruno's palm crushes front ACTION 1 into slot 1 with sparks and dust. Three connected bright rightward impact strokes over ACTION 2,5,8 record the prefix shift. No duplicate held key, distant swap, or damage to printed digits.

[TEXTURE] The table face is visibly splintered below struck ACTION 1; Bruno's striking wrist has a worn cream cloth bandage, clear of his palm and the UNO shirt. The spiral picture stays on an interior wall of this 3D room.
```

## Recall probe (§15)
1. **Which room?** the common INPUT/ACTION table in the deep pantry
2. **Who acts?** Bruno slams key 1 into ACTION slot 1 with the grounded height lineup behind him
3. **What is impossible?** one strike ripples rightward through ACTION 2,5,8
4. **What does it mean?** shift larger prefix values right and insert the key into the gap

## Review state
Selected `variants/room-audit-scene-texture-v2.png` removes Leo and keeps Bruno with Ness, Dex, and Tya. It shares Bubble and Selection’s exact INPUT/ACTION table. ACTION [1,2,5,8,9,3] follows processing 2 and 8, shifting 8,5,2 right, then inserting key 1. The earlier extended image remains historical key-4 source art with a premature prefix sign.
