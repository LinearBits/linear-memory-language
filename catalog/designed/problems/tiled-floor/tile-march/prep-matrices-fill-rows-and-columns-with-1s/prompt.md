# Fill rows and columns with 1s — memory room

> Hard · Matrices / Matrices · pattern: First row/col as markers · O(m·n)
> Folder: `problems/tiled-floor/tile-march/prep-matrices-fill-rows-and-columns-with-1s/` · legacy plate: `memory-scenes/problems/matrices/fill-rows-and-columns-with-1s.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n matrix of 0s and 1s, modify it in place so that every row and every column that contains a 1 in the original matrix becomes all 1s; the function returns nothing.
- **Idea:** Use row0 and col0 as marker lanes for which rows/cols become 1.
- **Recipe:** flag row0/col0 first; mark from inside; apply; then borders
- **Tags:** grid · **Shared code:** guard-empty, grid-dims

## The turn (five words)
**The border remembers for you.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-fill-rows-and-columns-with-1s",
  "setting": "tiled-floor",
  "kit": "tile-march",
  "settingLine": "Before-and-after tiled floor centered on the only original one.",
  "anchor": {
    "owner": null,
    "beacon": "tile-march",
    "performer": null,
    "action": "Mark row 1 and column 1 from the original matrix, then write the cross-shaped result.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "link",
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The sole original 1 at (1,1) fills its row and column, creating rows 010 / 111 / 010.",
  "modifiers": [],
  "props": [],
  "turn": "The border remembers for you.",
  "oddity": "A single center seed becomes five ones without filling the four corners.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Keep a set of rows and a set of columns, or copy the whole matrix — space the two border lanes already hold for free.",
  "probe": {
    "room": "Before-and-after tiled floor centered on the only original one.",
    "who": "Mark row 1 and column 1 from the original matrix, then write the cross-shaped result.",
    "impossible": "A single center seed becomes five ones without filling the four corners.",
    "means": "collect original one rows and columns before applying changes"
  },
  "notes": "Worked-example audit: The reviewed views keep the center seed and exact cross-shaped output."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`tile-march`](../../../../assets/beacons/tile-march/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_220 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Before-and-after tiled floor centered on the only original one.

[BEACON:tile-march] a bold checkerboard floor; tiles behind the walker flipped to the opposite shade with a crisp boundary at the trailing heel, tiles ahead untouched; mid-stride — Mark row 1 and column 1 from the original matrix, then write the cross-shaped result.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] The sole original 1 at (1,1) fills its row and column, creating rows 010 / 111 / 010.

[ODDITY] A single center seed becomes five ones without filling the four corners.

[TONE] steady craft, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Keep a set of rows and a set of columns, or copy the whole matrix — space the two border lanes already hold for free.)
```

## Recall probe (§15)
1. **Which room?** Before-and-after tiled floor centered on the only original one.
2. **Who is in it, doing what?** Mark row 1 and column 1 from the original matrix, then write the cross-shaped result.
3. **What is impossible?** A single center seed becomes five ones without filling the four corners.
4. **What does it mean?** collect original one rows and columns before applying changes

## Encoder notes
Worked-example audit: The reviewed views keep the center seed and exact cross-shaped output.
