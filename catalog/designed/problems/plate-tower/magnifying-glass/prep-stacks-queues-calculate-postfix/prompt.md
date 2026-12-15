# Calculate postfix — memory room

> Medium · Stacks & Queues / Stacks & queues · pattern: Postfix evaluation stack · O(n)
> Folder: `problems/plate-tower/magnifying-glass/prep-stacks-queues-calculate-postfix/` · legacy plate: `memory-scenes/problems/stacks-queues/calculate-postfix.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array tokens that forms a valid postfix (Reverse Polish) expression, where each token is an integer (possibly negative) or one of the operators +, -, * and /, return the value of the expression, with division truncating toward zero.
- **Idea:** Numbers push; an operator pops two and pushes the result.
- **Recipe:** switch token; pop b then a; applyOp; stack[0] is answer
- **Tags:** stack · **Shared code:** enqueue

## The turn (five words)
**operator folds top two into one**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-calculate-postfix",
  "setting": "plate-tower",
  "kit": "magnifying-glass",
  "settingLine": "Plate Tower postfix workbench with a five-token conveyor and two calculation stations.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": null,
    "action": "Five tokens feed the first addition and second multiplication stations in order.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The tokens 2,1,+,3,* evaluate as 2+1=3, then 3*3=9.",
  "modifiers": [],
  "props": [],
  "turn": "operator folds top two into one",
  "oddity": "The intermediate 3 is reused with the later 3 to produce 9.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "Plate Tower postfix workbench with a five-token conveyor and two calculation stations.",
    "who": "Five tokens feed the first addition and second multiplication stations in order.",
    "impossible": "The intermediate 3 is reused with the later 3 to produce 9.",
    "means": "push operands; each operator pops two values and pushes its result, leaving 9"
  },
  "notes": "Worked-example audit: The earlier generic stack did not tie the exact tokens to the output. Both reviewed images show the five-token order and two correct operations."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`plate-tower`](../../../../assets/settings/plate-tower/prompt.md) — A plain tower of stacked plates or trays
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_167 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Plate Tower postfix workbench with a five-token conveyor and two calculation stations.

[BEACON:magnifying-glass] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Five tokens feed the first addition and second multiplication stations in order.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] The tokens 2,1,+,3,* evaluate as 2+1=3, then 3*3=9.

[ODDITY] The intermediate 3 is reused with the later 3 to produce 9.

[TONE] steady craft, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** Plate Tower postfix workbench with a five-token conveyor and two calculation stations.
2. **Who is in it, doing what?** Five tokens feed the first addition and second multiplication stations in order.
3. **What is impossible?** The intermediate 3 is reused with the later 3 to produce 9.
4. **What does it mean?** push operands; each operator pops two values and pushes its result, leaving 9

## Encoder notes
Worked-example audit: The earlier generic stack did not tie the exact tokens to the output. Both reviewed images show the five-token order and two correct operations.
