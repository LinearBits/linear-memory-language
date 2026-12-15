# N-Queens — memory room

> Hard · Backtracking / Constraint placement · pattern: Choose, explore, and unchoose backtracking · O(n!)
> Folder: `problems/tiled-floor/sad-return/n-queens/` · legacy plate: `memory-scenes/problems/backtracking/n-queens.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, place n queens on an n×n board so that no two share a row, column or diagonal, and return the lexicographically smallest such placement as the 0-based queen column of each row together with true, or null and false when no placement exists (n = 2 or 3).
- **Idea:** Stops at the first full solution.
- **Recipe:** place one queen per row; reject used columns and diagonals; recurse; undo failed placements
- **Tags:** backtracking, grid, recursion · **Shared code:** backtrack-undo

## The turn (five words)
**one queen per row, undo**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "n-queens",
  "setting": "tiled-floor",
  "kit": "sad-return",
  "settingLine": "A four-by-four tiled board room, a tray of crowned figurines standing at the board's edge.",
  "anchor": {
    "owner": null,
    "beacon": "sad-return",
    "performer": "dex",
    "action": "Holding a trial queen withdrawn from a failed diagonal as the four safe queens now stand in rows zero through three; the final columns are [1,3,0,2].",
    "face": "Empty-handed return — brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms out, walking."
  },
  "support": [
    {
      "owner": null,
      "beacon": "null-doorway",
      "performer": "leo",
      "doing": "at the row-three candidate tile in the near third of the plate, the figurine withdrawn against his chest",
      "face": "Invalidity recoil — brows up, lids wide, mouth pulled tight, head pulled back, weight back and away from the doorway."
    }
  ],
  "cast": [
    "dex",
    "leo"
  ],
  "witness": null,
  "null_marker": "Mr. Null standing in a free-standing built diagonal doorway in the far third, on the line of drained tiles running away from Leo's candidate tile",
  "data": "A four-by-four board with exactly one queen per row, at zero-based columns [1,3,0,2] from top to bottom. No two queens attack one another.",
  "modifiers": [],
  "props": [],
  "turn": "one queen per row, undo",
  "oddity": "The row-two figurine's diagonal shadow is still crawling against the light, across Leo's tile and out through the doorway, stopping dead at the threshold.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of lamplight deep over the board; the attack shadows fall against it, air dust-still.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n!)"
  },
  "trap": "Place all n queens anywhere and check the whole board for attacks only at the end.",
  "probe": {
    "room": "the tiled board room with shadows running down the attack lines",
    "who": "a wizard boy trudging back empty-handed from an exhausted row, a small boy recoiling from a tile with a static figure framed in a diagonal doorway beyond it",
    "impossible": "a diagonal shadow crawling against the light and stopping dead at the doorway threshold",
    "means": "place one queen per row, skip any column the doorway frames, and pop the row when nothing is left"
  },
  "notes": "Backtracking over a choice space (placements that can fail) — nothing walks a structure, so the state beacon sad-return anchors (§4.2). The column and diagonal checks are positional, so Mr. Null fires as a marker, never an anchor, with the human at the candidate carrying the invalidity recoil as a support performer of null-doorway. Null and the sad return share no sightline: Leo's recoil is the skipped column, Dex's walk is the pop of an exhausted row, and one body never does both (§3.5). Both visible faces are state faces the inference needs, so the state-forward exemption is named at cap: element count 7 — Dex, Leo, Mr. Null, the figurines with their tray, the crawling shadows, the rug, the climb picture — and no witness fits. Dex cast for the silhouette and variety, Leo for the small frame that reads the recoil in profile. The worked-example cue depicts the completed safe placement after failed branches were undone."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`sad-return`](../../../../assets/beacons/sad-return/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Support beacon: [`null-doorway`](../../../../assets/beacons/null-doorway/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Marker: [MR. NULL](../../../../memory-language/characters/mr-null/mr-null.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n!)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_441 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A four-by-four tiled board room, a tray of crowned figurines standing at the board's edge.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:sad-return performed by DEX] a single figure walking back along a straight out-and-back pair of footprints, both palms turned out and empty, head down — Holding a trial queen withdrawn from a failed diagonal as the four safe queens now stand in rows zero through three; the final columns are [1,3,0,2].; Empty-handed return — brows drawn in and up at the centre, lids heavy, mouth flat, head down, shoulders dropped, palms out, walking.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:null-doorway performed by LEO] an open door frame standing on one straight line of drained, patternless tiles from the candidate tile; Mr. Null (block (a)) filling it; no other static anywhere — at the row-three candidate tile in the near third of the plate, the figurine withdrawn against his chest; Invalidity recoil — brows up, lids wide, mouth pulled tight, head pulled back, weight back and away from the doorway.

[NULL] Mr. Null — a child-sized, child-shaped flat cut-out silhouette standing upright, hard-edged, zero shading, filled edge to edge with coarse high-contrast black-and-white TV static; two small blank white square eyes; no mouth, no hand detail, no shadow of his own; a plain pale wall behind him. — Mr. Null standing in a free-standing built diagonal doorway in the far third, on the line of drained tiles running away from Leo's candidate tile

[DATA] A four-by-four board with exactly one queen per row, at zero-based columns [1,3,0,2] from top to bottom. No two queens attack one another.

[ODDITY] The row-two figurine's diagonal shadow is still crawling against the light, across Leo's tile and out through the doorway, stopping dead at the threshold.

[TONE] quiet suspense, medium: One pool of lamplight deep over the board; the attack shadows fall against it, air dust-still. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of garden steps fanning into four or five at every turn, an unreadable spray (O(n!)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Place all n queens anywhere and check the whole board for attacks only at the end.)
```

## Recall probe (§15)
1. **Which room?** the tiled board room with shadows running down the attack lines
2. **Who is in it, doing what?** a wizard boy trudging back empty-handed from an exhausted row, a small boy recoiling from a tile with a static figure framed in a diagonal doorway beyond it
3. **What is impossible?** a diagonal shadow crawling against the light and stopping dead at the doorway threshold
4. **What does it mean?** place one queen per row, skip any column the doorway frames, and pop the row when nothing is left

## Encoder notes
Backtracking over a choice space (placements that can fail) — nothing walks a structure, so the state beacon sad-return anchors (§4.2). The column and diagonal checks are positional, so Mr. Null fires as a marker, never an anchor, with the human at the candidate carrying the invalidity recoil as a support performer of null-doorway. Null and the sad return share no sightline: Leo's recoil is the skipped column, Dex's walk is the pop of an exhausted row, and one body never does both (§3.5). Both visible faces are state faces the inference needs, so the state-forward exemption is named at cap: element count 7 — Dex, Leo, Mr. Null, the figurines with their tray, the crawling shadows, the rug, the climb picture — and no witness fits. Dex cast for the silhouette and variety, Leo for the small frame that reads the recoil in profile. The worked-example cue depicts the completed safe placement after failed branches were undone.
