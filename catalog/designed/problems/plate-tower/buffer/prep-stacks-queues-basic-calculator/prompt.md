# Basic Calculator — memory room

> Medium · Stacks & Queues / Stacks & queues · pattern: Stack (push res+sign on '(') · O(n)
> Folder: `problems/plate-tower/buffer/prep-stacks-queues-basic-calculator/` · legacy plate: `memory-scenes/problems/stacks-queues/basic-calculator.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s holding a valid expression of non-negative integers, '+', '-', parentheses and spaces, where '-' may also be unary ("-2", "-(2 + 3)"), return the value of the expression without using a built-in evaluator.
- **Idea:** Track running `res` and `sign` (+1 or -1).
- **Recipe:** scan each number with its pending sign; on an opening parenthesis save the outer result and sign; on closing, collapse the inner result; ignore spaces
- **Tags:** stack · **Shared code:** dequeue, enqueue

## The turn (five words)
**outer sign flips whole inner sum**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-basic-calculator",
  "setting": "plate-tower",
  "kit": "buffer",
  "settingLine": "Warm Plate Tower calculator room with nested expression trays and a final answer plate.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "The inner tray resolves before the outer tray and the answer plate receives 9.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "leo"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The inner 4+5+2 is 11; the outer expression is 1+11-3=9.",
  "modifiers": [],
  "props": [],
  "turn": "outer sign flips whole inner sum",
  "oddity": "Nested trays expose the exact inner subtotal 11 before the final 9.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "Warm Plate Tower calculator room with nested expression trays and a final answer plate.",
    "who": "The inner tray resolves before the outer tray and the answer plate receives 9.",
    "impossible": "Nested trays expose the exact inner subtotal 11 before the final 9.",
    "means": "evaluate the inner parentheses first, then add and subtract left to right to get 9"
  },
  "notes": "Worked-example audit: The earlier generic bracket image lacked the published expression. Both reviewed images show the exact expression, inner subtotal 11, and result 9."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`plate-tower`](../../../../assets/settings/plate-tower/prompt.md) — A plain tower of stacked plates or trays
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_163 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm Plate Tower calculator room with nested expression trays and a final answer plate.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — The inner tray resolves before the outer tray and the answer plate receives 9.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] The inner 4+5+2 is 11; the outer expression is 1+11-3=9.

[ODDITY] Nested trays expose the exact inner subtotal 11 before the final 9.

[TONE] quiet suspense, subtle: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** Warm Plate Tower calculator room with nested expression trays and a final answer plate.
2. **Who is in it, doing what?** The inner tray resolves before the outer tray and the answer plate receives 9.
3. **What is impossible?** Nested trays expose the exact inner subtotal 11 before the final 9.
4. **What does it mean?** evaluate the inner parentheses first, then add and subtract left to right to get 9

## Encoder notes
Worked-example audit: The earlier generic bracket image lacked the published expression. Both reviewed images show the exact expression, inner subtotal 11, and result 9.
