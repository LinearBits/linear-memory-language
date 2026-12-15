# Implement queue with max — memory room

> Medium · Stacks & Queues / Stacks & queues · pattern: Queue + non-increasing max deque · O(1) amortized
> Folder: `problems/ticket-hallway/taller-arrival/prep-stacks-queues-implement-queue-with-max/` · legacy plate: `memory-scenes/problems/stacks-queues/implement-queue-with-max.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a sequence of enqueue(val), dequeue() and max() operations on an initially empty queue, return in order the value returned by every dequeue() and max() call, using 0 when the queue is empty.
- **Idea:** A non-increasing deque shadows the queue; its front is always the max.
- **Recipe:** enqueue drops smaller tail; dequeue drops front if it leaves
- **Tags:** stack, queue · **Shared code:** guard-empty, dequeue, enqueue, running-best

## The turn (five words)
**Taller newcomer erases shorter predecessors**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-stacks-queues-implement-queue-with-max",
  "setting": "ticket-hallway",
  "kit": "taller-arrival",
  "settingLine": "Ticket hallway with the oldest item at the left dequeue exit and newest at the right enqueue entrance.",
  "anchor": {
    "owner": null,
    "beacon": "taller-arrival",
    "performer": null,
    "action": "The oldest ticket 3 leaves at the left exit while candidate maximum 5 remains.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The FIFO line is 3,1,4,1,5. Max returns 5, Dequeue removes and returns 3, and Max still returns 5.",
  "modifiers": [],
  "props": [],
  "turn": "Taller newcomer erases shorter predecessors",
  "oddity": "The maximum-candidate deque answers both queries even as the FIFO queue loses its oldest member.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1) amortized"
  },
  "trap": "Rescan the whole queue for its max on every call.",
  "probe": {
    "room": "Ticket hallway with the oldest item at the left dequeue exit and newest at the right enqueue entrance.",
    "who": "The oldest ticket 3 leaves at the left exit while candidate maximum 5 remains.",
    "impossible": "The maximum-candidate deque answers both queries even as the FIFO queue loses its oldest member.",
    "means": "use a normal FIFO queue plus a monotonic deque that retains useful maximum candidates"
  },
  "notes": "Worked-example audit: The old sliding-window image missed arbitrary queue operations. A first draft reversed entrance and exit and was rejected; both approved images show correct FIFO direction and [5,3,5]."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`ticket-hallway`](../../../../assets/settings/ticket-hallway/prompt.md) — Ticket hallway
- Anchor beacon: [`taller-arrival`](../../../../assets/beacons/taller-arrival/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_225 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Ticket hallway with the oldest item at the left dequeue exit and newest at the right enqueue entrance.

[BEACON:taller-arrival] canonical Tya, Dex and Ness in a receding height-ordered row, exact face, hair, costume and palette; canonical H strides in at the near end while shorter lineup members step a half-pace aside; no generic figure or repeated identity — The oldest ticket 3 leaves at the left exit while candidate maximum 5 remains.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] The FIFO line is 3,1,4,1,5. Max returns 5, Dequeue removes and returns 3, and Max still returns 5.

[ODDITY] The maximum-candidate deque answers both queries even as the FIFO queue loses its oldest member.

[TONE] comic chaos, theatrical: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Rescan the whole queue for its max on every call.)
```

## Recall probe (§15)
1. **Which room?** Ticket hallway with the oldest item at the left dequeue exit and newest at the right enqueue entrance.
2. **Who is in it, doing what?** The oldest ticket 3 leaves at the left exit while candidate maximum 5 remains.
3. **What is impossible?** The maximum-candidate deque answers both queries even as the FIFO queue loses its oldest member.
4. **What does it mean?** use a normal FIFO queue plus a monotonic deque that retains useful maximum candidates

## Encoder notes
Worked-example audit: The old sliding-window image missed arbitrary queue operations. A first draft reversed entrance and exit and was rejected; both approved images show correct FIFO direction and [5,3,5].
