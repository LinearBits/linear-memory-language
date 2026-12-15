# Hamming distance — memory room

> Easy · Math / Math · pattern: XOR + popcount · O(1)
> Folder: `problems/pantry-run/byte-switches/prep-math-hamming-distance/` · legacy plate: `memory-scenes/problems/math/hamming-distance.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two non-negative integers x and y, return their Hamming distance: the number of bit positions at which the binary representations of x and y differ.
- **Idea:** x^y highlights the differing bits; count them.
- **Recipe:** xor=x^y; popcount via xor&=xor-1
- **Equation:** xor = x ^ y
- **Tags:** math · **Shared code:** —

## The turn (five words)
**Differing bits are the distance.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-hamming-distance",
  "setting": "pantry-run",
  "kit": "byte-switches",
  "settingLine": "A brick workshop has one large three-row binary comparison board.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "tya",
    "action": "A girl points to the two highlighted unequal bit columns while a detective watches.",
    "face": "Methodical: brows level, lips pressed, index finger on one switch, arm straight along the row, eyes on that switch, head still."
  },
  "support": [],
  "cast": [
    "tya",
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "mid-depth beside the cubby wall, one hand on a cubby edge, body squared to the toggle row",
    "face": "Hunting suspicion broken open: brows lifted hard, one eye wide, mouth open, chin forward, weight on the front foot, gaze on the vanishing toggles"
  },
  "null_marker": null,
  "data": "The board reads x=001, y=100, xor=101, distance=2; only left and right columns are marked different.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "a small graduated cup in Tya's free hand, two chips deep — the popcount so far"
    }
  ],
  "props": [],
  "turn": "Differing bits are the distance.",
  "oddity": "Each matching pair of toggles fuses and drops off the wall, vanishing before it lands; only the two mismatched toggles stay standing.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash raking from beside the doorway across the cubby wall, brick dust settling through it.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Comparing the two numbers digit by digit in decimal — only the XOR shows which bits actually differ.",
  "probe": {
    "room": "the brick workshop with a three-row bit comparison board",
    "who": "a small girl with a fingertip on one toggle, a graduated cup in her free hand",
    "impossible": "only two columns of aligned bits lighting when the numbers differ",
    "means": "xor = x ^ y, then count the set bits by clearing the lowest one each round"
  },
  "notes": "Published Example 1 is x=1, y=4, Hamming distance 2. Zero padding to three bits makes the two mismatches visible."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_353 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A brick workshop has one large three-row binary comparison board.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by TYA] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — A girl points to the two highlighted unequal bit columns while a detective watches.; Methodical: brows level, lips pressed, index finger on one switch, arm straight along the row, eyes on that switch, head still.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — mid-depth beside the cubby wall, one hand on a cubby edge, body squared to the toggle row; Hunting suspicion broken open: brows lifted hard, one eye wide, mouth open, chin forward, weight on the front foot, gaze on the vanishing toggles

[MODIFIERS] running total or prefix accumulation: a small graduated cup in Tya's free hand, two chips deep — the popcount so far

[DATA] The board reads x=001, y=100, xor=101, distance=2; only left and right columns are marked different.

[ODDITY] Each matching pair of toggles fuses and drops off the wall, vanishing before it lands; only the two mismatched toggles stay standing.

[TONE] steady craft, subtle: Warm even wash raking from beside the doorway across the cubby wall, brick dust settling through it. Only NESS reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Comparing the two numbers digit by digit in decimal — only the XOR shows which bits actually differ.)
```

## Recall probe (§15)
1. **Which room?** the brick workshop with a three-row bit comparison board
2. **Who is in it, doing what?** a small girl with a fingertip on one toggle, a graduated cup in her free hand
3. **What is impossible?** only two columns of aligned bits lighting when the numbers differ
4. **What does it mean?** xor = x ^ y, then count the set bits by clearing the lowest one each round

## Encoder notes
Published Example 1 is x=1, y=4, Hamming distance 2. Zero padding to three bits makes the two mismatches visible.
