# Find missing number — memory room

> Easy · Math / Math · pattern: Gauss sum XOR trick · O(n)
> Folder: `problems/pantry-run/byte-switches/prep-math-find-missing-number/` · legacy plate: `memory-scenes/problems/math/missing-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array nums of n distinct integers taken from the range 0..n, return the one number in that range that does not appear in nums.
- **Idea:** XOR all indices and values with n; everything cancels but the gap.
- **Recipe:** xorAll=n; xorAll ^= i ^ v for each
- **Tags:** math · **Shared code:** xor-fold

## The turn (five words)
**pairs cancel, the gap remains**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-find-missing-number",
  "setting": "pantry-run",
  "kit": "byte-switches",
  "settingLine": "A locker-wall workshop holds four range lockers and an input-array board.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "h",
    "action": "A detective and child inspect the empty locker 2 beside the exact [3,0,1] array.",
    "face": "Methodical: brows level, lips pressed, finger on one lever, arm along the row, eyes on that lever, head still."
  },
  "support": [],
  "cast": [
    "h",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall by the bare cubby, donut lowered, both hands still",
    "face": "Wide-eyed surprise: brows up, mouth open, donut lowered, head and chest snapped toward the lone humming lever."
  },
  "null_marker": null,
  "data": "The board shows nums=[3,0,1] and missing=2; lockers labeled 0,1,2,3 hold 0,1,empty,3.",
  "modifiers": [
    {
      "name": "duplicate detection",
      "where": "each cubby's index chip and its value chip are the same object twice, set side by side in the slot"
    }
  ],
  "props": [],
  "turn": "pairs cancel, the gap remains",
  "oddity": "Every lever he flips drops together with an identical twin elsewhere on the board; one lever, over the bare cubby, stands up alone and hums.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of lamplight on the lever board, the cubby wall half in shadow below it; held-still air.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Sort the array and scan for the gap — n log n and a rearranged input for something one pass answers.",
  "probe": {
    "room": "the locker-wall workshop with one empty range slot",
    "who": "a tall man in a navy shirt with one finger on a lever",
    "impossible": "the range's 2 locker standing visibly empty while every other value has a tile",
    "means": "XOR n with every index and every value; each matched pair cancels to zero and only the missing number survives"
  },
  "notes": "Published Example 1 is [3,0,1] with missing 2. The old scene visibly duplicated 1 and 3 and displayed a 2 among the input tiles."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_368 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A locker-wall workshop holds four range lockers and an input-array board.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:byte-switches performed by H] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — A detective and child inspect the empty locker 2 beside the exact [3,0,1] array.; Methodical: brows level, lips pressed, finger on one lever, arm along the row, eyes on that lever, head still.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall by the bare cubby, donut lowered, both hands still; Wide-eyed surprise: brows up, mouth open, donut lowered, head and chest snapped toward the lone humming lever.

[MODIFIERS] duplicate detection: each cubby's index chip and its value chip are the same object twice, set side by side in the slot

[DATA] The board shows nums=[3,0,1] and missing=2; lockers labeled 0,1,2,3 hold 0,1,empty,3.

[ODDITY] Every lever he flips drops together with an identical twin elsewhere on the board; one lever, over the bare cubby, stands up alone and hums.

[TONE] quiet suspense, medium: One pool of lamplight on the lever board, the cubby wall half in shadow below it; held-still air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BEN reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sort the array and scan for the gap — n log n and a rearranged input for something one pass answers.)
```

## Recall probe (§15)
1. **Which room?** the locker-wall workshop with one empty range slot
2. **Who is in it, doing what?** a tall man in a navy shirt with one finger on a lever
3. **What is impossible?** the range's 2 locker standing visibly empty while every other value has a tile
4. **What does it mean?** XOR n with every index and every value; each matched pair cancels to zero and only the missing number survives

## Encoder notes
Published Example 1 is [3,0,1] with missing 2. The old scene visibly duplicated 1 and 3 and displayed a 2 among the input tiles.
