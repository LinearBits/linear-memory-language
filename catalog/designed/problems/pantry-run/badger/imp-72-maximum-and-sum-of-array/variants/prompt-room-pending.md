# Maximum AND Sum of Array — memory room

> Hard · Dynamic Programming / Reference problems · pattern: Bitmask DP (base-3 state) · O(slots · 3^slots)
> Folder: `problems/pantry-run/badger/imp-72-maximum-and-sum-of-array/` · legacy plate: `memory-scenes/problems/dynamic-programming/maximum-and-sum-of-array.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums and an integer numSlots with 2 · numSlots ≥ nums.length, place every number into one of the slots numbered 1 to numSlots so that no slot holds more than two numbers, and return the maximum possible sum of (number AND its slot number).
- **Idea:** Assign each num to a slot (max 2 per slot); track state in base-3.
- **Recipe:** Bitmask DP (base-3 state); Assign each num to a slot (max 2 per slot); track state in base-3
- **Tags:** dynamic-programming, bitmask · **Shared code:** running-best, memo-hit

## The turn (five words)
**Different paths, identical packed state.**

## Room spec (grammar v2.17)
```json
{
  "id": "imp-72-maximum-and-sum-of-array",
  "grammar": "v2.17",
  "setting": "pantry-run",
  "kit": "badger",
  "settingLine": "Blue-stone slot cellar: three paired bins, memo shelf, eight-switch board and branching tunnels.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Badger mines a branch as six numbered ingots fill three paired bins.",
    "face": "Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight on the front paw."
  },
  "support": [
    {
      "owner": null,
      "beacon": "big-head",
      "performer": "ness",
      "doing": "Top-down Ness with a whole cranium at least 1.5x canonical width and 1.3x crown-to-chin height over a visible pencil-thin body, touching cached jar 9",
      "face": "Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted toward the cached answer; one finger already resting on it."
    },
    {
      "owner": null,
      "beacon": "byte-switches",
      "performer": "prof-quest",
      "doing": "operating one lever in the horizontal row of eight bit switches",
      "face": "Flustered scramble — knees bent, arms juggling, mouth open, goggles and eyes turned to the already-finished chamber, weight forward"
    }
  ],
  "cast": [
    "ness",
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Slot 1 pairs 1,4 for score 1; slot 2 pairs 2,6 for score 4; slot 3 pairs 3,5 for score 4. One cached jar reads 9.",
  "modifiers": [],
  "props": [
    {
      "id": "memo-jars-on-the-works",
      "where": "one bright cached answer jar 9 and a few quiet empty jars on Ness’s side shelf"
    }
  ],
  "turn": "Different paths, identical packed state.",
  "oddity": "Six ingots pair off; three score medallions 1,4,4 light as one memo jar glows 9.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "One cool memo-jar glow keys the slots; edge fires stay ambient behind the cast.",
    "deepSource": false
  },
  "probe": {
    "room": "the blue stone cellar with three paired ingot slots, a memo shelf and branching tunnels",
    "who": "Badger mines a branch, Ness holds the cached nine, and Quest operates eight bit switches",
    "impossible": "six ingots split into three pairs while score medallions 1,4,4 feed one remembered nine",
    "means": "enumerate legal slot choices, score each number AND slot, and memoize by packed occupancies of zero, one or two per slot"
  },
  "notes": "The designated Go reference recursively assigns nums [1,2,3,4,5,6] to three slots, each at most twice, and memoizes by state. Each slot occupancy 0,1,2 lives in a two-bit field; idx is determined by the sum of occupancies, so state alone keys the suffix. The depicted pairs (1,4),(2,6),(3,5) contribute (1&1)+(4&1)=1, (2&2)+(6&2)=4, (3&3)+(5&3)=4, totaling 9. Quest’s exactly eight-toggle board is the canonical bit-manipulation beacon; the occupied state uses three two-bit fields and the remaining two switches are spare, not extra slots. Catalog exact worst-case time O(slots · 3^slots), space O(3^slots); multiplying distant flame fronts and smoke carry the generic exponential family O(2ⁿ), not a base-two claim. Hard neutral rug has three stripes. Five small stone/bin/rug/floor textures remain subordinate. Ness’s entire memoization head is enlarged in width and height, not hair alone; packed state is a one-dimensional map key, so no dimension clone appears.",
  "danger": {
    "complexity": "O(slots · 3^slots)",
    "family": "O(2ⁿ)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "branched side-stone wall crack"
    },
    {
      "surface": "furniture",
      "detail": "chipped slot-three bin lip",
      "nearCue": true
    },
    {
      "surface": "architecture",
      "detail": "small chipped tunnel stone"
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "ground",
      "detail": "dark threshold floor scuff"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor owner: [BADGER](../../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [NESS](../../../../../memory-language/characters/ness/ness.md)
- Support beacon: [`byte-switches`](../../../../../assets/beacons/byte-switches/prompt.md) performed by [PROF. QUEST](../../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`memo-jars-on-the-works`](../../../../../assets/props/memo-jars-on-the-works/prompt.md) — memo lookup before the recursive call; the table keyed by the call's argument
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 3 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(slots · 3^slots) (worst-case); family O(2ⁿ)

## Render prompt — paste-ready (§12 order)

_473 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Blue-stone slot cellar: three paired bins, memo shelf, eight-switch board and branching tunnels.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Badger mines a branch as six numbered ingots fill three paired bins.; Determination — brows down and in, lids narrowed, lower lip out over a set jaw, head low, weight on the front paw.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by NESS] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Top-down Ness with a whole cranium at least 1.5x canonical width and 1.3x crown-to-chin height over a visible pencil-thin body, touching cached jar 9; Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted toward the cached answer; one finger already resting on it.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by PROF. QUEST] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — operating one lever in the horizontal row of eight bit switches; Flustered scramble — knees bent, arms juggling, mouth open, goggles and eyes turned to the already-finished chamber, weight forward

[MODIFIERS] memo-jars-on-the-works: one bright cached answer jar 9 and a few quiet empty jars on Ness’s side shelf

[DATA] Slot 1 pairs 1,4 for score 1; slot 2 pairs 2,6 for score 4; slot 3 pairs 3,5 for score 4. One cached jar reads 9.

[ODDITY] Six ingots pair off; three score medallions 1,4,4 light as one memo jar glows 9.

[TONE] hushed wonder, theatrical: One cool memo-jar glow keys the slots; edge fires stay ambient behind the cast. Preserve each authored expression: BADGER: lids narrowed, lower lip out over a set jaw; NESS: lids half-lowered, small closed smile; PROF. QUEST: mouth open, goggles and eyes turned to the already-finished chamber.

[RUG] undyed neutral wool rug with 3 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Red firelight and rapidly multiplying flame fronts at separate room edges, with smoke closing the visible exits. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] branched side-stone wall crack; chipped slot-three bin lip; small chipped tunnel stone; frayed near rug corner; dark threshold floor scuff.
```

## Recall probe (§15)
1. **Which room?** the blue stone cellar with three paired ingot slots, a memo shelf and branching tunnels
2. **Who is in it, doing what?** Badger mines a branch, Ness holds the cached nine, and Quest operates eight bit switches
3. **What is impossible?** six ingots split into three pairs while score medallions 1,4,4 feed one remembered nine
4. **What does it mean?** enumerate legal slot choices, score each number AND slot, and memoize by packed occupancies of zero, one or two per slot

## Encoder notes
The designated Go reference recursively assigns nums [1,2,3,4,5,6] to three slots, each at most twice, and memoizes by state. Each slot occupancy 0,1,2 lives in a two-bit field; idx is determined by the sum of occupancies, so state alone keys the suffix. The depicted pairs (1,4),(2,6),(3,5) contribute (1&1)+(4&1)=1, (2&2)+(6&2)=4, (3&3)+(5&3)=4, totaling 9. Quest’s exactly eight-toggle board is the canonical bit-manipulation beacon; the occupied state uses three two-bit fields and the remaining two switches are spare, not extra slots. Catalog exact worst-case time O(slots · 3^slots), space O(3^slots); multiplying distant flame fronts and smoke carry the generic exponential family O(2ⁿ), not a base-two claim. Hard neutral rug has three stripes. Five small stone/bin/rug/floor textures remain subordinate. Ness’s entire memoization head is enlarged in width and height, not hair alone; packed state is a one-dimensional map key, so no dimension clone appears.
