# Min distance of meeting point — memory room

> Medium · Matrices / Matrices · pattern: 1D meeting point two pointers · O(m·n·log(m·n))
> Folder: `problems/pantry-run/long-arms/prep-matrices-min-distance-of-meeting-point/` · legacy plate: `memory-scenes/problems/matrices/min-distance-of-meeting-point.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n binary grid where each 1 marks a person’s home, return the minimum total Manhattan distance for all of them to walk to a single meeting cell, which may be any cell of the grid.
- **Idea:** Project points onto each axis; the optimal meeting line is the median.
- **Recipe:** sort coords; two pointers add a[hi]-a[lo] and step inward; sum both axes
- **Tags:** grid · **Shared code:** guard-empty, sort-call, window-slide, binary-search-init, two-pointer-move

## The turn (five words)
**Outer pairs sum the distance.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-min-distance-of-meeting-point",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "Pantry meeting grid with three people and a median meeting point.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": null,
    "action": "Choose coordinate medians separately and sum each person’s distance.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "bruno",
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "People stand at (0,0),(1,2),(2,1). The median row and column meet at (1,1); Manhattan distances are 2,1,1 for total 4.",
  "modifiers": [],
  "props": [],
  "turn": "Outer pairs sum the distance.",
  "oddity": "Three color-coded routes converge at the center without changing its original 0.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n·log(m·n))"
  },
  "trap": "Test every cell as the meeting point and sum all distances — the sorted ends already give the total.",
  "probe": {
    "room": "Pantry meeting grid with three people and a median meeting point.",
    "who": "Choose coordinate medians separately and sum each person’s distance.",
    "impossible": "Three color-coded routes converge at the center without changing its original 0.",
    "means": "use row and column medians to minimize total Manhattan distance"
  },
  "notes": "Worked-example audit: The reviewed views preserve the exact three people, center meeting point, and 2+1+1=4."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_221 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Pantry meeting grid with three people and a median meeting point.

[BEACON:long-arms] arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one hand flat on each end object; torso and legs canon; span wider than the figure is tall — Choose coordinate medians separately and sum each person’s distance.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] People stand at (0,0),(1,2),(2,1). The median row and column meet at (1,1); Manhattan distances are 2,1,1 for total 4.

[ODDITY] Three color-coded routes converge at the center without changing its original 0.

[TONE] steady craft, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Test every cell as the meeting point and sum all distances — the sorted ends already give the total.)
```

## Recall probe (§15)
1. **Which room?** Pantry meeting grid with three people and a median meeting point.
2. **Who is in it, doing what?** Choose coordinate medians separately and sum each person’s distance.
3. **What is impossible?** Three color-coded routes converge at the center without changing its original 0.
4. **What does it mean?** use row and column medians to minimize total Manhattan distance

## Encoder notes
Worked-example audit: The reviewed views preserve the exact three people, center meeting point, and 2+1+1=4.
