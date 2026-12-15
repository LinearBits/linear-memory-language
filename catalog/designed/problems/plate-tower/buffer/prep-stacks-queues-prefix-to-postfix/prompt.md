# Prefix to postfix — memory room

> Medium · Stacks & Queues / Stacks & queues · pattern: Reverse scan prefix stack · O(n²)
> Folder: `problems/plate-tower/buffer/prep-stacks-queues-prefix-to-postfix/` · legacy plate: `memory-scenes/problems/stacks-queues/prefix-to-postfix.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string exp holding a valid prefix expression whose operands are single characters and whose operators are the binary +, -, * and / (spaces may appear and are ignored), return the same expression in postfix form without spaces.
- **Idea:** Scan right-to-left; an operator pops two operand strings.
- **Recipe:** operand push; operator -> push a+b+op
- **Tags:** stack · **Shared code:** guard-empty, dequeue, enqueue

## The turn (five words)
**Operator fuses the top two**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-prefix-to-postfix",
  "setting": "plate-tower",
  "kit": "buffer",
  "settingLine": "Plate Tower expression-tree hall with prefix input at the left and postfix traversal at the right.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "The tree is traversed left, right, root and the final token row reads ABC/-DE-*.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Root * has left subtree - with A and / whose leaves are B,C; right subtree - has leaves D,E. Postorder is A,B,C,/,-,D,E,-,*.",
  "modifiers": [],
  "props": [],
  "turn": "Operator fuses the top two",
  "oddity": "The correct parse tree makes the nine-token conversion visible without evaluating values.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n²)"
  },
  "trap": "Scan left to right and the operands of every operator come out swapped.",
  "probe": {
    "room": "Plate Tower expression-tree hall with prefix input at the left and postfix traversal at the right.",
    "who": "The tree is traversed left, right, root and the final token row reads ABC/-DE-*.",
    "impossible": "The correct parse tree makes the nine-token conversion visible without evaluating values.",
    "means": "parse the prefix structure and emit each subtree in postorder"
  },
  "notes": "Worked-example audit: The prior stack scene showed unrelated tokens. Both reviewed images have the correct tree and nine output tokens."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`plate-tower`](../../../../assets/settings/plate-tower/prompt.md) — A plain tower of stacked plates or trays
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_211 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Plate Tower expression-tree hall with prefix input at the left and postfix traversal at the right.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — The tree is traversed left, right, root and the final token row reads ABC/-DE-*.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Root * has left subtree - with A and / whose leaves are B,C; right subtree - has leaves D,E. Postorder is A,B,C,/,-,D,E,-,*.

[ODDITY] The correct parse tree makes the nine-token conversion visible without evaluating values.

[TONE] hushed wonder, theatrical: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Scan left to right and the operands of every operator come out swapped.)
```

## Recall probe (§15)
1. **Which room?** Plate Tower expression-tree hall with prefix input at the left and postfix traversal at the right.
2. **Who is in it, doing what?** The tree is traversed left, right, root and the final token row reads ABC/-DE-*.
3. **What is impossible?** The correct parse tree makes the nine-token conversion visible without evaluating values.
4. **What does it mean?** parse the prefix structure and emit each subtree in postorder

## Encoder notes
Worked-example audit: The prior stack scene showed unrelated tokens. Both reviewed images have the correct tree and nine output tokens.
