# Power X of Y — memory room

> Easy · Math / Math · pattern: Binary exponentiation · O(log exp)
> Folder: `problems/pantry-run/byte-switches/prep-math-power-x-of-y/` · legacy plate: `memory-scenes/problems/math/power-x-y.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given integers base and exp, return base raised to the power exp as a 64-bit integer: 1 when exp is 0 (0^0 included) and 0 when exp is negative.
- **Idea:** Square the base each step; multiply in when the exponent bit is 1.
- **Recipe:** exp odd -> res*=base; base*=base; exp>>=1
- **Equation:** res *= base
- **Tags:** math · **Shared code:** —

## The turn (five words)
**bits pick which squares multiply**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-power-x-of-y",
  "setting": "pantry-run",
  "kit": "byte-switches",
  "settingLine": "A brass-and-wood powers workshop has one large exponentiation board.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "ness",
    "action": "A learner points between the selected squared-power blocks.",
    "face": "doubting lean: chin tucked, one eye narrowed to a slit, mouth pulled to one side, head turned to the swelling jug"
  },
  "support": [
    {
      "owner": null,
      "beacon": "chalk-pair",
      "performer": "leo",
      "doing": "at the chalkboard beside the bench: a 3 tile, chalk arrow, a 9 tile — the squaring each flip pays for",
      "face": "transformation wonder: eyes and mouth round, brows high, chalk held mid-air, weight up on the toes"
    }
  ],
  "cast": [
    "ness",
    "leo"
  ],
  "witness": null,
  "null_marker": null,
  "data": "base=2, exp=10, 2¹⁰=1024, 2²×2⁸=4×256.",
  "modifiers": [
    {
      "name": "running total",
      "where": "the graduated jug in her free hand, its fill climbing one step on every flip that lands"
    }
  ],
  "props": [],
  "turn": "bits pick which squares multiply",
  "oddity": "Each toggle she drops squares the jug in her other hand — the fill leaping to its own height times itself, the glass unchanged.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm low wash from a cellar lamp over the bench, damp air, even fill along the bins",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(log exp)"
  },
  "trap": "Multiply the base by itself once per unit of the exponent — the linear loop the halving replaces.",
  "probe": {
    "room": "the powers workshop with two selected power blocks",
    "who": "a teen detective flipping the lowest toggle, jug in her free hand, a boy chalking 3 into 9 beside her (Ness and Leo)",
    "impossible": "the selected squared powers joining into the exact exponent result",
    "means": "while exp: if exp is odd multiply the result by base; square the base; shift the exponent right"
  },
  "notes": "Published example 2^10 returns 1024. Previous scene showed only 3→9 and conflicted with the case."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Support beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_331 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A brass-and-wood powers workshop has one large exponentiation board.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by NESS] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — A learner points between the selected squared-power blocks.; doubting lean: chin tucked, one eye narrowed to a slit, mouth pulled to one side, head turned to the swelling jug

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by LEO] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — at the chalkboard beside the bench: a 3 tile, chalk arrow, a 9 tile — the squaring each flip pays for; transformation wonder: eyes and mouth round, brows high, chalk held mid-air, weight up on the toes

[MODIFIERS] running total: the graduated jug in her free hand, its fill climbing one step on every flip that lands

[DATA] base=2, exp=10, 2¹⁰=1024, 2²×2⁸=4×256.

[ODDITY] Each toggle she drops squares the jug in her other hand — the fill leaping to its own height times itself, the glass unchanged.

[TONE] steady craft, medium: warm low wash from a cellar lamp over the bench, damp air, even fill along the bins.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Multiply the base by itself once per unit of the exponent — the linear loop the halving replaces.)
```

## Recall probe (§15)
1. **Which room?** the powers workshop with two selected power blocks
2. **Who is in it, doing what?** a teen detective flipping the lowest toggle, jug in her free hand, a boy chalking 3 into 9 beside her (Ness and Leo)
3. **What is impossible?** the selected squared powers joining into the exact exponent result
4. **What does it mean?** while exp: if exp is odd multiply the result by base; square the base; shift the exponent right

## Encoder notes
Published example 2^10 returns 1024. Previous scene showed only 3→9 and conflicted with the case.
