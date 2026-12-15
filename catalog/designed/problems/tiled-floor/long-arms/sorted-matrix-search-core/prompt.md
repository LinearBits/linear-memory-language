# Search a sorted matrix — memory room

> Easy · Matrices / Foundation · pattern: Staircase search from top-right · O(m+n)
> Folder: `problems/tiled-floor/long-arms/sorted-matrix-search-core/` · legacy plate: `memory-scenes/problems/matrices/search-a-sorted-matrix.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n matrix of distinct integers whose rows are sorted ascending left to right and whose columns are sorted ascending top to bottom, and an integer key, return the 0-based [row, column] of the cell holding key, or [-1, -1] if key is not in the matrix.
- **Idea:** Start top-right; go left when too big, down when too small.
- **Recipe:** i,j=0,n-1; >key -> j--, else i++
- **Tags:** grid · **Shared code:** —

## The turn (five words)
**Each step deletes a line.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "sorted-matrix-search-core",
  "setting": "tiled-floor",
  "kit": "long-arms",
  "settingLine": "Sorted matrix staircase with four visited cells and the found coordinate.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": null,
    "action": "Compare the key against one current cell and discard a row or column.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "tya",
    "ben"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Start top right at 11, move down to 22, down to 30, then left to 29 at zero-based coordinate (2,2).",
  "modifiers": [],
  "props": [],
  "turn": "Each step deletes a line.",
  "oddity": "The two downward decisions and final left decision find 29 without inspecting unrelated cells.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m+n)"
  },
  "trap": "Binary-search every row — a log factor the corner start never needed, since one comparison there deletes a whole line.",
  "probe": {
    "room": "Sorted matrix staircase with four visited cells and the found coordinate.",
    "who": "Compare the key against one current cell and discard a row or column.",
    "impossible": "The two downward decisions and final left decision find 29 without inspecting unrelated cells.",
    "means": "from the top right, move down on a smaller value and left on a larger value"
  },
  "notes": "Worked-example audit: The reviewed views show every grid number, the exact 11,22,30,29 path, and output [2,2]."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_225 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Sorted matrix staircase with four visited cells and the found coordinate.

[BEACON:long-arms] arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one hand flat on each end object; torso and legs canon; span wider than the figure is tall — Compare the key against one current cell and discard a row or column.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Start top right at 11, move down to 22, down to 30, then left to 29 at zero-based coordinate (2,2).

[ODDITY] The two downward decisions and final left decision find 29 without inspecting unrelated cells.

[TONE] quiet suspense, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Binary-search every row — a log factor the corner start never needed, since one comparison there deletes a whole line.)
```

## Recall probe (§15)
1. **Which room?** Sorted matrix staircase with four visited cells and the found coordinate.
2. **Who is in it, doing what?** Compare the key against one current cell and discard a row or column.
3. **What is impossible?** The two downward decisions and final left decision find 29 without inspecting unrelated cells.
4. **What does it mean?** from the top right, move down on a smaller value and left on a larger value

## Encoder notes
Worked-example audit: The reviewed views show every grid number, the exact 11,22,30,29 path, and output [2,2].
