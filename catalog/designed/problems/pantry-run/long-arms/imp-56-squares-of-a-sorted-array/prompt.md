# Squares of a Sorted Array — memory room

> Easy · Binary Search / Reference problems · pattern: Two pointers from ends · O(n)
> Folder: `problems/pantry-run/long-arms/imp-56-squares-of-a-sorted-array/` · legacy plate: `memory-scenes/problems/binary-search/imp-56-squares-of-a-sorted-array.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums sorted in non-decreasing order, return an array of the squares of its values, also sorted in non-decreasing order.
- **Idea:** Larger absolute value squares to the right end of result.
- **Recipe:** Two pointers from ends; Larger absolute value squares to the right end of result
- **Tags:** two-pointers · **Shared code:** sort-call

## The turn (five words)
**Bigger absolute value goes last.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-56-squares-of-a-sorted-array",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "A pantry bin run of stones with a second empty output bench along the opposite wall, filled from its far end.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "tya",
    "action": "Tya compares the two input ends while H places the larger square into the rightmost empty output seat.",
    "face": "Stretched concentration: brows raised, lips pressed, head and eyes turned to the lifting hand, the other hand anchored, weight square."
  },
  "support": [],
  "cast": [
    "tya",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "one pace inside on the side wall, a bench slat balanced flat on his palm, gaze on the far seats",
    "face": "Dry appraisal broken open: brows shot up, both eyes wide, mouth fallen open, chin thrust at the self-filling seats, weight back on the heel."
  },
  "null_marker": null,
  "data": "The five input stones read -4, -1, 0, 3, 10. The output bench reads 0, 1, 9, 16, 100 in ascending order.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the output bench fills from its far seat backwards, the filled seats standing turned about behind the still-bare near ones"
    }
  ],
  "props": [
    {
      "id": "output-bench",
      "where": "the second bench along the opposite wall, its far seats already holding lifted stones, its near seats bare"
    }
  ],
  "turn": "Bigger absolute value goes last.",
  "oddity": "The bench's far seats keep filling themselves with swollen squared stones a breath before her hand arrives, the empty seats marching toward her.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden-hour wash raking in from beside the doorway, motes over the run, the bench's filled end lit brightest.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Square everything and sort the result — the two ends were already the extremes.",
  "probe": {
    "room": "the pantry stone run with an output bench along the opposite wall",
    "who": "a small girl with arms stretched the run's whole length, a hand on each end stone",
    "impossible": "the bench's far seats filling themselves with swollen stones just before her hand arrives",
    "means": "compare the two ends by size, take the larger, and write it into the output's last empty seat"
  },
  "notes": "Two pointers compare absolute values at the ends; the larger square fills the rightmost empty output cell. Exact input [-4,-1,0,3,10] yields [0,1,9,16,100]. 2 humans, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_382 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry bin run of stones with a second empty output bench along the opposite wall, filled from its far end.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by TYA] arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one hand flat on each end object; torso and legs canon; span wider than the figure is tall — Tya compares the two input ends while H places the larger square into the rightmost empty output seat.; Stretched concentration: brows raised.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — one pace inside on the side wall, a bench slat balanced flat on his palm, gaze on the far seats; Dry appraisal broken open: brows shot up.

[MODIFIERS] reversal: the output bench fills from its far seat backwards, the filled seats standing turned about behind the still-bare near ones · output-bench: the second bench along the opposite wall, its far seats already holding lifted stones, its near seats bare

[DATA] The five input stones read -4, -1, 0, 3, 10. The output bench reads 0, 1, 9, 16, 100 in ascending order.

[ODDITY] The bench's far seats keep filling themselves with swollen squared stones a breath before her hand arrives, the empty seats marching toward her.

[TONE] warm triumph, medium: Golden-hour wash raking in from beside the doorway, motes over the run, the bench's filled end lit brightest. Only H reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Square everything and sort the result — the two ends were already the extremes.)
```

## Recall probe (§15)
1. **Which room?** the pantry stone run with an output bench along the opposite wall
2. **Who is in it, doing what?** a small girl with arms stretched the run's whole length, a hand on each end stone
3. **What is impossible?** the bench's far seats filling themselves with swollen stones just before her hand arrives
4. **What does it mean?** compare the two ends by size, take the larger, and write it into the output's last empty seat

## Encoder notes
Two pointers compare absolute values at the ends; the larger square fills the rightmost empty output cell. Exact input [-4,-1,0,3,10] yields [0,1,9,16,100]. 2 humans, 1 DATA group.
