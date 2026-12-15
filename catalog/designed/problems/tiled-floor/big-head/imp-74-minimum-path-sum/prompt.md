# Minimum Path Sum — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Grid DP min path sum · O(m*n)
> Folder: `problems/tiled-floor/big-head/imp-74-minimum-path-sum/` · legacy plate: `memory-scenes/problems/dynamic-programming/minimum-path-sum.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n grid of non-negative integers, return the minimum sum of the values along a path from the top-left cell to the bottom-right cell that moves only right or down.
- **Idea:** Each cell adds the cheaper of its top or left neighbor.
- **Recipe:** Grid DP min path sum; Each cell adds the cheaper of its top or left neighbor
- **Tags:** dynamic-programming, grid · **Shared code:** running-best, grid-dims, memo-hit

## The turn (five words)
**Each cell adds cheaper neighbour.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-74-minimum-path-sum",
  "grammar": "v2.2",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "Ferry-house hall: a narrow checkerboard floor running door to far corner, benches on one wall, wooden skirting.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "h",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the board, one hand points to the top-left starting chip while the cheapest route across the top and down the right lights up.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "h",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "beside the board, holding a mop upright in both hands and watching the glowing route",
    "face": "Curious attention — brows raised, eyes on the glowing path, shoulders still"
  },
  "null_marker": null,
  "data": "The three-by-three cost grid reads [1,3,1], [1,5,1], [4,2,1]. The marked right-right-down-down route adds 1 + 3 + 1 + 1 + 1 = 7.",
  "modifiers": [],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "each running path cost is a palm-sized numeral chip set in the floor's own checker pattern"
    },
    {
      "id": "skirting-bounds",
      "where": "the wooden strip where the first row and first column run out, already accumulated along the edge"
    }
  ],
  "turn": "Each cell adds cheaper neighbour.",
  "oddity": "Golden arrows light up between the cheaper accumulated neighbor and each next cell along the minimum-cost route.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Even amber wash from the door side, sleeves-rolled daylight; short shadows off the chips; still warm air.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m*n)"
  },
  "trap": "Recurse over every right-and-down path and take the minimum — exponentially many paths sharing the same cells.",
  "probe": {
    "room": "the ferry-house hall's narrow checkerboard floor",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed tall man low over one tile, a boy with a mop on the side wall",
    "impossible": "golden arrows lighting the cheapest accumulated route from the first chip to the last",
    "means": "each cell adds the cheaper of its top and left neighbour, edges accumulated first"
  },
  "notes": "One anchor-grade rule fires: big-head (each cell built from two answered neighbours) — the tiled-floor row assigns a value-from-answered-tiles to the big head, not tile-march, and the in-place mutation stays a chip swap rather than a laid-over tile. Grid is the invariant structure; the seeded first row and column ride on the skirting. big-head is a state beacon, so Link is cast beacon-free for the reaction. H cast for reach along a diagonal run; he last starred three rooms back and neighbours no other big-head performer. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`checker-chip-state`](../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Prop: [`skirting-bounds`](../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_399 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Ferry-house hall: a narrow checkerboard floor running door to far corner, benches on one wall, wooden skirting.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:big-head performed by H] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the board, one hand points to the top-left starting chip while the cheapest route across the top and down the right lights up.; Calm upward build: brows level.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — beside the board, holding a mop upright in both hands and watching the glowing route; Curious attention — brows raised, eyes on the glowing path, shoulders still

[MODIFIERS] checker-chip-state: each running path cost is a palm-sized numeral chip set in the floor's own checker pattern · skirting-bounds: the wooden strip where the first row and first column run out, already accumulated along the edge

[DATA] The three-by-three cost grid reads [1,3,1], [1,5,1], [4,2,1]. The marked right-right-down-down route adds 1 + 3 + 1 + 1 + 1 = 7.

[ODDITY] Golden arrows light up between the cheaper accumulated neighbor and each next cell along the minimum-cost route.

[TONE] steady craft, subtle: Even amber wash from the door side, sleeves-rolled daylight; short shadows off the chips; still warm air. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recurse over every right-and-down path and take the minimum — exponentially many paths sharing the same cells.)
```

## Recall probe (§15)
1. **Which room?** the ferry-house hall's narrow checkerboard floor
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed tall man low over one tile, a boy with a mop on the side wall
3. **What is impossible?** golden arrows lighting the cheapest accumulated route from the first chip to the last
4. **What does it mean?** each cell adds the cheaper of its top and left neighbour, edges accumulated first

## Encoder notes
One anchor-grade rule fires: big-head (each cell built from two answered neighbours) — the tiled-floor row assigns a value-from-answered-tiles to the big head, not tile-march, and the in-place mutation stays a chip swap rather than a laid-over tile. Grid is the invariant structure; the seeded first row and column ride on the skirting. big-head is a state beacon, so Link is cast beacon-free for the reaction. H cast for reach along a diagonal run; he last starred three rooms back and neighbours no other big-head performer. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
