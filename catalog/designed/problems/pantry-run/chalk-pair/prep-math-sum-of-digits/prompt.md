# Sum of digits — memory room

> Easy · Math / Math · pattern: Digit sum · O(log n)
> Folder: `problems/pantry-run/chalk-pair/prep-math-sum-of-digits/` · legacy plate: `memory-scenes/problems/math/sum-digits.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return the sum of its decimal digits, ignoring the sign (for example 12345 → 15 and −908 → 9 + 0 + 8 = 17).
- **Idea:** Strip digits one at a time with %10 and /10.
- **Recipe:** n=|n|; sum=0; while n>0 { sum+=n%10; n/=10 }
- **Equation:** n = |n|
- **Tags:** math · **Shared code:** prefix-sum

## The turn (five words)
**each digit drops, sum rises**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-sum-of-digits",
  "setting": "pantry-run",
  "kit": "chalk-pair",
  "settingLine": "A warm pantry classroom has one five-digit tile line and sum bowl.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "tya",
    "action": "A learner moves the 1 tile toward the sum bowl.",
    "face": "shock: o-mouth, round eyes, whole body twisted toward the tiles pouring into her cup, chalk stalled"
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "n=12345; digit sum 1+2+3+4+5=15.",
  "modifiers": [
    {
      "name": "running total",
      "where": "the graduated cup in her free hand, the fill rising one step for every tile that leaves the run"
    }
  ],
  "props": [],
  "turn": "each digit drops, sum rises",
  "oddity": "The tiles peel out of the bins one after another and pour into her cup, each emptied bin folding flat behind them.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dim larder, the cup's fill the only glowing thing, deep in the room, air completely still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Print the number as text and add up its characters — a string pass where two operators would do.",
  "probe": {
    "room": "the pantry classroom with five digits above the bowl",
    "who": "a small girl up on her toes chalking a digit row into a single 9, cup in her free hand (Tya, as cast)",
    "impossible": "each digit peeling off the input and gathering into one total",
    "means": "while n: total += n % 10; n //= 10 — strip the last digit, then shorten the number"
  },
  "notes": "Published example 12345 returns 15. Former room showed 234→9 instead."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_276 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A warm pantry classroom has one five-digit tile line and sum bowl.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by TYA] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — A learner moves the 1 tile toward the sum bowl.; shock: o-mouth, round eyes, whole body twisted toward the tiles pouring into her cup, chalk stalled

[MODIFIERS] running total: the graduated cup in her free hand, the fill rising one step for every tile that leaves the run

[DATA] n=12345; digit sum 1+2+3+4+5=15.

[ODDITY] The tiles peel out of the bins one after another and pour into her cup, each emptied bin folding flat behind them.

[TONE] hushed wonder, theatrical: cool dim larder, the cup's fill the only glowing thing, deep in the room, air completely still. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Print the number as text and add up its characters — a string pass where two operators would do.)
```

## Recall probe (§15)
1. **Which room?** the pantry classroom with five digits above the bowl
2. **Who is in it, doing what?** a small girl up on her toes chalking a digit row into a single 9, cup in her free hand (Tya, as cast)
3. **What is impossible?** each digit peeling off the input and gathering into one total
4. **What does it mean?** while n: total += n % 10; n //= 10 — strip the last digit, then shorten the number

## Encoder notes
Published example 12345 returns 15. Former room showed 234→9 instead.
