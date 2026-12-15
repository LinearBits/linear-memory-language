# Unique Paths — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Grid DP unique paths · O(m*n)
> Folder: `problems/pantry-run/big-head/imp-77-unique-paths/` · legacy plate: `memory-scenes/problems/dynamic-programming/unique-paths.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the number of rows m and columns n of a grid, return how many distinct paths lead from the top-left cell to the bottom-right cell when every move goes one cell right or one cell down.
- **Idea:** dp[j] += dp[j-1] row by row.
- **Recipe:** Grid DP unique paths; dp[j] += dp[j-1] row by row
- **Tags:** dynamic-programming, math · **Shared code:** memo-hit

## The turn (five words)
**The slot already holds above.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-77-unique-paths",
  "grammar": "v2.2",
  "setting": "pantry-run",
  "kit": "big-head",
  "settingLine": "Farmhouse larder: one run of shallow bins along a whitewashed wall, low vaulted ceiling, worn stone floor.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; At the run, one finger on the jar in the bin to her left, the other hand tipping pebbles into the current bin's jar.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [],
  "cast": [
    "tya",
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "one pace inside by the shelf posts, both hands steadying a crate against his hip",
    "face": "Flustered scramble — knees bent, arms juggling, mouth open, goggles and eyes turned to the doubled jars, weight forward"
  },
  "null_marker": null,
  "data": "A prior-row shelf labels three empty jars 1, 2, 3; the current-row shelf labels three empty jars 1, 3, 6. Gold light from the prior 3 and current-left 3 converges on the final 6.",
  "modifiers": [],
  "props": [
    {
      "id": "open-lids-behind",
      "where": "the bins left of Tya stand lid-up and done, the bins ahead still lidded"
    }
  ],
  "turn": "The slot already holds above.",
  "oddity": "The prior row of empty glass jars hovers above the working row while two gold light arcs merge into the final answer jar.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness where the fading ghost jars' own faint glow is the room's only source; the air utterly still.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(m*n)"
  },
  "trap": "Recurse over every route right and down — the same cell is recomputed for every path that reaches it.",
  "probe": {
    "room": "the farmhouse larder with a working row beneath a floating prior-row snapshot",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed small girl at one bin, an explorer steadying a crate by the posts",
    "impossible": "the prior row floating above the working row as two gold light arcs merge into the final jar",
    "means": "one rolling row: each slot adds its left neighbour, and already holds the row above"
  },
  "notes": "One anchor-grade rule fires: big-head (dp[j] += dp[j-1] over rolled rows). Not rolled-sheet — the row of answers is fully in frame as jars, which rolled-sheet forbids; O(1) is not what this keeps. The invariant-carrying structure is the 1-D rolling array, so pantry run rather than a tiled floor, with the grid implied by the row sweep. big-head is a state beacon, so Quest is cast beacon-free for the reaction — his personality default does not apply here (no magnifying glass, no open machine), he is cast for variety and a wide reaction. Tya's second big-head in the batch, seven rooms after her first — inside the spread law. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`open-lids-behind`](../../../../assets/props/open-lids-behind/prompt.md) — the processed prefix of the array
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_403 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Farmhouse larder: one run of shallow bins along a whitewashed wall, low vaulted ceiling, worn stone floor.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; At the run, one finger on the jar in the bin to her left, the other hand tipping pebbles into the current bin's jar.; Calm upward build: brows level.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — one pace inside by the shelf posts, both hands steadying a crate against his hip; Flustered scramble — knees bent, arms juggling.

[MODIFIERS] open-lids-behind: the bins left of Tya stand lid-up and done, the bins ahead still lidded

[DATA] A prior-row shelf labels three empty jars 1, 2, 3; the current-row shelf labels three empty jars 1, 3, 6. Gold light from the prior 3 and current-left 3 converges on the final 6.

[ODDITY] The prior row of empty glass jars hovers above the working row while two gold light arcs merge into the final answer jar.

[TONE] hushed wonder, theatrical: Cool dimness where the fading ghost jars' own faint glow is the room's only source; the air utterly still. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Recurse over every route right and down — the same cell is recomputed for every path that reaches it.)
```

## Recall probe (§15)
1. **Which room?** the farmhouse larder with a working row beneath a floating prior-row snapshot
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed small girl at one bin, an explorer steadying a crate by the posts
3. **What is impossible?** the prior row floating above the working row as two gold light arcs merge into the final jar
4. **What does it mean?** one rolling row: each slot adds its left neighbour, and already holds the row above

## Encoder notes
One anchor-grade rule fires: big-head (dp[j] += dp[j-1] over rolled rows). Not rolled-sheet — the row of answers is fully in frame as jars, which rolled-sheet forbids; O(1) is not what this keeps. The invariant-carrying structure is the 1-D rolling array, so pantry run rather than a tiled floor, with the grid implied by the row sweep. big-head is a state beacon, so Quest is cast beacon-free for the reaction — his personality default does not apply here (no magnifying glass, no open machine), he is cast for variety and a wide reaction. Tya's second big-head in the batch, seven rooms after her first — inside the spread law. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
