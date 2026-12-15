# Find max in sliding window — memory room

> Medium · Stacks & Queues / Stacks & queues · pattern: Monotonic decreasing deque · O(n)
> Folder: `problems/pantry-run/taller-arrival/prep-stacks-queues-find-max-in-sliding-window/` · legacy plate: `memory-scenes/problems/stacks-queues/find-max-in-sliding-window.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums and a window size k with 1 ≤ k ≤ nums.length, return the maximum of every contiguous window of k elements, in order from left to right.
- **Idea:** Decreasing deque of indices; the front holds the window max.
- **Recipe:** pop smaller tail; drop front if out of window; record at i>=k-1
- **Tags:** stack · **Shared code:** guard-empty, dequeue, enqueue, swap, mono-stack

## The turn (five words)
**shorter before taller never wins**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-find-max-in-sliding-window",
  "setting": "pantry-run",
  "kit": "taller-arrival",
  "settingLine": "Pantry window room with a six-tile input shelf and four separate three-tile trays.",
  "anchor": {
    "owner": null,
    "beacon": "taller-arrival",
    "performer": null,
    "action": "The four window trays each identify their own largest value.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "h",
    "link",
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Input indices 0..5 hold 1,3,-1,-3,5,3; the four windows [1,3,-1], [3,-1,-3], [-1,-3,5], [-3,5,3] have maxima 3,3,5,5.",
  "modifiers": [],
  "props": [],
  "turn": "shorter before taller never wins",
  "oddity": "Overlapping source ranges become four separate trays so no block belongs to an incorrect window.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "rescan all k values for every window — the k-times-n double loop.",
  "probe": {
    "room": "Pantry window room with a six-tile input shelf and four separate three-tile trays.",
    "who": "The four window trays each identify their own largest value.",
    "impossible": "Overlapping source ranges become four separate trays so no block belongs to an incorrect window.",
    "means": "maintain decreasing candidates while the size-three window moves, yielding [3,3,5,5]"
  },
  "notes": "Worked-example audit: The prior art did not prove the published negatives and windows. A draft with misleading window outlines was rejected; both approved images show exact groups and maxima."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`taller-arrival`](../../../../assets/beacons/taller-arrival/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_215 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Pantry window room with a six-tile input shelf and four separate three-tile trays.

[BEACON:taller-arrival] canonical Tya, Dex and Ness in a receding height-ordered row, exact face, hair, costume and palette; canonical H strides in at the near end while shorter lineup members step a half-pace aside; no generic figure or repeated identity — The four window trays each identify their own largest value.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Input indices 0..5 hold 1,3,-1,-3,5,3; the four windows [1,3,-1], [3,-1,-3], [-1,-3,5], [-3,5,3] have maxima 3,3,5,5.

[ODDITY] Overlapping source ranges become four separate trays so no block belongs to an incorrect window.

[TONE] comic chaos, theatrical: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (rescan all k values for every window — the k-times-n double loop.)
```

## Recall probe (§15)
1. **Which room?** Pantry window room with a six-tile input shelf and four separate three-tile trays.
2. **Who is in it, doing what?** The four window trays each identify their own largest value.
3. **What is impossible?** Overlapping source ranges become four separate trays so no block belongs to an incorrect window.
4. **What does it mean?** maintain decreasing candidates while the size-three window moves, yielding [3,3,5,5]

## Encoder notes
Worked-example audit: The prior art did not prove the published negatives and windows. A draft with misleading window outlines was rejected; both approved images show exact groups and maxima.
