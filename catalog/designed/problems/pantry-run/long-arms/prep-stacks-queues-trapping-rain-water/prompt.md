# Trapping Rain Water — memory room

> Medium · Stacks & Queues / Stacks & queues · pattern: Two Pointers · O(n)
> Folder: `problems/pantry-run/long-arms/prep-stacks-queues-trapping-rain-water/` · legacy plate: `memory-scenes/problems/stacks-queues/trapping-rain-water.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array height of non-negative integers, where each bar has width 1, return the total units of rain water trapped between the bars.
- **Idea:** Two pointers l = 0 and r = n − 1 close inward, tracking maxL and maxR.
- **Recipe:** Two pointers l = 0, r = n − 1 with maxL and maxR; if height[l] < height[r], water at l is fixed by maxL → settle l, else settle r with maxR
- **Tags:** stack · **Shared code:** guard-empty, dequeue, enqueue, running-best, window-slide, binary-search-init, two-pointer-move, mono-stack

## The turn (five words)
**The shorter side's max decides**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-trapping-rain-water",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "Rainy pantry basin with six indexed columns and a height-four waterline.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": null,
    "action": "Water fills the interior troughs up to the limiting left wall at height four.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Heights by index are 0:4,1:2,2:0,3:3,4:2,5:5; trapped water by index is 0,2,4,1,2,0, total 9.",
  "modifiers": [],
  "props": [],
  "turn": "The shorter side's max decides",
  "oddity": "Four interior water-depth markers show 2,4,1,2, with no water over outer walls.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "For every bar rescan left and right for its tallest neighbour — quadratic.",
  "probe": {
    "room": "Rainy pantry basin with six indexed columns and a height-four waterline.",
    "who": "Water fills the interior troughs up to the limiting left wall at height four.",
    "impossible": "Four interior water-depth markers show 2,4,1,2, with no water over outer walls.",
    "means": "for each index use the smaller of its left and right maxima minus its height, summing 9"
  },
  "notes": "Worked-example audit: The old image did not contain the published heights. Both reviewed images show exact column heights and water amounts totaling 9."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_210 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Rainy pantry basin with six indexed columns and a height-four waterline.

[BEACON:long-arms] arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one hand flat on each end object; torso and legs canon; span wider than the figure is tall — Water fills the interior troughs up to the limiting left wall at height four.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Heights by index are 0:4,1:2,2:0,3:3,4:2,5:5; trapped water by index is 0,2,4,1,2,0, total 9.

[ODDITY] Four interior water-depth markers show 2,4,1,2, with no water over outer walls.

[TONE] steady craft, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (For every bar rescan left and right for its tallest neighbour — quadratic.)
```

## Recall probe (§15)
1. **Which room?** Rainy pantry basin with six indexed columns and a height-four waterline.
2. **Who is in it, doing what?** Water fills the interior troughs up to the limiting left wall at height four.
3. **What is impossible?** Four interior water-depth markers show 2,4,1,2, with no water over outer walls.
4. **What does it mean?** for each index use the smaller of its left and right maxima minus its height, summing 9

## Encoder notes
Worked-example audit: The old image did not contain the published heights. Both reviewed images show exact column heights and water amounts totaling 9.
