# Is odd number — memory room

> Easy · Math / Math · pattern: Parity bit test · O(1)
> Folder: `problems/pantry-run/byte-switches/prep-math-is-odd-number/` · legacy plate: `memory-scenes/problems/math/odd-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, which may be negative, return true if n is odd and false if it is even.
- **Idea:** Lowest bit set means the number is odd.
- **Recipe:** return n&1 == 1
- **Tags:** math · **Shared code:** —

## The turn (five words)
**Only the last bit matters.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-is-odd-number",
  "setting": "pantry-run",
  "kit": "byte-switches",
  "settingLine": "A brick investigation workshop holds a plain eight-switch panel beside a parity proof board.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "h",
    "action": "A detective gestures across five down and three up levers as the adjacent board gives the parity result.",
    "face": "Methodical: brows level, lips pressed, finger on the end switch, the long arm along the row, eyes on that switch, head still."
  },
  "support": [],
  "cast": [
    "h",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "one pace in beside the counter, both hands on the bin rim, body twisted up toward the floating walnut",
    "face": "Quick shock: brows shot up, round O-mouth, eyes wide, head snapped back, weight on the back foot, gaze on the floating walnut"
  },
  "null_marker": null,
  "data": "The board reads 7=00000111, 7 & 1=1, odd=true; exactly eight switches show five down then three up.",
  "modifiers": [
    {
      "name": "partitioning",
      "where": "a small wooden divider across the bin, paired walnuts on one side, the single leftover on the other"
    }
  ],
  "props": [],
  "turn": "Only the last bit matters.",
  "oddity": "The three pairs have fused into smooth blank spheres, while the leftover walnut floats a hand above the bin, tugging his toggle upright.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash raking from beside the doorway across the counter, flour dust drifting in it.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Testing n % 2 == 1, which is false for negative odd numbers wherever the remainder keeps the sign — the low bit never lies.",
  "probe": {
    "room": "the brick investigation workshop with one eight-switch panel",
    "who": "the tallest man in the cast, one finger under the row's end toggle",
    "impossible": "the rightmost raised lever alone deciding whether the number is odd",
    "means": "n & 1 — the lowest bit alone decides parity"
  },
  "notes": "Published Example 1 uses n=7 and output true. An intermediate render had nine levers, conflicting with the eight-bit display; the approved parent and expansion have exactly eight."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_380 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A brick investigation workshop holds a plain eight-switch panel beside a parity proof board.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:byte-switches performed by H] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — A detective gestures across five down and three up levers as the adjacent board gives the parity result.; Methodical: brows level, lips pressed, finger on the end switch, the long arm along the row, eyes on that switch, head still.

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — one pace in beside the counter, both hands on the bin rim, body twisted up toward the floating walnut; Quick shock: brows shot up, round O-mouth, eyes wide, head snapped back, weight on the back foot, gaze on the floating walnut

[MODIFIERS] partitioning: a small wooden divider across the bin, paired walnuts on one side, the single leftover on the other

[DATA] The board reads 7=00000111, 7 & 1=1, odd=true; exactly eight switches show five down then three up.

[ODDITY] The three pairs have fused into smooth blank spheres, while the leftover walnut floats a hand above the bin, tugging his toggle upright.

[TONE] steady craft, medium: Warm even wash raking from beside the doorway across the counter, flour dust drifting in it. Only TYA reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Testing n % 2 == 1, which is false for negative odd numbers wherever the remainder keeps the sign — the low bit never lies.)
```

## Recall probe (§15)
1. **Which room?** the brick investigation workshop with one eight-switch panel
2. **Who is in it, doing what?** the tallest man in the cast, one finger under the row's end toggle
3. **What is impossible?** the rightmost raised lever alone deciding whether the number is odd
4. **What does it mean?** n & 1 — the lowest bit alone decides parity

## Encoder notes
Published Example 1 uses n=7 and output true. An intermediate render had nine levers, conflicting with the eight-bit display; the approved parent and expansion have exactly eight.
