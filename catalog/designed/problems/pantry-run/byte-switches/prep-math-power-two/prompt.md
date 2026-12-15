# Power of two — memory room

> Easy · Math / Math · pattern: Bit trick power of two · O(1)
> Folder: `problems/pantry-run/byte-switches/prep-math-power-two/` · legacy plate: `memory-scenes/problems/math/power-two.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return true if n is a power of two (n = 2^k for some integer k ≥ 0), and false otherwise.
- **Idea:** n & (n-1) clears the lowest set bit, leaving zero only when n had a single set bit.
- **Recipe:** n>0 && n&(n-1)==0
- **Equation:** n = 2 ^ k
- **Tags:** math · **Shared code:** —

## The turn (five words)
**one switch alone means power**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-power-two",
  "setting": "pantry-run",
  "kit": "byte-switches",
  "settingLine": "A wooden classroom has one binary proof board and five digit tiles.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "h",
    "action": "A learner points to the single lit bit and the zero AND result.",
    "face": "measured double-take: brows up, mouth closed, chin lifted, head and chest turned to the flipping row, hand paused"
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "n=16, binary 10000₂, 16&15=0, true.",
  "modifiers": [],
  "props": [],
  "turn": "one switch alone means power",
  "oddity": "Under his finger the one raised toggle drops, the three below snap up, and both rows fold into each other and go dark.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "hard raking light along the switch row, dust jumping off the wall, one bright band at the toggles",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Halve the number in a loop and check the remainder each time — the whole loop one AND replaces.",
  "probe": {
    "room": "the wooden classroom with the binary proof board",
    "who": "a tall man in a navy shirt, finger on the one raised toggle, arm along the row (H, as cast)",
    "impossible": "one lit bit proving the positive number is a power of two",
    "means": "n > 0 and n & (n-1) == 0 — subtracting one flips the lone set bit and everything under it, so the AND clears"
  },
  "notes": "Published example n=16 is true. Previous room had unlabeled switches and no checkable input."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_250 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A wooden classroom has one binary proof board and five digit tiles.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:byte-switches performed by H] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — A learner points to the single lit bit and the zero AND result.; measured double-take: brows up, mouth closed, chin lifted, head and chest turned to the flipping row, hand paused

[DATA] n=16, binary 10000₂, 16&15=0, true.

[ODDITY] Under his finger the one raised toggle drops, the three below snap up, and both rows fold into each other and go dark.

[TONE] comic chaos, theatrical: hard raking light along the switch row, dust jumping off the wall, one bright band at the toggles.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Halve the number in a loop and check the remainder each time — the whole loop one AND replaces.)
```

## Recall probe (§15)
1. **Which room?** the wooden classroom with the binary proof board
2. **Who is in it, doing what?** a tall man in a navy shirt, finger on the one raised toggle, arm along the row (H, as cast)
3. **What is impossible?** one lit bit proving the positive number is a power of two
4. **What does it mean?** n > 0 and n & (n-1) == 0 — subtracting one flips the lone set bit and everything under it, so the AND clears

## Encoder notes
Published example n=16 is true. Previous room had unlabeled switches and no checkable input.
