# Maximum Number of Points with Cost — memory room

> Hard · Dynamic Programming / Reference problems · pattern: DP + left/right max sweep · O(m·n)
> Folder: `problems/tiled-floor/big-head/imp-73-maximum-number-of-points-with-cost/` · legacy plate: `memory-scenes/problems/dynamic-programming/maximum-points-with-cost.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n integer matrix points, pick exactly one cell in every row. You gain the values of the picked cells and lose |c1 − c2| for each pair of consecutive rows picked at columns c1 and c2. Return the maximum total you can reach.
- **Idea:** From previous row, best score at j includes move cost |i-j|.
- **Recipe:** DP + left/right max sweep; From previous row, best score at j includes move cost |i-j|
- **Tags:** dynamic-programming, grid · **Shared code:** guard-empty, running-best

## The turn (five words)
**Best from left, best right.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-73-maximum-number-of-points-with-cost",
  "grammar": "v2.2",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "Orchard shed: a long checkerboard floor of point-tiles, low rafters, fruit trays stacked against plank walls.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "bruno",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the three-by-three board, pointing to the top-right selected 3 chip as a glowing path continues through 5 to 3.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "bruno",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "beside the board, donut in hand while watching the glowing path",
    "face": "Interested recognition — brows raised and eyes on the selected path"
  },
  "null_marker": null,
  "data": "Three point rows read [1,2,3], [1,5,1], [3,1,1]. Choosing columns 2 to 1 to 0 gives 3 + 5 + 3 minus two movement costs, or 9 points.",
  "modifiers": [],
  "props": [],
  "turn": "Best from left, best right.",
  "oddity": "A golden path lights three selected chips 3, 5, 3 while two one-step movement costs fall off the calculation strip, leaving 9.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One warm pool over the last finished row; the rest of the floor dim; slow dust turning in the beam.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Compare every pair of columns between adjacent rows — quadratic per row instead of two linear sweeps.",
  "probe": {
    "room": "the orchard shed's long checkerboard point-floor",
    "who": "the bottom-up performer with compact upper body over long grounded legs pointing at the selected top-right chip, and a big kid with a donut watching",
    "impossible": "three selected chips linking down-left while two movement costs fall from their calculation strip",
    "means": "sweep left-to-right then right-to-left, decaying by one per column, and take the better arrival"
  },
  "notes": "One anchor-grade rule fires: big-head (each row's dp built from the row above). The left and right maxima are the accumulation modifier's two-end staging, so two-end-vessels is a prop, not a second beacon. Grid is the invariant structure; the dp row is staged as the jars standing on the last finished row (the table of earlier answers is data, 6). big-head is a state beacon, so Ben is cast beacon-free for the reaction. Bruno cast for a frame that can straddle a whole row; he neighbours no other big-head performer. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_378 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Orchard shed: a long checkerboard floor of point-tiles, low rafters, fruit trays stacked against plank walls.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by BRUNO] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the three-by-three board, pointing to the top-right selected 3 chip as a glowing path continues through 5 to 3.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — beside the board, donut in hand while watching the glowing path; Interested recognition — brows raised and eyes on the selected path

[DATA] Three point rows read [1,2,3], [1,5,1], [3,1,1]. Choosing columns 2 to 1 to 0 gives 3 + 5 + 3 minus two movement costs, or 9 points.

[ODDITY] A golden path lights three selected chips 3, 5, 3 while two one-step movement costs fall off the calculation strip, leaving 9.

[TONE] quiet suspense, medium: One warm pool over the last finished row; the rest of the floor dim; slow dust turning in the beam. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every pair of columns between adjacent rows — quadratic per row instead of two linear sweeps.)
```

## Recall probe (§15)
1. **Which room?** the orchard shed's long checkerboard point-floor
2. **Who is in it, doing what?** the bottom-up performer with compact upper body over long grounded legs pointing at the selected top-right chip, and a big kid with a donut watching
3. **What is impossible?** three selected chips linking down-left while two movement costs fall from their calculation strip
4. **What does it mean?** sweep left-to-right then right-to-left, decaying by one per column, and take the better arrival

## Encoder notes
One anchor-grade rule fires: big-head (each row's dp built from the row above). The left and right maxima are the accumulation modifier's two-end staging, so two-end-vessels is a prop, not a second beacon. Grid is the invariant structure; the dp row is staged as the jars standing on the last finished row (the table of earlier answers is data, 6). big-head is a state beacon, so Ben is cast beacon-free for the reaction. Bruno cast for a frame that can straddle a whole row; he neighbours no other big-head performer. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
