# Distance of nearest stores — memory room

> Medium · Intervals / Intervals · pattern: Brute-force nearest store by distance · O(s * c)
> Folder: `problems/pantry-run/magnifying-glass/prep-intervals-distance-of-nearest-stores/` · legacy plate: `memory-scenes/problems/intervals/distance-of-nearest-stores.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a non-empty list of store points and a list of customer points (x, y), return an array whose i-th entry is the squared Euclidean distance from customer i to its nearest store.
- **Idea:** For each customer, scan every store and keep the minimum squared Euclidean distance.
- **Recipe:** for each customer, scan all stores; keep min(dx*dx + dy*dy)
- **Tags:** intervals · **Shared code:** running-best

## The turn (five words)
**Measure all; keep the smallest.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-intervals-distance-of-nearest-stores",
  "setting": "pantry-run",
  "kit": "magnifying-glass",
  "settingLine": "Corner-shop stockroom: a large coordinate map board shows two stores and two customers under a skylight.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Quest compares the shortest squared-distance cords from C1 to S1 and C2 to S2 while Ness checks output [2,5].",
    "face": "Detail fascination: lens angled toward the shortest customer-to-store cord on the coordinate map."
  },
  "support": [],
  "cast": [
    "prof-quest",
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "at the map edge checking the two customer answers in order",
    "face": "A skeptical glance at the two squared-distance calculations, then recognition of the shorter cords."
  },
  "null_marker": null,
  "data": "Coordinate map with stores S1=(0,0), S2=(4,0) and customers C1=(1,1), C2=(3,2). Their nearest squared distances are 2 and 5.",
  "modifiers": [],
  "props": [],
  "turn": "Measure all; keep the smallest.",
  "oddity": "The shortest cord for each customer glows on the map while its squared-distance calculation becomes a number on the answer strip.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of skylight on the lens as the room's primary source, the run's ends in long shadow, dust hanging",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(s · c)"
  },
  "trap": null,
  "probe": {
    "room": "the corner-shop stockroom with its coordinate map of stores and customers",
    "who": "Quest compares the shortest squared-distance cords from C1 to S1 and C2 to S2 while Ness checks output [2,5].",
    "impossible": "The shortest cord for each customer glows on the map while its squared-distance calculation becomes a number on the answer strip.",
    "means": "for each customer compare squared Euclidean distances to every store; preserve customer order and return [2,5]"
  },
  "notes": "Worked-example audit: Exact published case uses two stores and two customers, with squared distances (1−0)^2+(1−0)^2=2 and (3−4)^2+(2−0)^2=5. The old room drew an unrelated one-dimensional bin run."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_302 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Corner-shop stockroom: a large coordinate map board shows two stores and two customers under a skylight.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Quest compares the shortest squared-distance cords from C1 to S1 and C2 to S2 while Ness checks output [2,5].; Detail fascination: lens angled toward the shortest customer-to-store cord on the coordinate map.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — at the map edge checking the two customer answers in order; A skeptical glance at the two squared-distance calculations, then recognition of the shorter cords.

[DATA] Coordinate map with stores S1=(0,0), S2=(4,0) and customers C1=(1,1), C2=(3,2). Their nearest squared distances are 2 and 5.

[ODDITY] The shortest cord for each customer glows on the map while its squared-distance calculation becomes a number on the answer strip.

[TONE] quiet suspense, medium: One pool of skylight on the lens as the room's primary source, the run's ends in long shadow, dust hanging. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only NESS reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the corner-shop stockroom with its coordinate map of stores and customers
2. **Who is in it, doing what?** Quest compares the shortest squared-distance cords from C1 to S1 and C2 to S2 while Ness checks output [2,5].
3. **What is impossible?** The shortest cord for each customer glows on the map while its squared-distance calculation becomes a number on the answer strip.
4. **What does it mean?** for each customer compare squared Euclidean distances to every store; preserve customer order and return [2,5]

## Encoder notes
Worked-example audit: Exact published case uses two stores and two customers, with squared distances (1−0)^2+(1−0)^2=2 and (3−4)^2+(2−0)^2=5. The old room drew an unrelated one-dimensional bin run.
