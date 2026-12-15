# Equal Sum Arrays with Minimum Number of Operations — memory room

> Medium · Sorting / Sorting · pattern: Greedy Contribution Counting · O(n+m)
> Folder: `problems/pantry-run/greedy-grab/prep-sorting-equal-sum-arrays-with-minimum-number-of-operations/` · legacy plate: `memory-scenes/problems/sorting/prep-sorting-equal-sum-arrays-with-minimum-number-of-operations.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two arrays nums1 and nums2 of dice values 1–6, where one operation changes any single value in either array to any value from 1 to 6, return the minimum number of operations that makes the two sums equal, or -1 if that is impossible.
- **Idea:** Answer `-1` when one array's smallest possible sum (its length) exceeds the other's largest (`6 ×` its length); otherwise bucket each die's best gain and spend gains from 5 down.
- **Recipe:** check length feasibility; compute the sum gap; collect every element’s maximum possible gain; consume gains from largest to smallest until the gap closes
- **Tags:** sorting, greedy · **Shared code:** sort-call

## The turn (five words)
**Spend the biggest gains first.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-sorting-equal-sum-arrays-with-minimum-number-of-operations",
  "setting": "pantry-run",
  "kit": "greedy-grab",
  "settingLine": "Vaulted stone larder: one long run of identical bins, a pigeonhole gain-rack and a brass balance scale below.",
  "anchor": {
    "owner": null,
    "beacon": "greedy-grab",
    "performer": "bruno",
    "action": "Bruno takes the two largest available gain-five sacks, then a gain-one change; the eleven-point gap reaches zero after three operations.",
    "face": "Decisive grab — brows high and relaxed, eyes on the sack in his closed hand, open grin, chest out, weight forward."
  },
  "support": [],
  "cast": [
    "bruno",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "standing mid-depth beside the balance scale, a tally slate held against her hip",
    "face": "Shock — O-mouth, round eyes, whole body twisted toward the sack draining itself into the pan"
  },
  "null_marker": null,
  "data": "Upper [1,2,3,4,5,6] sums to 21; lower [1,1,2,2,2,2] sums to 10. Two lower 1→6 changes gain 5 each and one lower 2→3 gains 1, closing the gap 11 in three operations.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "identical sacks stacked inside each gain compartment — the taller stack, the more elements offer that gain"
    },
    {
      "name": "sorting",
      "where": "the rack's compartments graded largest gain to smallest along the wall, so his hand starts at the big end"
    }
  ],
  "props": [
    {
      "id": "pigeonhole-bucket-rack",
      "where": "the gain-rack beside the bins, one compartment per possible gain, sacks stacked in each"
    },
    {
      "id": "lidded-run-ahead",
      "where": "the bins past the scale still lidded — the run stops the instant the gap closes"
    }
  ],
  "turn": "Spend the biggest gains first.",
  "oddity": "The sack in his closed hand drains itself into the scale's pan and the pointer leaps five notches before he can lower it.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Warm golden wash from the larder door, dust motes hanging over the rack, air still and dry.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n+m)"
  },
  "trap": "Simulate one change at a time and re-sum both arrays after every operation, instead of counting each element's best gain into buckets.",
  "probe": {
    "room": "the stone larder — a bin run, a pigeonhole gain-rack and a balance scale",
    "who": "a big bald man closing his hand on the largest gain-sack, a gap left in the rack",
    "impossible": "the sack drains itself into the pan and the pointer jumps five notches on its own",
    "means": "bucket every element's maximum gain, then spend the biggest gains until the sum gap closes"
  },
  "notes": "Reference solution: feasibility check, sum gap, contrib buckets indexed by gain, consume largest gains first. One anchor-grade rule fires (greedy-grab, §4 rule 1) — bucketing is the pigeonhole prop and counting is a modifier, no owner technique present (no DFS/BFS/strings). greedy-grab is a state beacon, so Bruno keeps the grab face and the reaction falls to a cast witness (Tya, §8a rule 2). Bruno cast for frame and heavy DATA; Tya for fast shock read; neither stars an adjacent room. Element count 5."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`greedy-grab`](../../../../assets/beacons/greedy-grab/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`pigeonhole-bucket-rack`](../../../../assets/props/pigeonhole-bucket-rack/prompt.md) — index-by-value: bucket sort, counting sort, top-k by frequency buckets
- Prop: [`lidded-run-ahead`](../../../../assets/props/lidded-run-ahead/prompt.md) — early return / break once found
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_409 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Vaulted stone larder: one long run of identical bins, a pigeonhole gain-rack and a brass balance scale below.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:greedy-grab performed by BRUNO] a graded horizontal row of objects (size or front position), one item already in one closed hand, a visible gap where it stood, the rest untouched — Bruno takes the two largest available gain-five sacks, then a gain-one change; the eleven-point gap reaches zero after three operations.; Decisive grab — brows high and relaxed, eyes on the sack in his closed hand.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — standing mid-depth beside the balance scale, a tally slate held against her hip; Shock — O-mouth, round eyes.

[MODIFIERS] frequency counting: identical sacks stacked inside each gain compartment — the taller stack, the more elements offer that gain · sorting: the rack's compartments graded largest gain to smallest along the wall, so his hand starts at the big end · pigeonhole-bucket-rack: the gain-rack beside the bins, one compartment per possible gain, sacks stacked in each · lidded-run-ahead: the bins past the scale still lidded — the run stops the instant the gap closes

[DATA] Upper [1,2,3,4,5,6] sums to 21; lower [1,1,2,2,2,2] sums to 10. Two lower 1→6 changes gain 5 each and one lower 2→3 gains 1, closing the gap 11 in three operations.

[ODDITY] The sack in his closed hand drains itself into the scale's pan and the pointer leaps five notches before he can lower it.

[TONE] warm triumph, medium: Warm golden wash from the larder door, dust motes hanging over the rack, air still and dry. Only TYA reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Simulate one change at a time and re-sum both arrays after every operation, instead of counting each element's best gain into buckets.)
```

## Recall probe (§15)
1. **Which room?** the stone larder — a bin run, a pigeonhole gain-rack and a balance scale
2. **Who is in it, doing what?** a big bald man closing his hand on the largest gain-sack, a gap left in the rack
3. **What is impossible?** the sack drains itself into the pan and the pointer jumps five notches on its own
4. **What does it mean?** bucket every element's maximum gain, then spend the biggest gains until the sum gap closes

## Encoder notes
Reference solution: feasibility check, sum gap, contrib buckets indexed by gain, consume largest gains first. One anchor-grade rule fires (greedy-grab, §4 rule 1) — bucketing is the pigeonhole prop and counting is a modifier, no owner technique present (no DFS/BFS/strings). greedy-grab is a state beacon, so Bruno keeps the grab face and the reaction falls to a cast witness (Tya, §8a rule 2). Bruno cast for frame and heavy DATA; Tya for fast shock read; neither stars an adjacent room. Element count 5.
