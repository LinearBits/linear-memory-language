# Count set bits in number — memory room

> Easy · Math / Math · pattern: Brian Kernighan bit count · O(bits set)
> Folder: `problems/pantry-run/byte-switches/prep-math-count-set-bits-in-number/` · legacy plate: `memory-scenes/problems/math/count-set-bits.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return the number of 1 bits in its binary representation; a negative n is counted in its 64-bit two's-complement form (so -1 has 64).
- **Idea:** n & (n-1) drops the lowest 1 each iteration.
- **Recipe:** count=0; while n!=0 { n&=n-1; count++ }
- **Tags:** math · **Shared code:** —

## The turn (five words)
**n and n-1 drops lowest**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-count-set-bits-in-number",
  "setting": "pantry-run",
  "kit": "byte-switches",
  "settingLine": "A boiler-room workshop has one eight-switch panel, a binary board, and one tally jar.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "leo",
    "action": "A boy with glasses points at the three lit switches in the eight-position row.",
    "face": "Methodical: brows level, lips pressed, index finger on one lever, arm along the row, eyes on that lever, head still."
  },
  "support": [],
  "cast": [
    "leo",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "mid-depth by the shelf, coat hem swinging, both hands held away from the jar",
    "face": "Eureka wonder: eyes and mouth round, brows high, arms lifted, body turned to the jar filling itself."
  },
  "null_marker": null,
  "data": "The panel reads 0 0 0 0 1 1 0 1, the board shows 13 = 00001101 and set bits = 3, and the jar holds three pebbles.",
  "modifiers": [
    {
      "name": "running total",
      "where": "the tally jar on the shelf, one pebble per lever already dropped, its level the count so far"
    }
  ],
  "props": [],
  "turn": "n and n-1 drops lowest",
  "oddity": "The tally jar on the shelf gains one pebble out of nowhere each time a lever falls, though no hand ever goes near it.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash from a caged bulb, boiler pipes behind, the light steady all along the lever row.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(bits set)"
  },
  "trap": "Shift a mask through all sixty-four positions — you pay for every zero as well.",
  "probe": {
    "room": "the boiler-room workshop with an eight-switch panel",
    "who": "a boy in huge glasses with one finger on the lowest raised lever",
    "impossible": "only the three one-bit switches lighting up as the tally jar reaches three",
    "means": "n &= n - 1 clears the lowest set bit; count the iterations, so you pay only for the ones"
  },
  "notes": "Published Example 1 is n=13, binary 1101, with three set bits. The display pads to eight positions for the byte-switches mnemonic but preserves the same value."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_338 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A boiler-room workshop has one eight-switch panel, a binary board, and one tally jar.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by LEO] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — A boy with glasses points at the three lit switches in the eight-position row.; Methodical: brows level, lips pressed, index finger on one lever, arm along the row, eyes on that lever, head still.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — mid-depth by the shelf, coat hem swinging, both hands held away from the jar; Eureka wonder: eyes and mouth round, brows high, arms lifted, body turned to the jar filling itself.

[MODIFIERS] running total: the tally jar on the shelf, one pebble per lever already dropped, its level the count so far

[DATA] The panel reads 0 0 0 0 1 1 0 1, the board shows 13 = 00001101 and set bits = 3, and the jar holds three pebbles.

[ODDITY] The tally jar on the shelf gains one pebble out of nowhere each time a lever falls, though no hand ever goes near it.

[TONE] steady craft, medium: Warm even wash from a caged bulb, boiler pipes behind, the light steady all along the lever row. Only DEX reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Shift a mask through all sixty-four positions — you pay for every zero as well.)
```

## Recall probe (§15)
1. **Which room?** the boiler-room workshop with an eight-switch panel
2. **Who is in it, doing what?** a boy in huge glasses with one finger on the lowest raised lever
3. **What is impossible?** only the three one-bit switches lighting up as the tally jar reaches three
4. **What does it mean?** n &= n - 1 clears the lowest set bit; count the iterations, so you pay only for the ones

## Encoder notes
Published Example 1 is n=13, binary 1101, with three set bits. The display pads to eight positions for the byte-switches mnemonic but preserves the same value.
