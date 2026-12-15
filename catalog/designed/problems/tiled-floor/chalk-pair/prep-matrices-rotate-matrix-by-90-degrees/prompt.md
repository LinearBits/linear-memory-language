# Rotate matrix by 90 degrees — memory room

> Medium · Matrices / Matrices · pattern: Layer-by-layer 90° rotation · O(n²)
> Folder: `problems/tiled-floor/chalk-pair/prep-matrices-rotate-matrix-by-90-degrees/` · legacy plate: `memory-scenes/problems/matrices/rotate-matrix-by-90-degrees.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an n × n integer matrix mat, rotate it 90 degrees clockwise in place; the modified mat is the answer.
- **Idea:** Rotate ring by ring with a 4-corner cyclic swap.
- **Recipe:** per ring: top <- left <- bottom <- right <- tmp
- **Tags:** grid · **Shared code:** swap, binary-search-init, two-pointer-move

## The turn (five words)
**Each ring turns one quarter.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-rotate-matrix-by-90-degrees",
  "setting": "tiled-floor",
  "kit": "chalk-pair",
  "settingLine": "Paired four-by-four floor grids connected by a clockwise quarter-turn.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": null,
    "action": "Transpose then reverse each row, or map (r,c) to (c,n-1-r).",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "dex",
    "ben"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The original rows 1..4 / 5..8 / 9..12 / 13..16 rotate to rows 13,9,5,1 / 14,10,6,2 / 15,11,7,3 / 16,12,8,4.",
  "modifiers": [],
  "props": [],
  "turn": "Each ring turns one quarter.",
  "oddity": "Sixteen values retain identity while each moves to its exact rotated cell.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Build a whole second grid and copy into it — the four-corner cycle needs only one tile set aside.",
  "probe": {
    "room": "Paired four-by-four floor grids connected by a clockwise quarter-turn.",
    "who": "Transpose then reverse each row, or map (r,c) to (c,n-1-r).",
    "impossible": "Sixteen values retain identity while each moves to its exact rotated cell.",
    "means": "apply the clockwise coordinate mapping to every matrix entry"
  },
  "notes": "Worked-example audit: Both reviewed grids preserve all sixteen input values and the exact clockwise output."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_207 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Paired four-by-four floor grids connected by a clockwise quarter-turn.

[BEACON:chalk-pair] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — Transpose then reverse each row, or map (r,c) to (c,n-1-r).; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] The original rows 1..4 / 5..8 / 9..12 / 13..16 rotate to rows 13,9,5,1 / 14,10,6,2 / 15,11,7,3 / 16,12,8,4.

[ODDITY] Sixteen values retain identity while each moves to its exact rotated cell.

[TONE] warm triumph, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Build a whole second grid and copy into it — the four-corner cycle needs only one tile set aside.)
```

## Recall probe (§15)
1. **Which room?** Paired four-by-four floor grids connected by a clockwise quarter-turn.
2. **Who is in it, doing what?** Transpose then reverse each row, or map (r,c) to (c,n-1-r).
3. **What is impossible?** Sixteen values retain identity while each moves to its exact rotated cell.
4. **What does it mean?** apply the clockwise coordinate mapping to every matrix entry

## Encoder notes
Worked-example audit: Both reviewed grids preserve all sixteen input values and the exact clockwise output.
