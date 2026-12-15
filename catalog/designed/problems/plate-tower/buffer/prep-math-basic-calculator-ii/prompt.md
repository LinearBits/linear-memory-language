# Basic Calculator II — memory room

> Medium · Math / Math · pattern: Stack · O(n)
> Folder: `problems/plate-tower/buffer/prep-math-basic-calculator-ii/` · legacy plate: `memory-scenes/problems/math/basic-calculator.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s holding a valid expression of non-negative integers, '+', '-', '*', '/' and spaces (no parentheses), return its value; integer division truncates toward zero.
- **Idea:** Parse integers and arithmetic operators in one pass, resolving multiplication and division before summing terms.
- **Recipe:** scan each number and preceding operator; push signed terms for +/-, fold */ into the stack top, then sum the stack
- **Tags:** math, stack · **Shared code:** enqueue, prefix-sum

## The turn (five words)
**resolve times into the top**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-basic-calculator-ii",
  "setting": "plate-tower",
  "kit": "buffer",
  "settingLine": "A canteen scullery has a plate tower next to a board showing one arithmetic expression.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "A buffer tortoise resolves the multiplication tile before adding the remaining term.",
    "face": "Unbothered serenity: half-lidded eyes, tiny smile, both hands deliberate on the tile he is setting down."
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "mid-depth beside the counter, one hand flat on the steel, badge chain hanging",
    "face": "Appraisal broken: one eye still narrowed, cheek up, mouth open, chin lifted, head turned to the plate restamping itself."
  },
  "null_marker": null,
  "data": "The board shows 3 + 2 × 2, then 2 × 2 = 4, then 3 + 4 = 7.",
  "modifiers": [
    {
      "name": "running total",
      "where": "a graduated jug at the counter's end, filled to the level of the plates' total"
    }
  ],
  "props": [],
  "turn": "resolve times into the top",
  "oddity": "The tower's top plate restamps itself from 2 to 4 the instant Buffer's star tile touches the rail — no hand anywhere near it.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash off scrubbed steel, steam drifting in from a sink out of frame, unhurried and flat.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Evaluate strictly left to right and 3+2*2 comes out ten.",
  "probe": {
    "room": "the scullery with a plate tower and expression board",
    "who": "a tortoise laying the expression's tiles past the tower",
    "impossible": "the multiplication term becoming 4 before the 3 is added",
    "means": "push each term as a plate, sign and all; on star or slash fold the new number into the top plate; total the tower at the end"
  },
  "notes": "Published example 3+2*2 returns 7. The image explicitly shows operator precedence rather than a left-to-right answer of 10."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`plate-tower`](../../../../assets/settings/plate-tower/prompt.md) — A plain tower of stacked plates or trays
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_307 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A canteen scullery has a plate tower next to a board showing one arithmetic expression.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — A buffer tortoise resolves the multiplication tile before adding the remaining term.; Unbothered serenity: half-lidded eyes, tiny smile, both hands deliberate on the tile he is setting down.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — mid-depth beside the counter, one hand flat on the steel, badge chain hanging; Appraisal broken: one eye still narrowed, cheek up, mouth open, chin lifted, head turned to the plate restamping itself.

[MODIFIERS] running total: a graduated jug at the counter's end, filled to the level of the plates' total

[DATA] The board shows 3 + 2 × 2, then 2 × 2 = 4, then 3 + 4 = 7.

[ODDITY] The tower's top plate restamps itself from 2 to 4 the instant Buffer's star tile touches the rail — no hand anywhere near it.

[TONE] steady craft, subtle: Warm even wash off scrubbed steel, steam drifting in from a sink out of frame, unhurried and flat. Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Evaluate strictly left to right and 3+2*2 comes out ten.)
```

## Recall probe (§15)
1. **Which room?** the scullery with a plate tower and expression board
2. **Who is in it, doing what?** a tortoise laying the expression's tiles past the tower
3. **What is impossible?** the multiplication term becoming 4 before the 3 is added
4. **What does it mean?** push each term as a plate, sign and all; on star or slash fold the new number into the top plate; total the tower at the end

## Encoder notes
Published example 3+2*2 returns 7. The image explicitly shows operator precedence rather than a left-to-right answer of 10.
