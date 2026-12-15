# Max product of subarray — memory room

> **Selected scene-texture painting:** [`room-audit-scene-texture-v2.png`](variants/room-audit-scene-texture-v2.png) teaches this room.

> Medium · Arrays / Arrays · pattern: Track min/max product · O(n)
> Folder: `problems/pantry-run/rolled-sheet/prep-arrays-max-product-of-subarray/` · legacy plate: `memory-scenes/problems/arrays/max-product-of-subarray.webp` (historical render; use the current example below)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a non-empty integer array nums, return the largest product of any non-empty contiguous subarray.
- **Idea:** Carry both max and min because a negative flips them.
- **Recipe:** At each negative, exchange the two live products before multiplying; keep the larger ending product and update the best.
- **Equation:** after the negative swap, `high = max(v, high * v)`, `low = min(v, low * v)`, `best = max(best, high)`.
- **Tags:** array · **Shared code:** guard-empty, running-best, window-slide

## The turn (five words)
**a negative swaps high, low**

## Room spec (current example under grammar v2.14; `rooms.json` is authoritative)
```json
{
  "id": "prep-arrays-max-product-of-subarray",
  "setting": "pantry-run",
  "kit": "rolled-sheet",
  "settingLine": "Walkable ship-galley pantry: a neutral two-stripe rug leads past a brass-railed counter of four numbered jars to deep shelves under one lantern; green moss traces the single route.",
  "anchor": {
    "owner": null,
    "beacon": "rolled-sheet",
    "performer": "tya",
    "action": "Tya keeps only two live product marks on one sheet while walking [2,-3,-2,4]; at a negative jar the marks exchange places and the contiguous product reaches 48.",
    "face": "Calm upward build: brows level, lids half-lowered, small closed smile, compact head tilted toward the sheet while the free hand drops a blank torn page without looking."
  },
  "support": [],
  "cast": [
    "tya",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "one pace in on the side wall, a coil of rope over one shoulder",
    "face": "measured double-take: brows up, mouth closed, head and chest turned to the crawling marks, one hand paused mid-gesture, weight back on the heels"
  },
  "null_marker": null,
  "data": "Input [2,-3,-2,4]. The two negative factors make the full contiguous product 48; at the end current high=48, current low=-8, and best=48.",
  "modifiers": [],
  "props": [],
  "turn": "a negative swaps high, low",
  "oddity": "The two pencil tally groups on Tya's single sheet cross in a visible X and exchange vertical places beside an inverted negative jar; the output trophy bears 48.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of swinging lantern light over the upside-down jars, the rest of the galley dim, brass glints.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Carry only the running max: the running min a negative needs is already thrown away.",
  "probe": {
    "room": "the ship's galley pantry with upside-down jars in the run",
    "who": "Tya with a compact upper body, long bottom-heavy legs, one clipboard of two marks, and a blank torn page dropping into the bin",
    "impossible": "the two marks on her sheet trading places by themselves at the upside-down jar",
    "means": "keep high and low; at a negative swap them; high = max(v, high*v), low = min(v, low*v); best = max(best, high)"
  },
  "notes": "Rolled-state DP in O(1) auxiliary space: Tya is bottom-heavy, keeps only two marks, and drops blank pages into a bin; no retained table or best-so-far peg. The two negative jars are physically inverted with their lids touching the counter and glass bases uppermost. Medium uses a neutral two-stripe rug. Two forceful textures mark the sign-flip area: splintered wear on the counter below and between the two negative jars, plus a frayed cut in the rug's plain field, clear of both stripes. O(n) time is continuous green growth along one route, never wall art or text; climb.complexity remains catalog metadata. Destiny peeks behind an ajar boarded flanking door, where a discarded bowl shows the wrong turn. The deep lantern is the single primary light; foreground rug, middle action, and far shelves keep depth. Element count 7. The reviewed scene-texture painting is selected for this room."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`rolled-sheet`](../../../../assets/beacons/rolled-sheet/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — neutral, 2 border stripes
- Runtime: O(n) continuous green moss and foliage along one route; no wall picture
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

The four input values and the output must agree with the state trace below.

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable ship-galley pantry with a curved hull and brass-railed counter. A neutral foreground rug leads past Tya and four jars in the middle ground to deep pantry shelves and a far opening. Preserve an open walking aisle and consistent perspective.

[CAST:TYA] Canonical Tya — high ponytail, pink hoodie open over a tee printed with a single T; recognizable round face and dark eyes. Only her rolled-sheet silhouette changes; H retains his normal body.

[BEACON:rolled-sheet performed by TYA] Compact face and chest at about half canonical scale; waist-to-sole lower body three times waist-to-crown upper body. One upper-torso-sized clipboard holds one white sheet and only two small pencil tally groups; no grid, labels, or retained table. Her free hand drops a blank torn page into the galvanized bin at her boot without looking. Calm upward-build face: level brows, half-lowered lids, small closed smile, compact head tilted to the sheet.

[WITNESS:H] H — tallest human, navy shirt, gold star badge, short dark hair; one pace in at the side wall, rope coil on one shoulder. His brows lift and his closed mouth and turning chest show a measured double-take toward the crossing marks. Tya remains calm.

[DATA] Four fixed jars left to right: 2, −3, −2, 4. Only the two negative jars are physically inverted: flat glass bases up, metal lids down, with upright numeric tags in front. A modest output trophy beside the fourth jar bears 48. No other answer values appear in the image.

[ODDITY] At an inverted negative jar, the two tally groups on Tya's sheet move diagonally through one clear X of wet pencil trails and exchange vertical places. Her gaze and H's reaction point to this one event.

[TONE] quiet suspense, medium: One pool of swinging lantern light over the upside-down jars, the rest of the galley dim, brass glints. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only H reacts; every other character holds their calm working expression.

[RUG] One neutral undyed rug with exactly two complete countable border stripes for Medium; no difficulty color.

[DANGER] O(n) worst-case time for n input values: broad natural green moss and leaves trace one continuous route from the entry along the galley to the far plane. Keep the anchor and data clear. No wall chart, stair picture, complexity glyph, or second runtime cue.

[TRAP] At the near flanking wall, a small cobwebbed boarded door stands ajar. Tiny Destiny peeks from behind its leaf. In the dim recess one product bowl stays on a ledge while another has been tipped and discarded, showing the loss of the running minimum needed after a negative. No warning sign, caption, or equation.

[TEXTURE] Splintered cracks mark the counter surface and front wood below the two negative jars; a frayed cut marks the plain rug field near Tya's boots, clear of both Medium stripes. Keep the values and tally sheet legible in the 3D galley.
```

## Recall probe (§15)
1. **Which room?** the ship's galley pantry with upside-down jars in the run
2. **Who is in it, doing what?** Tya with a compact upper body and long bottom-heavy legs carries one two-mark sheet and drops a blank torn page into the bin.
3. **What is impossible?** the two marks on her sheet trading places by themselves at the upside-down jar
4. **What does it mean?** keep high and low; at a negative swap them; high = max(v, high*v), low = min(v, low*v); best = max(best, high)

## Encoder notes
The two marks represent live high and low, not stored array answers; best stays in the recall and is shown only by the output trophy. The single deep lantern is the named quiet-suspense light exception. The foreground rug, middle action, and far shelves retain traversable depth. Seven salient elements: Tya, H, one input/output group, one mark-swap oddity, rug, continuous-route growth, and the grouped door/Destiny clue. The texture-v2 plate shows both negative jars physically inverted, with the exact four values and result 48.

## Worked state trace

| New value | High ending here | Low ending here | Best so far |
| --- | ---: | ---: | ---: |
| 2 | 2 | 2 | 2 |
| −3 | −3 | −6 | 2 |
| −2 | 12 | −2 | 12 |
| 4 | 48 | −8 | 48 |
