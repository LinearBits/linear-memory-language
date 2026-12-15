# Insert into a Sorted Circular Linked List — memory room

> Medium · Linked Lists / Linked lists · pattern: Circular Scan (3 cases) · O(n)
> Folder: `problems/chain-workshop/re-link/prep-linked-lists-insert-into-a-sorted-circular-linked-list/` · legacy plate: `memory-scenes/problems/linked-lists/insert-into-a-sorted-circular-linked-list.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a node of a circular linked list whose values are sorted in non-descending order (the given node need not be the smallest; the input lists values starting from it) and a value insertVal, insert a new node holding insertVal so the circle stays sorted and return the given node; if the list is empty, return the new node linked to itself.
- **Idea:** Insert in a normal sorted gap, across the maximum-to-minimum seam, or after a full loop.
- **Recipe:** find a normal sorted gap or the maximum-to-minimum wraparound; link the new node between prev and curr; after a full cycle, insert beside any node
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, list-advance

## The turn (five words)
**the big-to-small seam still fits**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-insert-into-a-sorted-circular-linked-list",
  "setting": "chain-workshop",
  "kit": "re-link",
  "settingLine": "Chain workshop with an exact three-node circular input and a four-node result ring.",
  "anchor": {
    "owner": null,
    "beacon": "re-link",
    "performer": "ness",
    "action": "Ness clips the green new node 2 between nodes 1 and 3, completing the circular 3→4→1→2→3 result.",
    "face": "doubting lean: chin tucked, head turned to the yawning seam, one eye slit with cheek pushed up, mouth pulled aside, weight back on the far hip"
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Circular list head 3, values [3,4,1]; insert 2 after 1. From head 3 the result is [3,4,1,2], returning to 3.",
  "modifiers": [],
  "props": [
    {
      "id": "list-link-size-sorted",
      "where": "the ring graded small to large around its loop, link size the value; the largest link hanging directly before the smallest at the seam"
    }
  ],
  "turn": "the big-to-small seam still fits",
  "oddity": "under her left hand the ring's largest and smallest links are pulling apart on their own, the seam yawning open to receive her new link",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one cool pool of lamplight from a lamp hung deep over the ring, long shadows down the brick, still dusty air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "search only for a normal gap where prev is at most the value at most cur — the max-to-min seam and the all-equal full lap never get a case.",
  "probe": {
    "room": "workshop with an input 3→4→1 ring and a result 3→4→1→2 ring",
    "who": "Ness clipping a green new node 2 between 1 and 3",
    "impossible": "the closed ring opening and reclosing at the insertion gap",
    "means": "walk prev and cur around the ring; insert in a normal gap, or at the max-to-min seam, or anywhere after a full lap"
  },
  "notes": "Published input [3,4,1], insertVal=2. The correct insertion gap is 1→3; both views retain head 3 and show [3,4,1,2]."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Prop: [`list-link-size-sorted`](../../../../assets/props/list-link-size-sorted/prompt.md) — list values; sorted lists; merge by the smaller head
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_324 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Chain workshop with an exact three-node circular input and a four-node result ring.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:re-link performed by NESS] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — Ness clips the green new node 2 between nodes 1 and 3, completing the circular 3→4→1→2→3 result.; doubting lean: chin tucked, head turned to the yawning seam, one eye slit with cheek pushed up, mouth pulled aside, weight back on the far hip

[MODIFIERS] list-link-size-sorted: the ring graded small to large around its loop, link size the value; the largest link hanging directly before the smallest at the seam

[DATA] Circular list head 3, values [3,4,1]; insert 2 after 1. From head 3 the result is [3,4,1,2], returning to 3.

[ODDITY] under her left hand the ring's largest and smallest links are pulling apart on their own, the seam yawning open to receive her new link

[TONE] quiet suspense, medium: one cool pool of lamplight from a lamp hung deep over the ring, long shadows down the brick, still dusty air. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (search only for a normal gap where prev is at most the value at most cur — the max-to-min seam and the all-equal full lap never get a case.)
```

## Recall probe (§15)
1. **Which room?** workshop with an input 3→4→1 ring and a result 3→4→1→2 ring
2. **Who is in it, doing what?** Ness clipping a green new node 2 between 1 and 3
3. **What is impossible?** the closed ring opening and reclosing at the insertion gap
4. **What does it mean?** walk prev and cur around the ring; insert in a normal gap, or at the max-to-min seam, or anywhere after a full lap

## Encoder notes
Published input [3,4,1], insertVal=2. The correct insertion gap is 1→3; both views retain head 3 and show [3,4,1,2].
