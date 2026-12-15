# Factorial number — memory room

> Easy · Math / Math · pattern: Iterative factorial · O(n)
> Folder: `problems/pantry-run/chalk-pair/prep-math-factorial-number/` · legacy plate: `memory-scenes/problems/math/factorial-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n ≤ 20, return n!, the product of the integers 1 through n (with 0! = 1), or 0 when n is negative.
- **Idea:** Multiply 1..n into an accumulator.
- **Recipe:** result=1; for i=2..n result*=i
- **Tags:** math · **Shared code:** —

## The turn (five words)
**multiply everything into one accumulator**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-factorial-number",
  "setting": "pantry-run",
  "kit": "chalk-pair",
  "settingLine": "A pantry workshop has five numbered ingredient trays, one accumulator vessel, and a factorial board.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "bruno",
    "action": "The instructor points from the five factors on the board to the vessel marked 120.",
    "face": "Warm astonishment: brows high, closed smile broken open, chin up, chalk hand stopped mid-air, chest turned to the swelling heap."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Five factor trays read 1, 2, 3, 4, 5; the board reads 5! = 1 × 2 × 3 × 4 × 5 = 120; the vessel reads 120.",
  "modifiers": [
    {
      "name": "running total",
      "where": "a graduated vessel on the bin shelf, its level jumping a whole band as each multiplier weight goes in"
    }
  ],
  "props": [],
  "turn": "multiply everything into one accumulator",
  "oddity": "The chalked heap redraws itself larger under his own chalk each time he adds a weight, chalk dust falling up into the board.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dimness; the chalked heap on the slate is the room's own light source, flour dust turning slowly in it.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "the pantry workshop with five factor trays",
    "who": "a big bearded man chalking a transformation pair, chalk stopped mid-air",
    "impossible": "the five individual factors resolving into a vessel marked 120",
    "means": "start the accumulator at one and multiply in every i from 2 to n — the whole answer is one running product"
  },
  "notes": "Published Example 1 uses n=5 and output 120. Every factor and the result match across parent and expanded scenes."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_268 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry workshop has five numbered ingredient trays, one accumulator vessel, and a factorial board.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by BRUNO] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — The instructor points from the five factors on the board to the vessel marked 120.; Warm astonishment: brows high, closed smile broken open, chin up, chalk hand stopped mid-air, chest turned to the swelling heap.

[MODIFIERS] running total: a graduated vessel on the bin shelf, its level jumping a whole band as each multiplier weight goes in

[DATA] Five factor trays read 1, 2, 3, 4, 5; the board reads 5! = 1 × 2 × 3 × 4 × 5 = 120; the vessel reads 120.

[ODDITY] The chalked heap redraws itself larger under his own chalk each time he adds a weight, chalk dust falling up into the board.

[TONE] hushed wonder, theatrical: Cool dimness; the chalked heap on the slate is the room's own light source, flour dust turning slowly in it. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the pantry workshop with five factor trays
2. **Who is in it, doing what?** a big bearded man chalking a transformation pair, chalk stopped mid-air
3. **What is impossible?** the five individual factors resolving into a vessel marked 120
4. **What does it mean?** start the accumulator at one and multiply in every i from 2 to n — the whole answer is one running product

## Encoder notes
Published Example 1 uses n=5 and output 120. Every factor and the result match across parent and expanded scenes.
