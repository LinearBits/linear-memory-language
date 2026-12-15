# Remove All Ones With Row and Column Flips — memory room

> Medium · Matrices / Matrices · pattern: Row Comparison (same or inverse of row 0) · O(m·n)
> Folder: `problems/tiled-floor/two-windows/prep-matrices-remove-all-ones-with-row-and-column-flips/` · legacy plate: `memory-scenes/problems/matrices/remove-all-ones-with-row-and-column-flips.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n binary matrix grid, where one operation flips every bit in a chosen row or a chosen column, return true if some sequence of operations can make every cell 0, otherwise false.
- **Idea:** Use row zero as a reference; every other row must be identical to it or its exact inverse for row and column flips to clear the grid.
- **Recipe:** use row zero as the template; every other row must equal it or its bitwise inverse
- **Tags:** grid · **Shared code:** guard-empty

## The turn (five words)
**Every row mirrors row zero.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-remove-all-ones-with-row-and-column-flips",
  "setting": "tiled-floor",
  "kit": "two-windows",
  "settingLine": "Three-panel tiled floor demonstrating a middle-row and middle-column flip.",
  "anchor": {
    "owner": null,
    "beacon": "two-windows",
    "performer": null,
    "action": "Invert the middle row, then the middle column, checking every intermediate cell.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Input rows 010 / 101 / 010. Flip zero-based row 1 to get 010 / 010 / 010; flip zero-based column 1 to get all zeros.",
  "modifiers": [],
  "props": [],
  "turn": "Every row mirrors row zero.",
  "oddity": "A cross-shaped pattern disappears in two exact flips.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Try every combination of row and column flips — the whole answer is row zero and its negative.",
  "probe": {
    "room": "Three-panel tiled floor demonstrating a middle-row and middle-column flip.",
    "who": "Invert the middle row, then the middle column, checking every intermediate cell.",
    "impossible": "A cross-shaped pattern disappears in two exact flips.",
    "means": "normalize rows by their first bit, then verify compatible column flips"
  },
  "notes": "Worked-example audit: A draft with one-based labels conflicting with row 1 was rejected. The approved views use correct zero-based labels and all three matrices."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`two-windows`](../../../../assets/beacons/two-windows/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_211 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Three-panel tiled floor demonstrating a middle-row and middle-column flip.

[BEACON:two-windows] two glassless one-tile-wide wooden frames, one standing on each of two parallel tile rails, untouched tiles around them, no hand on either — Invert the middle row, then the middle column, checking every intermediate cell.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Input rows 010 / 101 / 010. Flip zero-based row 1 to get 010 / 010 / 010; flip zero-based column 1 to get all zeros.

[ODDITY] A cross-shaped pattern disappears in two exact flips.

[TONE] quiet suspense, subtle: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Try every combination of row and column flips — the whole answer is row zero and its negative.)
```

## Recall probe (§15)
1. **Which room?** Three-panel tiled floor demonstrating a middle-row and middle-column flip.
2. **Who is in it, doing what?** Invert the middle row, then the middle column, checking every intermediate cell.
3. **What is impossible?** A cross-shaped pattern disappears in two exact flips.
4. **What does it mean?** normalize rows by their first bit, then verify compatible column flips

## Encoder notes
Worked-example audit: A draft with one-based labels conflicting with row 1 was rejected. The approved views use correct zero-based labels and all three matrices.
