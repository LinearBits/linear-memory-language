# Is overlapped — memory room

> Easy · Intervals / Intervals · pattern: Axis-separated rectangle overlap · O(1)
> Folder: `problems/hotel-booking-board/chalk-pair/prep-intervals-is-overlapped/` · legacy plate: `memory-scenes/problems/intervals/is-overlapped.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two axis-aligned rectangles with positive width and height, A with bottom-left corner p1 and top-right corner p2 and B with bottom-left corner q1 and top-right corner q2, return true if they share a region of positive area and false otherwise; rectangles that only touch along an edge or at a corner do not overlap.
- **Idea:** Overlap iff the x-ranges and the y-ranges both intersect with positive length.
- **Recipe:** min(rights) > max(lefts) on both X and Y
- **Tags:** intervals · **Shared code:** —

## The turn (five words)
**Both axes must overlap positively.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-intervals-is-overlapped",
  "setting": "hotel-booking-board",
  "kit": "chalk-pair",
  "settingLine": "Fairground pitch office: plank ledge board of grooves, and a chalkboard at chest height beside it.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "ben",
    "action": "Ben points at the shared green patch and the true result while Link studies the two rectangles.",
    "face": "Transformation wonder: pointing at the nonzero green shared patch and the true result."
  },
  "support": [],
  "cast": [
    "ben",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side wall, chains clipped at his belt, a mallet leaning against his boot",
    "face": "A nervous glance at the two overlapping chalk rectangles."
  },
  "null_marker": null,
  "data": "A schematic blue rectangle P=(1,1)..(6,6) and orange rectangle Q=(4,3)..(9,7) share a green nonzero patch x=4..6, y=3..6.",
  "modifiers": [],
  "props": [],
  "turn": "Both axes must overlap positively.",
  "oddity": "Only the intersection of the two coloured chalk rectangles glows green; both axis ranges overlap with positive width.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden late-afternoon wash off the fairground outside, dust motes across the chalkboard, no lamp",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Test whether a corner of one rectangle lies inside the other, which misses the crossing case.",
  "probe": {
    "room": "the fairground pitch office with a schematic rectangle-overlap chalkboard",
    "who": "Ben points at the shared green patch and the true result while Link studies the two rectangles.",
    "impossible": "Only the intersection of the two coloured chalk rectangles glows green; both axis ranges overlap with positive width.",
    "means": "compare x and y ranges independently; both have positive overlap, so return true"
  },
  "notes": "Worked-example audit: Exact published rectangles share x=4..6 and y=3..6, so true. A draft coordinate plot placed P’s right edge at x=7 despite its x=6 label; the final schematic removes misleading grid positions."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`hotel-booking-board`](../../../../assets/settings/hotel-booking-board/prompt.md) — Hotel booking board
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_310 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Fairground pitch office: plank ledge board of grooves, and a chalkboard at chest height beside it.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by BEN] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — Ben points at the shared green patch and the true result while Link studies the two rectangles.; Transformation wonder: pointing at the nonzero green shared patch and the true result.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side wall, chains clipped at his belt, a mallet leaning against his boot; A nervous glance at the two overlapping chalk rectangles.

[DATA] A schematic blue rectangle P=(1,1)..(6,6) and orange rectangle Q=(4,3)..(9,7) share a green nonzero patch x=4..6, y=3..6.

[ODDITY] Only the intersection of the two coloured chalk rectangles glows green; both axis ranges overlap with positive width.

[TONE] warm triumph, medium: Golden late-afternoon wash off the fairground outside, dust motes across the chalkboard, no lamp. Only LINK reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Test whether a corner of one rectangle lies inside the other, which misses the crossing case.)
```

## Recall probe (§15)
1. **Which room?** the fairground pitch office with a schematic rectangle-overlap chalkboard
2. **Who is in it, doing what?** Ben points at the shared green patch and the true result while Link studies the two rectangles.
3. **What is impossible?** Only the intersection of the two coloured chalk rectangles glows green; both axis ranges overlap with positive width.
4. **What does it mean?** compare x and y ranges independently; both have positive overlap, so return true

## Encoder notes
Worked-example audit: Exact published rectangles share x=4..6 and y=3..6, so true. A draft coordinate plot placed P’s right edge at x=7 despite its x=6 label; the final schematic removes misleading grid positions.
