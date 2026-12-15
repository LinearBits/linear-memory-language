# Selection sort — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v1.png`](variants/room-audit-scene-texture-v1.png) teaches this room.

> Easy · Arrays / Sorting · pattern: Selection sort · O(n²)
> Folder: `problems/pantry-run/height-lineup/selection-sort/` · legacy plate: `memory-scenes/problems/sorting/selection-sort.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums, sort it in place into non-decreasing order with selection sort (repeatedly swapping the minimum of the unsorted suffix into the next position); the function returns nothing.
- **Idea:** Each round, scan the unsorted suffix for its minimum and swap it into the next slot; the prefix grows sorted one element at a time.
- **Recipe:** find the minimum in the unsorted suffix; swap it into the next prefix position; repeat
- **Tags:** array, sorting · **Shared code:** window-slide, swap, binary-search-init, two-pointer-move

## The turn (five words)
**find the minimum, swap it in**

## Room spec (selected scene texture under grammar v2.14)
```json
{
  "id": "selection-sort",
  "setting": "pantry-run",
  "kit": "height-lineup",
  "settingLine": "A deep walkable honey-pine pantry with one front-facing rectangular sorting table: two matching six-socket rails, rear INPUT and front ACTION, brass row plates at left, a clear aisle, receding shelves, and a distinct far wall.",
  "anchor": {
    "owner": null,
    "beacon": null,
    "performer": "ness",
    "action": "Ness finds minimum 1 in input slot 4 and swaps it once with front 5; she drives the front ACTION 1 into slot 1 while 5 lands in slot 4, yielding [1,2,8,5,9,3] along crossed golden impact tracks.",
    "face": "Investigative intensity: eyes on front ACTION 1, one hand driving its landing as the distant fourth-slot 5 sparks"
  },
  "support": [],
  "cast": [
    "ness",
    "dex",
    "tya",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "Ben stands off the height line near the side wall, holding his pink donut and reacting to Ness selecting the distant minimum 1.",
    "face": "Wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the two shifting blocks, weight back"
  },
  "null_marker": null,
  "data": "The shared table has exactly two fully occupied six-socket rails. Rear brass INPUT row: [5,2,8,1,9,3], untouched. Front brass ACTION row: [1,2,8,5,9,3], the state immediately after selecting minimum 1 from input slot 4 and swapping it with front 5 in one nonadjacent exchange. Only front 1 is fixed in the sorted prefix. These are time records of one in-place array; the later final [1,2,3,5,8,9] is explained, not displayed in a third row.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "Ness performs the minimum-to-front swap; Ness, Dex, and Tya remain recognizable at visibly different heights on grounded floor, with Ben as the side witness. Only the ACTION row's first 1 is fixed."
    }
  ],
  "props": [],
  "turn": "find the minimum, swap it in",
  "oddity": "Two bright impact bursts at front ACTION slots 1 and 4 are connected by crossed golden arcs, as if the distant minimum 1 and front 5 have crashed into each other's sockets; all twelve numerals remain intact.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "warm pantry light through a violent burst of golden swap streaks and wood dust, with the far cubbies still legible",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": null,
  "probe": {
    "room": "the shared two-rail INPUT/ACTION sorting table in the deep pantry",
    "who": "Ness drives ACTION 1 into the front slot while Ben reacts beside the table",
    "impossible": "golden crossing tracks link the hard landings of 1 and 5 at distant ACTION slots 1 and 4",
    "means": "scan the suffix for the minimum; swap it into the next slot; repeat until the prefix is the array"
  },
  "notes": "The reviewed scene-texture painting is selected for this room. This is the common sorting-series table: two identical six-socket rails with brass INPUT behind ACTION, no third result shelf. INPUT [5,2,8,1,9,3] is pristine; ACTION [1,2,8,5,9,3] is exactly one minimum-to-front swap later. Only ACTION 1 is fixed; 2,8,9,3 do not move. The crossing arcs show one distant exchange, never an adjacent chain. Ness is the foreground performer, Ben the side witness, and Dex and Tya remain grounded behind at different heights. The later final [1,2,3,5,8,9] is narrative only. Retain the deep aisle, one-stripe Easy rug, and unlettered O(n²) picture on an interior wall of the 3D room; no trapdoor. Two clear textures mark the distant swap ends: a jagged chip in the table front below ACTION 1 and a frayed slash in the rug field below ACTION 5, clear of the stripe."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor: the sorting modifier, performed by [NESS](../../../../memory-language/characters/ness/ness.md) (§3.3 — it is the whole solution)
- Grounded height lineup: [NESS](../../../../memory-language/characters/ness/ness.md), [DEX](../../../../memory-language/characters/dex/dex.md), and [TYA](../../../../memory-language/characters/tya/tya.md), visibly different heights on one floor line
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)

## Render prompt — selected scene

```text
[STYLE] Cinematic 16:9 chibi 3D memory room, one warm primary light, deep focus from one-stripe Easy rug to far wall. Deep pantry with receding shelves, a clear aisle, and one modest unlettered square-spiral O(n²) picture on the side wall.

[SHARED TABLE] Same broad rectangular honey-pine table in all three images, frontal eye-level view. Exactly TWO matching recessed six-socket rails: rear brass INPUT plate, front brass ACTION plate. Each row has exactly six seated legible cubes; no third row, output shelf, duplicate cube, or obscured digit. Leave walkable near, middle, and far depth.

[CAST] Ness, the dark-curled detective in black jacket and gold badge, leans from behind the table facing us. Ben, a broad boy in navy hoodie holding a pink donut, reacts at the side. Medium Dex in purple wizard coat and small Tya in pink hoodie stay grounded behind at distinct heights. No trapdoor.

[DATA] INPUT [5,2,8,1,9,3] untouched. ACTION [1,2,8,5,9,3] after exactly ONE distant swap: minimum 1 from original slot 4 trades with front 5 from original slot 1. Only ACTION 1 is fixed. Final [1,2,3,5,8,9] is explanation only, not pictured.

[ACTION] Ness drives front ACTION 1 down as distant ACTION 5 lands in slot 4. Two hard spark bursts and crossed golden arcs connect the landing sites, encoding ONE nonadjacent swap; 2,8,9,3 remain still and all digits intact.

[TEXTURE] A jagged chipped split in the table face below ACTION 1 and a frayed slash in the rug's plain field below distant ACTION 5 make both ends of the one swap memorable. Keep the Easy stripe and 3D room intact.
```

## Recall probe (§15)
1. **Which room?** the common INPUT/ACTION table in the deep pantry
2. **Who acts?** Ness drives ACTION 1 down while Ben reacts
3. **What is impossible?** crossed gold arcs join the distant landings of ACTION 1 and 5
4. **What does it mean?** scan for the minimum and swap it into the next prefix slot

## Review state
The reviewed scene-texture painting is selected for this room. It shares Bubble and Insertion’s exact INPUT/ACTION table. ACTION [1,2,8,5,9,3] is one distant minimum swap with only 1 fixed. Selected `variants/room-extended.png` remains historical five-value source art with an incorrect prefix sign.
