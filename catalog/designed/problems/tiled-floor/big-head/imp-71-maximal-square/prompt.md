# Maximal Square — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Grid DP maximal square · O(m*n)
> Folder: `problems/tiled-floor/big-head/imp-71-maximal-square/` · legacy plate: `memory-scenes/problems/dynamic-programming/maximal-square.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n binary matrix filled with the characters '0' and '1', return the area of the largest square that contains only '1's.
- **Idea:** A '1' grows its square side from min of three neighbors + 1.
- **Recipe:** Grid DP maximal square; A '1' grows its square side from min of three neighbors + 1
- **Tags:** dynamic-programming, grid · **Shared code:** guard-empty, running-best, grid-dims, dp-transition

## The turn (five words)
**Square side from three neighbours.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-71-maximal-square",
  "grammar": "v2.2",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "Bathhouse floor room: bold checkerboard tiles wall to wall behind wooden skirting, tiled benches, one central drain.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "leo",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the binary board, pointing at the upper-left 1 of the highlighted two-by-two square.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "leo",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "standing beside the board, one hand at his chin while watching the highlighted square",
    "face": "Curious recognition — brows lifted and gaze on the selected square"
  },
  "null_marker": null,
  "data": "The example four-by-five binary grid has a filled two-by-two block at rows 1-2, columns 2-3; the three neighbouring DP chips each read 1, so the current chip reads side 2 and area 4.",
  "modifiers": [],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "each stored side length is a palm-sized chip laid in the floor's own checker pattern"
    },
    {
      "id": "skirting-bounds",
      "where": "the wooden strip where the padded zero row and column run out at the wall"
    }
  ],
  "turn": "Square side from three neighbours.",
  "oddity": "A gold border glows around exactly four 1 chips as the area plaque lights to 4.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even door-side wash across wet tile; low steam curling; short shadows off every chip.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m*n)"
  },
  "trap": "Test every candidate square by scanning all its cells — cubic work for a value three neighbours already hold.",
  "probe": {
    "room": "the bathhouse checkerboard floor with wooden skirting",
    "who": "the bottom-up performer with compact upper body over long grounded legs pointing at the selected square, with a bearded man watching",
    "impossible": "a gold border lighting exactly four 1 chips as the area plaque reads 4",
    "means": "a one grows its side to min of the chips above, left, and diagonal, plus one"
  },
  "notes": "One anchor-grade rule fires — big-head (dp[r][c] built from three answered neighbours), which the tiled-floor row explicitly assigns to the big head rather than tile-march. Grid is the invariant-carrying structure, so tiled floor; chips carry the stored cells and the skirting carries the padded row and column. big-head is a state beacon, so Bruno is cast beacon-free for the reaction. Leo cast for quiet recognition and a small frame (a big head reads fastest small); he does not neighbour any other big-head performer. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`checker-chip-state`](../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Prop: [`skirting-bounds`](../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_384 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Bathhouse floor room: bold checkerboard tiles wall to wall behind wooden skirting, tiled benches, one central drain.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by LEO] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the binary board, pointing at the upper-left 1 of the highlighted two-by-two square.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — standing beside the board, one hand at his chin while watching the highlighted square; Curious recognition — brows lifted and gaze on the selected square

[MODIFIERS] checker-chip-state: each stored side length is a palm-sized chip laid in the floor's own checker pattern · skirting-bounds: the wooden strip where the padded zero row and column run out at the wall

[DATA] The example four-by-five binary grid has a filled two-by-two block at rows 1-2, columns 2-3; the three neighbouring DP chips each read 1, so the current chip reads side 2 and area 4.

[ODDITY] A gold border glows around exactly four 1 chips as the area plaque lights to 4.

[TONE] steady craft, medium: Warm even door-side wash across wet tile; low steam curling; short shadows off every chip. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Test every candidate square by scanning all its cells — cubic work for a value three neighbours already hold.)
```

## Recall probe (§15)
1. **Which room?** the bathhouse checkerboard floor with wooden skirting
2. **Who is in it, doing what?** the bottom-up performer with compact upper body over long grounded legs pointing at the selected square, with a bearded man watching
3. **What is impossible?** a gold border lighting exactly four 1 chips as the area plaque reads 4
4. **What does it mean?** a one grows its side to min of the chips above, left, and diagonal, plus one

## Encoder notes
One anchor-grade rule fires — big-head (dp[r][c] built from three answered neighbours), which the tiled-floor row explicitly assigns to the big head rather than tile-march. Grid is the invariant-carrying structure, so tiled floor; chips carry the stored cells and the skirting carries the padded row and column. big-head is a state beacon, so Bruno is cast beacon-free for the reaction. Leo cast for quiet recognition and a small frame (a big head reads fastest small); he does not neighbour any other big-head performer. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
