# Calculate infix — memory room

> Medium · Stacks & Queues / Stacks & queues · pattern: Dual-stack infix calculator · O(n)
> Folder: `problems/plate-tower/buffer/prep-stacks-queues-calculate-infix/` · legacy plate: `memory-scenes/problems/stacks-queues/calculate-infix.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string exp holding a valid infix expression of non-negative integers, the binary operators +, -, * and /, and optional spaces (no parentheses), return its value: * and / bind tighter than + and -, equal-precedence operators apply left to right, and / is integer division.
- **Idea:** Two stacks (numbers and ops); flush pending ops by precedence.
- **Recipe:** parse multi-digit; apply pending ops with prec>=cur; flush
- **Tags:** stack · **Shared code:** guard-empty, dequeue

## The turn (five words)
**pending times beats arriving plus**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-calculate-infix",
  "setting": "plate-tower",
  "kit": "buffer",
  "settingLine": "Plate Tower arithmetic workshop with separate multiplication and addition stations.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "The multiplication station finishes first, then the addition station displays 14.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The expression is 2+3*4. Multiplication 3*4 yields 12 before addition 2+12 yields 14.",
  "modifiers": [],
  "props": [],
  "turn": "pending times beats arriving plus",
  "oddity": "A higher-precedence multiplication plate feeds 12 into the final 2+12 plate.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "apply each operator the moment it arrives, left to right, ignoring precedence.",
  "probe": {
    "room": "Plate Tower arithmetic workshop with separate multiplication and addition stations.",
    "who": "The multiplication station finishes first, then the addition station displays 14.",
    "impossible": "A higher-precedence multiplication plate feeds 12 into the final 2+12 plate.",
    "means": "apply multiplication before addition to evaluate the expression as 14"
  },
  "notes": "Worked-example audit: The old bracket-only image did not teach infix precedence. Both reviewed images show 3*4=12 and 2+12=14."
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

_186 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Plate Tower arithmetic workshop with separate multiplication and addition stations.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — The multiplication station finishes first, then the addition station displays 14.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] The expression is 2+3*4. Multiplication 3*4 yields 12 before addition 2+12 yields 14.

[ODDITY] A higher-precedence multiplication plate feeds 12 into the final 2+12 plate.

[TONE] comic chaos, theatrical: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (apply each operator the moment it arrives, left to right, ignoring precedence.)
```

## Recall probe (§15)
1. **Which room?** Plate Tower arithmetic workshop with separate multiplication and addition stations.
2. **Who is in it, doing what?** The multiplication station finishes first, then the addition station displays 14.
3. **What is impossible?** A higher-precedence multiplication plate feeds 12 into the final 2+12 plate.
4. **What does it mean?** apply multiplication before addition to evaluate the expression as 14

## Encoder notes
Worked-example audit: The old bracket-only image did not teach infix precedence. Both reviewed images show 3*4=12 and 2+12=14.
