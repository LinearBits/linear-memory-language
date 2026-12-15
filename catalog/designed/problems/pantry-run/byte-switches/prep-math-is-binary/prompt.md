# Is power of two — memory room

> Easy · Math / Math · pattern: Single-bit check · O(1)
> Folder: `problems/pantry-run/byte-switches/prep-math-is-binary/` · legacy plate: `memory-scenes/problems/math/is-binary.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return true if n is a power of two (n = 2^k for some integer k ≥ 0), and false otherwise; 0 and negative numbers are never powers of two.
- **Idea:** At most one bit set means n&(n-1) is zero.
- **Recipe:** n>0 && n&(n-1)==0
- **Equation:** n = 2 ^ k
- **Tags:** math · **Shared code:** —

## The turn (five words)
**One bit set, nothing else.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-is-binary",
  "setting": "pantry-run",
  "kit": "byte-switches",
  "settingLine": "A wood-walled workshop has a plain eight-switch panel beside a power-of-two proof board.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "leo",
    "action": "A boy points along the eight-switch row while one lever stands up and seven lie down.",
    "face": "Methodical: brows level, lips pressed, one finger on the raised switch, arm along the row, eyes on that switch, head still."
  },
  "support": [],
  "cast": [
    "leo",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "two paces in on the side wall, both hands lifted from his coat, body turned to the closing lockers",
    "face": "Wonder tipping into alarm: brows high, lids wide, mouth open, head thrown back, weight on the heels, eyes on the lockers slamming together"
  },
  "null_marker": null,
  "data": "The board reads 8=00001000, 8 & 7=0, power of two=true; exactly one of eight switches is up.",
  "modifiers": [],
  "props": [],
  "turn": "One bit set, nothing else.",
  "oddity": "The eight-chip and seven-chip lockers swing shut against each other over his hand and empty themselves into the third locker, which stays bare.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of lamplight deep on the switch row, long shadows running back down the locker wall.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Looping to count the set bits when a single AND against n-1 already answers it — and forgetting the n > 0 guard.",
  "probe": {
    "room": "the workshop with one eight-switch panel and proof board",
    "who": "a small boy in huge glasses holding one raised toggle, the rest flat",
    "impossible": "only one of eight levers standing up while the bitwise AND with seven becomes zero",
    "means": "n > 0 and n & (n - 1) == 0 — clearing the lowest set bit leaves nothing when only one bit is set"
  },
  "notes": "Published Example 1 is n=8, output true. The old image did not show n or the answer. The problem id says is-binary, but its published statement defines power-of-two recognition; the new board spells that out."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_342 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A wood-walled workshop has a plain eight-switch panel beside a power-of-two proof board.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by LEO] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — A boy points along the eight-switch row while one lever stands up and seven lie down.; Methodical: brows level, lips pressed, one finger on the raised switch, arm along the row, eyes on that switch, head still.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — two paces in on the side wall, both hands lifted from his coat, body turned to the closing lockers; Wonder tipping into alarm: brows high, lids wide, mouth open, head thrown back, weight on the heels, eyes on the lockers slamming together

[DATA] The board reads 8=00001000, 8 & 7=0, power of two=true; exactly one of eight switches is up.

[ODDITY] The eight-chip and seven-chip lockers swing shut against each other over his hand and empty themselves into the third locker, which stays bare.

[TONE] quiet suspense, medium: One pool of lamplight deep on the switch row, long shadows running back down the locker wall. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Looping to count the set bits when a single AND against n-1 already answers it — and forgetting the n > 0 guard.)
```

## Recall probe (§15)
1. **Which room?** the workshop with one eight-switch panel and proof board
2. **Who is in it, doing what?** a small boy in huge glasses holding one raised toggle, the rest flat
3. **What is impossible?** only one of eight levers standing up while the bitwise AND with seven becomes zero
4. **What does it mean?** n > 0 and n & (n - 1) == 0 — clearing the lowest set bit leaves nothing when only one bit is set

## Encoder notes
Published Example 1 is n=8, output true. The old image did not show n or the answer. The problem id says is-binary, but its published statement defines power-of-two recognition; the new board spells that out.
