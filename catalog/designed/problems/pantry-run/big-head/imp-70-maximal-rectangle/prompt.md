# Maximal Rectangle — memory room

> Hard · Dynamic Programming / Reference problems · pattern: Histogram DP + monotonic stack · O(m*n)
> Folder: `problems/pantry-run/big-head/imp-70-maximal-rectangle/` · legacy plate: `memory-scenes/problems/dynamic-programming/maximal-rectangle.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a rows × cols binary matrix filled with the characters '0' and '1', return the area of the largest axis-aligned rectangle that contains only '1's.
- **Idea:** Treat each row as a histogram; largest rectangle per histogram.
- **Recipe:** Histogram DP + monotonic stack; Treat each row as a histogram; largest rectangle per histogram
- **Tags:** dynamic-programming, stack · **Shared code:** guard-empty, dequeue, enqueue, running-best, grid-dims, mono-stack

## The turn (five words)
**Heights carry down from above.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-70-maximal-rectangle",
  "grammar": "v2.2",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "Cellar pantry: a long bin run under a bolted checkerboard row-board, low brick vaults, sacks stacked at the far end.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the binary row-board, pointing to the first 1 inside the highlighted six-cell rectangle.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": null,
      "beacon": "taller-arrival",
      "performer": "h",
      "doing": "at the five empty labeled histogram jars, watching their heights 3, 1, 3, 2, 2",
      "face": "Arrival — brows up, mouth closed with the corners up, chin up, chest forward, mid-stride, weight on the front foot"
    }
  ],
  "cast": [
    "tya",
    "h",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "beside the jars, donut in hand while watching the gold rectangle",
    "face": "Wide-eyed recognition — brows raised and mouth open at the lit rectangle"
  },
  "null_marker": null,
  "data": "At the third row of the example four-by-five binary matrix, column-height bins read 3, 1, 3, 2, 2. The last three columns form a width-3, height-2 rectangle of area 6.",
  "modifiers": [],
  "props": [
    {
      "id": "high-water-peg",
      "where": "a sliding peg on the wall post above the run, parked at the largest rectangle so far"
    }
  ],
  "turn": "Heights carry down from above.",
  "oddity": "A gold border lights up the six 1 cells of the maximal two-by-three rectangle while five empty histogram jars show the third-row heights.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Warm even wash raking from the door side; flour dust kicked up; short hard shadows under the bin run.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m*n)"
  },
  "trap": "Enumerate every corner pair and check the rectangle — quartic work for what one histogram sweep answers.",
  "probe": {
    "room": "the cellar pantry bin run under a checkerboard row-board",
    "who": "the bottom-up performer with a compact upper body over long grounded legs pointing at the selected grid rectangle, a tall man by five height jars, and a big kid watching",
    "impossible": "a gold border lighting only six 1 chips while five empty jars show the histogram heights",
    "means": "carry each column's height down from the row above, then pop the histogram with a stack"
  },
  "notes": "Two anchor-grade rules fire: big-head (heights[c] built from the row above) and taller-arrival (the monotonic stack). Loop-beats-prep is ambiguous here, so the Big Idea sentence names the row-by-row carry-down as what makes this more than largest-rectangle-in-histogram; big-head anchors and taller-arrival is support, with the paradigm rung agreeing. The reference pops taller bars for a shorter arrival — taller-arrival is the beacon's fixed rendering of the monotonic stack and encodes the technique, not the comparison direction. Both anchor and support are state beacons, so Ben is cast beacon-free for the one reaction; exactly at the 3-character cap. Height-lineup values are shown by five empty labeled jars beside the bolted binary row-board. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Support beacon: [`taller-arrival`](../../../../assets/beacons/taller-arrival/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_476 words after the style block, budget 490 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Cellar pantry: a long bin run under a bolted checkerboard row-board, low brick vaults, sacks stacked at the far end.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; standing beside the binary row-board, pointing to the first 1 inside the highlighted six-cell rectangle.; Calm upward build: brows level.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:taller-arrival performed by H] canonical Tya, Dex and Ness in a receding height-ordered row, exact face, hair, costume and palette; canonical H strides in at the near end while shorter lineup members step a half-pace aside; no generic figure or repeated identity — at the five empty labeled histogram jars, watching their heights 3, 1, 3, 2, 2; Arrival — brows up, mouth closed with the corners up.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — beside the jars, donut in hand while watching the gold rectangle; Wide-eyed recognition — brows raised and mouth open at the lit rectangle

[MODIFIERS] high-water-peg: a sliding peg on the wall post above the run, parked at the largest rectangle so far

[DATA] At the third row of the example four-by-five binary matrix, column-height bins read 3, 1, 3, 2, 2. The last three columns form a width-3, height-2 rectangle of area 6.

[ODDITY] A gold border lights up the six 1 cells of the maximal two-by-three rectangle while five empty histogram jars show the third-row heights.

[TONE] comic chaos, theatrical: Warm even wash raking from the door side; flour dust kicked up; short hard shadows under the bin run. Only BEN reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Enumerate every corner pair and check the rectangle — quartic work for what one histogram sweep answers.)
```

## Recall probe (§15)
1. **Which room?** the cellar pantry bin run under a checkerboard row-board
2. **Who is in it, doing what?** the bottom-up performer with a compact upper body over long grounded legs pointing at the selected grid rectangle, a tall man by five height jars, and a big kid watching
3. **What is impossible?** a gold border lighting only six 1 chips while five empty jars show the histogram heights
4. **What does it mean?** carry each column's height down from the row above, then pop the histogram with a stack

## Encoder notes
Two anchor-grade rules fire: big-head (heights[c] built from the row above) and taller-arrival (the monotonic stack). Loop-beats-prep is ambiguous here, so the Big Idea sentence names the row-by-row carry-down as what makes this more than largest-rectangle-in-histogram; big-head anchors and taller-arrival is support, with the paradigm rung agreeing. The reference pops taller bars for a shorter arrival — taller-arrival is the beacon's fixed rendering of the monotonic stack and encodes the technique, not the comparison direction. Both anchor and support are state beacons, so Ben is cast beacon-free for the one reaction; exactly at the 3-character cap. Height-lineup values are shown by five empty labeled jars beside the bolted binary row-board. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
