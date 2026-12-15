# Buildings With an Ocean View — memory room

> Easy · Stacks & Queues / Stacks & queues · pattern: Right-to-Left Max Scan · O(n)
> Folder: `problems/pantry-run/magnifying-glass/prep-stacks-queues-buildings-with-an-ocean-view/` · legacy plate: `memory-scenes/problems/stacks-queues/buildings-with-an-ocean-view.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array heights of positive building heights in a row, with the ocean to the right of the last building, return the 0-based indices, in increasing order, of the buildings whose every building to the right is strictly shorter.
- **Idea:** Scan right-to-left tracking `maxH`; if `heights[i] > maxH`, building `i` has a view.
- **Recipe:** Scan right-to-left tracking `maxH`; if `heights[i] > maxH`, building `i` has a view; Collect indices in reverse, then reverse the result at the end
- **Tags:** stack · **Shared code:** dequeue, enqueue, swap, two-pointer-move, mono-stack

## The turn (five words)
**taller than all seaward sees**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-buildings-with-an-ocean-view",
  "setting": "pantry-run",
  "kit": "magnifying-glass",
  "settingLine": "Ocean-facing pantry terrace with four index-and-height plaques and the ocean on the right.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": null,
    "action": "A right-to-left scan keeps the taller visible buildings and rejects only index 1.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Building heights by index are 0:4, 1:2, 2:3, 3:1. Indices 0,2,3 see the ocean; index 1 is blocked by height 3.",
  "modifiers": [],
  "props": [],
  "turn": "taller than all seaward sees",
  "oddity": "The 2-height building is hidden behind the 3-height building toward the ocean.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "for each building, look at every building to its right — the quadratic look-ahead.",
  "probe": {
    "room": "Ocean-facing pantry terrace with four index-and-height plaques and the ocean on the right.",
    "who": "A right-to-left scan keeps the taller visible buildings and rejects only index 1.",
    "impossible": "The 2-height building is hidden behind the 3-height building toward the ocean.",
    "means": "scan from right with a maximum-so-far height, retaining an index only when its height exceeds that maximum"
  },
  "notes": "Worked-example audit: The old skyline did not display the published array. Both reviewed images label all four indices and heights and show exactly [0,2,3]."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_212 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Ocean-facing pantry terrace with four index-and-height plaques and the ocean on the right.

[BEACON:magnifying-glass] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — A right-to-left scan keeps the taller visible buildings and rejects only index 1.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Building heights by index are 0:4, 1:2, 2:3, 3:1. Indices 0,2,3 see the ocean; index 1 is blocked by height 3.

[ODDITY] The 2-height building is hidden behind the 3-height building toward the ocean.

[TONE] hushed wonder, theatrical: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (for each building, look at every building to its right — the quadratic look-ahead.)
```

## Recall probe (§15)
1. **Which room?** Ocean-facing pantry terrace with four index-and-height plaques and the ocean on the right.
2. **Who is in it, doing what?** A right-to-left scan keeps the taller visible buildings and rejects only index 1.
3. **What is impossible?** The 2-height building is hidden behind the 3-height building toward the ocean.
4. **What does it mean?** scan from right with a maximum-so-far height, retaining an index only when its height exceeds that maximum

## Encoder notes
Worked-example audit: The old skyline did not display the published array. Both reviewed images label all four indices and heights and show exactly [0,2,3].
