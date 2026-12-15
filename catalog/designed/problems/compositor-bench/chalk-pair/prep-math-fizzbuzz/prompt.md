# Fizzbuzz — memory room

> Medium · Math / Math · pattern: FizzBuzz conditional · O(n)
> Folder: `problems/compositor-bench/chalk-pair/prep-math-fizzbuzz/` · legacy plate: `memory-scenes/problems/math/fizzbuzz.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a positive integer n, return a list of n strings whose i-th entry (for i = 1..n) is "FizzBuzz" if i is divisible by both 3 and 5, "Fizz" if it is divisible only by 3, "Buzz" if it is divisible only by 5, and otherwise i written in decimal.
- **Idea:** Check %15 first, then %3, then %5.
- **Recipe:** 15 FizzBuzz; 3 Fizz; 5 Buzz; else the number
- **Tags:** math · **Shared code:** —

## The turn (five words)
**Fifteen must be tested first.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-fizzbuzz",
  "setting": "compositor-bench",
  "kit": "chalk-pair",
  "settingLine": "A print shop has one five-cell output board and two performers.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "bruno",
    "action": "The instructor points along the five finished cells while a tortoise marks the fifth as Buzz.",
    "face": "Transformation wonder: eyes and mouth round, brows high, both arms lifted, chalk mid-air at the board, weight on the toes."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "laying the finished word tiles onto the flat output tray one at a time, a trail of tile footprints behind him",
      "face": "Unbothered serenity: half-lidded eyes, tiny smile, deliberate hands setting each tile perfectly straight"
    }
  ],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "two paces in on the side wall, a chalk stub in his fist, body squared to the board",
    "face": "Shy wonder gone wide: brows up at the centre, lids wide, mouth open, chin drawn back, weight on his heels, eyes on the shoving fifteen"
  },
  "null_marker": null,
  "data": "The board reads n=5 and output [1,2,Fizz,4,Buzz].",
  "modifiers": [],
  "props": [],
  "turn": "Fifteen must be tested first.",
  "oddity": "The chalked fifteen climbs off the board and shoulders the three and the five back into the dust, taking the first test itself.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Warm even wash raking from beside the doorway, chalk dust hanging in the air, a tile tray toppling behind.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Testing %3 and %5 first, so every multiple of fifteen prints Fizz and FizzBuzz never appears.",
  "probe": {
    "room": "the print shop with a five-cell classification board",
    "who": "a big bearded man chalking an arrow from a slug pile to a word tile, a tortoise laying the finished tiles",
    "impossible": "the third number becoming Fizz and fifth becoming Buzz as the cells are filled",
    "means": "map each number by a closed-form rule, checking %15 before %3 and %5, else emit the number itself"
  },
  "notes": "Published Example 1 uses n=5 and output [1,2,Fizz,4,Buzz]. The previous cue had a stray 3/15 overlay and an inaccurate output line."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_361 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A print shop has one five-cell output board and two performers.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by BRUNO] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — The instructor points along the five finished cells while a tortoise marks the fifth as Buzz.; Transformation wonder: eyes and mouth round, brows high, both arms lifted, chalk mid-air at the board, weight on the toes.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — laying the finished word tiles onto the flat output tray one at a time, a trail of tile footprints behind him; Unbothered serenity: half-lidded eyes, tiny smile, deliberate hands setting each tile perfectly straight

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — two paces in on the side wall, a chalk stub in his fist, body squared to the board; Shy wonder gone wide: brows up at the centre, lids wide, mouth open, chin drawn back, weight on his heels, eyes on the shoving fifteen

[DATA] The board reads n=5 and output [1,2,Fizz,4,Buzz].

[ODDITY] The chalked fifteen climbs off the board and shoulders the three and the five back into the dust, taking the first test itself.

[TONE] comic chaos, theatrical: Warm even wash raking from beside the doorway, chalk dust hanging in the air, a tile tray toppling behind. Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Testing %3 and %5 first, so every multiple of fifteen prints Fizz and FizzBuzz never appears.)
```

## Recall probe (§15)
1. **Which room?** the print shop with a five-cell classification board
2. **Who is in it, doing what?** a big bearded man chalking an arrow from a slug pile to a word tile, a tortoise laying the finished tiles
3. **What is impossible?** the third number becoming Fizz and fifth becoming Buzz as the cells are filled
4. **What does it mean?** map each number by a closed-form rule, checking %15 before %3 and %5, else emit the number itself

## Encoder notes
Published Example 1 uses n=5 and output [1,2,Fizz,4,Buzz]. The previous cue had a stray 3/15 overlay and an inaccurate output line.
