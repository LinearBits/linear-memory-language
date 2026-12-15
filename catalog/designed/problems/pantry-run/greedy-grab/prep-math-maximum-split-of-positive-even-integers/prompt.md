# Maximum Split of Positive Even Integers — memory room

> Easy · Math / Math · pattern: Greedy · O(√n)
> Folder: `problems/pantry-run/greedy-grab/prep-math-maximum-split-of-positive-even-integers/` · legacy plate: `memory-scenes/problems/math/even-split.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer finalSum, split it into the largest possible number of distinct positive even integers that add up to finalSum and return them in any order, or return an empty list if no such split exists.
- **Idea:** Greedily choose distinct positive even integers, then add the leftover sum to the largest choice.
- **Recipe:** If finalSum is odd, return empty; greedily take successive evens from 2 while they fit, then add the leftover to the last number.
- **Tags:** math, greedy · **Shared code:** prefix-sum

## The turn (five words)
**Take smallest evens, absorb leftover.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-maximum-split-of-positive-even-integers",
  "setting": "pantry-run",
  "kit": "greedy-grab",
  "settingLine": "A stone pantry holds three numbered sacks beside an even-sum proof board.",
  "anchor": {
    "owner": null,
    "beacon": "greedy-grab",
    "performer": "ben",
    "action": "A boy lifts the 6 sack while a detective checks that 2+4+6 reaches 12.",
    "face": "Decisive grab: brows high, eyes on the sack in hand, open grin, chest out, weight forward, free hand already reaching."
  },
  "support": [],
  "cast": [
    "ben",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "one pace in at the shelf's near end, one hand flat on the shelf edge, chin tucked toward the pouring pan",
    "face": "Dry appraisal broken: brows raised together, lids wide, mouth open, head drawn back, weight on the back heel, gaze on the weight pouring through the air"
  },
  "null_marker": null,
  "data": "Sacks labeled 2,4,6; board finalSum=12, 2+4+6=12, answer=[2,4,6].",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the sacks standing in a graded row, smallest nearest the door end, the gap where the six stood"
    },
    {
      "name": "running total or prefix accumulation",
      "where": "the wide balance pan holding everything taken so far, its beam visibly risen"
    }
  ],
  "props": [],
  "turn": "Take smallest evens, absorb leftover.",
  "oddity": "The leftover lump pours itself through the air into the sack in his hand, which swells, while the gap behind him seals shut.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden-hour wash raking from beside the doorway across the graded shelf, chaff motes drifting over the pan.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(√n)"
  },
  "trap": "Splitting into any distinct even numbers that happen to sum — only taking 2, 4, 6, … in order maximizes how many pieces you get.",
  "probe": {
    "room": "the stone pantry with three distinct even sacks",
    "who": "a big kid with the six-sack closed in one hand, a gap in the row",
    "impossible": "three separate even sacks exactly balancing the target twelve",
    "means": "take 2, 4, 6, … while the running sum still fits, then add whatever is left to the last piece taken"
  },
  "notes": "Published Example 1 is finalSum=12 with [2,4,6]. The former image centered on 16 and conflicted with that example."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`greedy-grab`](../../../../assets/beacons/greedy-grab/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_382 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A stone pantry holds three numbered sacks beside an even-sum proof board.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:greedy-grab performed by BEN] a graded horizontal row of objects (size or front position), one item already in one closed hand, a visible gap where it stood, the rest untouched — A boy lifts the 6 sack while a detective checks that 2+4+6 reaches 12.; Decisive grab: brows high, eyes on the sack in hand, open grin, chest out, weight forward, free hand already reaching.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — one pace in at the shelf's near end, one hand flat on the shelf edge, chin tucked toward the pouring pan; Dry appraisal broken: brows raised together, lids wide, mouth open, head drawn back, weight on the back heel, gaze on the weight pouring through the air

[MODIFIERS] sorting: the sacks standing in a graded row, smallest nearest the door end, the gap where the six stood · running total or prefix accumulation: the wide balance pan holding everything taken so far, its beam visibly risen

[DATA] Sacks labeled 2,4,6; board finalSum=12, 2+4+6=12, answer=[2,4,6].

[ODDITY] The leftover lump pours itself through the air into the sack in his hand, which swells, while the gap behind him seals shut.

[TONE] warm triumph, medium: Golden-hour wash raking from beside the doorway across the graded shelf, chaff motes drifting over the pan. Only H reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Splitting into any distinct even numbers that happen to sum — only taking 2, 4, 6, … in order maximizes how many pieces you get.)
```

## Recall probe (§15)
1. **Which room?** the stone pantry with three distinct even sacks
2. **Who is in it, doing what?** a big kid with the six-sack closed in one hand, a gap in the row
3. **What is impossible?** three separate even sacks exactly balancing the target twelve
4. **What does it mean?** take 2, 4, 6, … while the running sum still fits, then add whatever is left to the last piece taken

## Encoder notes
Published Example 1 is finalSum=12 with [2,4,6]. The former image centered on 16 and conflicted with that example.
