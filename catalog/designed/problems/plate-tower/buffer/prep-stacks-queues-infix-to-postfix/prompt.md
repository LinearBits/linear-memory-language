# Infix to postfix — memory room

> Medium · Stacks & Queues / Stacks & queues · pattern: Shunting-yard (no parens) · O(n)
> Folder: `problems/plate-tower/buffer/prep-stacks-queues-infix-to-postfix/` · legacy plate: `memory-scenes/problems/stacks-queues/infix-to-postfix.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string exp holding a valid infix expression of single-digit operands and the operators +, -, * and / (no parentheses; spaces may appear), return its postfix form without spaces, where * and / bind tighter than + and - and operators of equal precedence group left to right.
- **Idea:** Operands flow straight to output; operators wait on a precedence stack.
- **Recipe:** pop ops with prec>=cur before pushing cur; flush at end
- **Tags:** stack · **Shared code:** guard-empty, dequeue

## The turn (five words)
**Stronger-or-equal waiters leave first**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-infix-to-postfix",
  "setting": "plate-tower",
  "kit": "buffer",
  "settingLine": "Plate Tower precedence workshop with an infix input arch and postfix output conveyor.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "The higher-precedence multiplication operator is emitted before the addition operator.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Input 2+3*4 becomes output tokens 2,3,4,*,+ and exact string 234*+.",
  "modifiers": [],
  "props": [],
  "turn": "Stronger-or-equal waiters leave first",
  "oddity": "An operator tower holds * above + while the output conveyor emits 2,3,4,*,+.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Pop only strictly higher precedence and break the left-to-right order of equal operators.",
  "probe": {
    "room": "Plate Tower precedence workshop with an infix input arch and postfix output conveyor.",
    "who": "The higher-precedence multiplication operator is emitted before the addition operator.",
    "impossible": "An operator tower holds * above + while the output conveyor emits 2,3,4,*,+.",
    "means": "use an operator stack to emit operands immediately and operators by precedence"
  },
  "notes": "Worked-example audit: The old image showed unrelated symbols. Both reviewed images preserve exact infix input and postfix token order without numerical evaluation."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`plate-tower`](../../../../assets/settings/plate-tower/prompt.md) — A plain tower of stacked plates or trays
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_188 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Plate Tower precedence workshop with an infix input arch and postfix output conveyor.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — The higher-precedence multiplication operator is emitted before the addition operator.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Input 2+3*4 becomes output tokens 2,3,4,*,+ and exact string 234*+.

[ODDITY] An operator tower holds * above + while the output conveyor emits 2,3,4,*,+.

[TONE] quiet suspense, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Pop only strictly higher precedence and break the left-to-right order of equal operators.)
```

## Recall probe (§15)
1. **Which room?** Plate Tower precedence workshop with an infix input arch and postfix output conveyor.
2. **Who is in it, doing what?** The higher-precedence multiplication operator is emitted before the addition operator.
3. **What is impossible?** An operator tower holds * above + while the output conveyor emits 2,3,4,*,+.
4. **What does it mean?** use an operator stack to emit operands immediately and operators by precedence

## Encoder notes
Worked-example audit: The old image showed unrelated symbols. Both reviewed images preserve exact infix input and postfix token order without numerical evaluation.
