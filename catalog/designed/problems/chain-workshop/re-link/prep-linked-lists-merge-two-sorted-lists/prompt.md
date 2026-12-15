# Merge two sorted lists — memory room

> Medium · Linked Lists / Linked lists · pattern: Merge two lists · O(n)
> Folder: `problems/chain-workshop/re-link/prep-linked-lists-merge-two-sorted-lists/` · legacy plate: `memory-scenes/problems/linked-lists/merge-two-sorted-lists.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the heads of two linked lists l1 and l2, each sorted in non-decreasing order, splice their nodes together into one sorted linked list and return its head.
- **Idea:** Zip two sorted lists, always attaching the smaller head.
- **Recipe:** dummy; while both attach min; append leftover
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, list-advance, dummy-node

## The turn (five words)
**leftover chain clips on whole**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-merge-two-sorted-lists",
  "setting": "chain-workshop",
  "kit": "re-link",
  "settingLine": "Warm chain workshop with two exact sorted input rows and one six-node merged result board.",
  "anchor": {
    "owner": null,
    "beacon": "re-link",
    "performer": "link",
    "action": "Link compares the two input heads 1 and 1 while building the merged chain under a dummy ring.",
    "face": "two-fronts comparison: standing, two heads at chest height, eyes on the smaller, lips pressed, brows level, the chosen hand lowering"
  },
  "support": [],
  "cast": [
    "link",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall, donut in hand, chest snapped toward the chain that swung over by itself",
    "face": "wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the self-clipped remainder, weight back, donut forgotten"
  },
  "null_marker": null,
  "data": "A=[1,2,4], B=[1,3,4]; merged result [1,1,2,3,4,4].",
  "modifiers": [],
  "props": [
    {
      "id": "dummy-ring",
      "where": "the blank oversized dull-metal ring between the third hook and the first merged link, carrying nothing"
    },
    {
      "id": "list-link-size-sorted",
      "where": "both input chains graded small to large; the two heads in his hands compared by size"
    }
  ],
  "turn": "leftover chain clips on whole",
  "oddity": "the longer remainder has already swung over and clipped itself whole onto the merged chain's end, ahead of the link in his hands",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even wash from beside the door, sleeves rolled, still air, faint dust on the beam",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "special-case the head without a dummy node — two branches for the first link and an off-by-one when one list is empty.",
  "probe": {
    "room": "workshop with INPUT A 1→2→4, INPUT B 1→3→4, and MERGED 1→1→2→3→4→4",
    "who": "goggled Link clipping the two sorted chains below a dummy ring",
    "impossible": "the leftover chain swinging over and clipping itself on whole before he reaches it",
    "means": "dummy head; while both remain attach the smaller head and advance it; then attach whatever is left in one piece"
  },
  "notes": "Both views show exact published inputs and merged result, including both 1s and both 4s. Dummy-head merge appends whichever list remains."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`dummy-ring`](../../../../assets/props/dummy-ring/prompt.md) — a dummy head node
- Prop: [`list-link-size-sorted`](../../../../assets/props/list-link-size-sorted/prompt.md) — list values; sorted lists; merge by the smaller head
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_373 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm chain workshop with two exact sorted input rows and one six-node merged result board.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:re-link performed by LINK] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — Link compares the two input heads 1 and 1 while building the merged chain under a dummy ring.; two-fronts comparison: standing, two heads at chest height, eyes on the smaller, lips pressed, brows level, the chosen hand lowering

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall, donut in hand, chest snapped toward the chain that swung over by itself; wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the self-clipped remainder, weight back, donut forgotten

[MODIFIERS] dummy-ring: the blank oversized dull-metal ring between the third hook and the first merged link, carrying nothing · list-link-size-sorted: both input chains graded small to large; the two heads in his hands compared by size

[DATA] A=[1,2,4], B=[1,3,4]; merged result [1,1,2,3,4,4].

[ODDITY] the longer remainder has already swung over and clipped itself whole onto the merged chain's end, ahead of the link in his hands

[TONE] steady craft, subtle: warm even wash from beside the door, sleeves rolled, still air, faint dust on the beam. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (special-case the head without a dummy node — two branches for the first link and an off-by-one when one list is empty.)
```

## Recall probe (§15)
1. **Which room?** workshop with INPUT A 1→2→4, INPUT B 1→3→4, and MERGED 1→1→2→3→4→4
2. **Who is in it, doing what?** goggled Link clipping the two sorted chains below a dummy ring
3. **What is impossible?** the leftover chain swinging over and clipping itself on whole before he reaches it
4. **What does it mean?** dummy head; while both remain attach the smaller head and advance it; then attach whatever is left in one piece

## Encoder notes
Both views show exact published inputs and merged result, including both 1s and both 4s. Dummy-head merge appends whichever list remains.
