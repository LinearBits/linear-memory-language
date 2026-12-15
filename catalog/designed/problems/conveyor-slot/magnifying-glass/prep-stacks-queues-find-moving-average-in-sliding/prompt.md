# Find moving average in sliding window — memory room

> Easy · Stacks & Queues / Stacks & queues · pattern: Sliding window queue + running sum · O(1) per next
> Folder: `problems/conveyor-slot/magnifying-glass/prep-stacks-queues-find-moving-average-in-sliding/` · legacy plate: `memory-scenes/problems/stacks-queues/find-moving-average-in-sliding.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a window size k ≥ 1 and a stream of integers passed one at a time to next(val), return the result of every call: the average of the last k values seen, or of all values seen while fewer than k have arrived.
- **Idea:** Fixed-size window slides; answer is sum ÷ values currently in the window.
- **Recipe:** append val and add; if over size evict front; return sum/len
- **Tags:** stack, queue · **Shared code:** guard-empty, dequeue, prefix-sum

## The turn (five words)
**what falls off leaves sum**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-find-moving-average-in-sliding",
  "setting": "conveyor-slot",
  "kit": "magnifying-glass",
  "settingLine": "Conveyor workshop with four arrival stations and a queue limited to three items.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": null,
    "action": "The oldest value 1 leaves before value 5 joins the last queue.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Queues after each arrival are [1], [1,10], [1,10,3], [10,3,5]; their displayed averages are 1,5.5,4.667,6.",
  "modifiers": [],
  "props": [],
  "turn": "what falls off leaves sum",
  "oddity": "Four queue snapshots show the window filling, then evicting its oldest item.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1) per next"
  },
  "trap": "re-add every value in the window on each call — the k-sum per next.",
  "probe": {
    "room": "Conveyor workshop with four arrival stations and a queue limited to three items.",
    "who": "The oldest value 1 leaves before value 5 joins the last queue.",
    "impossible": "Four queue snapshots show the window filling, then evicting its oldest item.",
    "means": "keep a bounded queue and running sum; divide by current queue length after each arrival"
  },
  "notes": "Worked-example audit: The earlier generic moving-window picture omitted the exact four queues. Both reviewed images show all values, eviction, and published averages."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`conveyor-slot`](../../../../assets/settings/conveyor-slot/prompt.md) — Conveyor — the parcel slot
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_204 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Conveyor workshop with four arrival stations and a queue limited to three items.

[BEACON:magnifying-glass] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — The oldest value 1 leaves before value 5 joins the last queue.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Queues after each arrival are [1], [1,10], [1,10,3], [10,3,5]; their displayed averages are 1,5.5,4.667,6.

[ODDITY] Four queue snapshots show the window filling, then evicting its oldest item.

[TONE] steady craft, subtle: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (re-add every value in the window on each call — the k-sum per next.)
```

## Recall probe (§15)
1. **Which room?** Conveyor workshop with four arrival stations and a queue limited to three items.
2. **Who is in it, doing what?** The oldest value 1 leaves before value 5 joins the last queue.
3. **What is impossible?** Four queue snapshots show the window filling, then evicting its oldest item.
4. **What does it mean?** keep a bounded queue and running sum; divide by current queue length after each arrival

## Encoder notes
Worked-example audit: The earlier generic moving-window picture omitted the exact four queues. Both reviewed images show all values, eviction, and published averages.
