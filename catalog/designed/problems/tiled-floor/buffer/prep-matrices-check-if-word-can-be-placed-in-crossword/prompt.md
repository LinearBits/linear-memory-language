# Check if Word Can Be Placed In Crossword — memory room

> Hard · Matrices / Matrices · pattern: Segment Extraction + Forward/Backward Match · O(m·n)
> Folder: `problems/tiled-floor/buffer/prep-matrices-check-if-word-can-be-placed-in-crossword/` · legacy plate: `memory-scenes/problems/matrices/check-if-word-can-be-placed-in-crossword.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n crossword board whose cells are ' ' (empty), '#' (blocked) or a lowercase letter, and a lowercase word, return true if the word can be written left-to-right, right-to-left, top-to-bottom or bottom-to-top so that no letter lands on '#', every letter lands on an empty cell or the same letter, and the cells directly before and after the word are '#' or off the board; otherwise return false.
- **Idea:** Split every row and column at wall cells; a slot qualifies only when its exact length matches the word forward or backward through blanks and fixed letters.
- **Recipe:** split rows and columns at walls; accept an exact-length slot when every cell matches the word or its reverse, allowing blanks
- **Tags:** grid · **Shared code:** guard-empty, grid-dims, in-bounds

## The turn (five words)
**Runs between walls, either direction.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-check-if-word-can-be-placed-in-crossword",
  "setting": "tiled-floor",
  "kit": "buffer",
  "settingLine": "Crossword grid with blocked corners and the word abc fitting the middle row.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Check a three-cell horizontal slot bounded by the board edges and matching the existing c.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "h",
    "dex"
  ],
  "witness": null,
  "null_marker": "Mr. Null standing in an open column doorway at the far end of the drained, patternless tile line running away from H's candidate cell — that column run cannot hold the word",
  "data": "The 3x3 board has row 0 # space space, row 1 space space c, row 2 space space #. abc occupies row 1 left to right.",
  "modifiers": [],
  "props": [],
  "turn": "Runs between walls, either direction.",
  "oddity": "The fixed c at (1,2) completes the only displayed abc placement.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Try the word at every offset in every row and column, instead of only inside wall-bounded runs of exactly its length.",
  "probe": {
    "room": "Crossword grid with blocked corners and the word abc fitting the middle row.",
    "who": "Check a three-cell horizontal slot bounded by the board edges and matching the existing c.",
    "impossible": "The fixed c at (1,2) completes the only displayed abc placement.",
    "means": "scan bounded length-three slots and accept blanks or matching fixed letters"
  },
  "notes": "Worked-example audit: The reviewed views preserve each block and the existing c while placing abc in row 1."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Marker: [MR. NULL](../../../../memory-language/characters/mr-null/mr-null.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_299 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Crossword grid with blocked corners and the word abc fitting the middle row.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Check a three-cell horizontal slot bounded by the board edges and matching the existing c.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[NULL] Mr. Null — a child-sized, child-shaped flat cut-out silhouette standing upright, hard-edged, zero shading, filled edge to edge with coarse high-contrast black-and-white TV static; two small blank white square eyes; no mouth, no hand detail, no shadow of his own; a plain pale wall behind him. — Mr. Null standing in an open column doorway at the far end of the drained, patternless tile line running away from H's candidate cell — that column run cannot hold the word

[DATA] The 3x3 board has row 0 # space space, row 1 space space c, row 2 space space #. abc occupies row 1 left to right.

[ODDITY] The fixed c at (1,2) completes the only displayed abc placement.

[TONE] quiet suspense, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Try the word at every offset in every row and column, instead of only inside wall-bounded runs of exactly its length.)
```

## Recall probe (§15)
1. **Which room?** Crossword grid with blocked corners and the word abc fitting the middle row.
2. **Who is in it, doing what?** Check a three-cell horizontal slot bounded by the board edges and matching the existing c.
3. **What is impossible?** The fixed c at (1,2) completes the only displayed abc placement.
4. **What does it mean?** scan bounded length-three slots and accept blanks or matching fixed letters

## Encoder notes
Worked-example audit: The reviewed views preserve each block and the existing c while placing abc in row 1.
