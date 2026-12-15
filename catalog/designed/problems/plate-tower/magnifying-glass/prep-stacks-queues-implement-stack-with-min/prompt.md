# Implement stack with min — memory room

> Easy · Stacks & Queues / Stacks & queues · pattern: Stack whose nodes carry the running min · O(1) per op
> Folder: `problems/plate-tower/magnifying-glass/prep-stacks-queues-implement-stack-with-min/` · legacy plate: `memory-scenes/problems/stacks-queues/implement-stack-with-min.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a sequence of push(val), pop() and min() operations on an initially empty stack, return in order the value returned by every pop() and min() call, using 0 when the stack is empty.
- **Idea:** Each node carries the running min beside its value.
- **Recipe:** push min(val, top.min); Min() reads top.min
- **Tags:** stack · **Shared code:** guard-empty, dequeue, node-struct, running-best

## The turn (five words)
**Every plate remembers its min**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-implement-stack-with-min",
  "setting": "plate-tower",
  "kit": "magnifying-glass",
  "settingLine": "Plate Tower with paired value and running-minimum stacks.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": null,
    "action": "The top 2 leaves both stacks, exposing a helper minimum of 3.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Main stack bottom-to-top is 5,3,7,2; helper minima bottom-to-top are 5,3,3,2. Min=2, Pop=2, then Min=3.",
  "modifiers": [],
  "props": [],
  "turn": "Every plate remembers its min",
  "oddity": "A second blue stack records each depth minimum beside the gold value stack.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1) per op"
  },
  "trap": "Keep one running min and lose it when that element pops.",
  "probe": {
    "room": "Plate Tower with paired value and running-minimum stacks.",
    "who": "The top 2 leaves both stacks, exposing a helper minimum of 3.",
    "impossible": "A second blue stack records each depth minimum beside the gold value stack.",
    "means": "push the value and current minimum together, then pop both together"
  },
  "notes": "Worked-example audit: The prior generic stack lacked the published operations. Both reviewed images show correct stack orders and query results [2,2,3]."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`plate-tower`](../../../../assets/settings/plate-tower/prompt.md) — A plain tower of stacked plates or trays
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_197 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Plate Tower with paired value and running-minimum stacks.

[BEACON:magnifying-glass] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — The top 2 leaves both stacks, exposing a helper minimum of 3.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Main stack bottom-to-top is 5,3,7,2; helper minima bottom-to-top are 5,3,3,2. Min=2, Pop=2, then Min=3.

[ODDITY] A second blue stack records each depth minimum beside the gold value stack.

[TONE] steady craft, subtle: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Keep one running min and lose it when that element pops.)
```

## Recall probe (§15)
1. **Which room?** Plate Tower with paired value and running-minimum stacks.
2. **Who is in it, doing what?** The top 2 leaves both stacks, exposing a helper minimum of 3.
3. **What is impossible?** A second blue stack records each depth minimum beside the gold value stack.
4. **What does it mean?** push the value and current minimum together, then pop both together

## Encoder notes
Worked-example audit: The prior generic stack lacked the published operations. Both reviewed images show correct stack orders and query results [2,2,3].
