# Deep copy random pointers — memory room

> Medium · Linked Lists / Linked lists · pattern: Hash map clone · O(n)
> Folder: `problems/key-cabinet/big-head/prep-linked-lists-deep-copy-random-pointers/` · legacy plate: `memory-scenes/problems/linked-lists/deep-copy-random-pointers.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a linked list whose nodes each have a next pointer and a random pointer (to any node of the list or null), return a deep copy in which every node is new and every next and random pointer leads to the matching new node. In the samples, next and random are 0-based node indexes (null = no node).
- **Idea:** Map original->clone; recurse Next and Random off the cache.
- **Recipe:** seen[n] returns cached; clone Next and Random recursively
- **Tags:** linked-list, hash-map · **Shared code:** guard-empty, node-struct, visited-mark

## The turn (five words)
**Seen before? Reuse its copy**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-deep-copy-random-pointers",
  "setting": "key-cabinet",
  "kit": "big-head",
  "settingLine": "Warm key cabinet with two detached five-tag chains and a random-index map.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Tya, with a giant thinking head and tiny body, points at the complete original and copy chains.",
    "face": "calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted toward the hung tag, finger resting on it, weight on both feet."
  },
  "support": [
    {
      "owner": null,
      "beacon": "gear-nest",
      "performer": null,
      "doing": "Unmanned open clock-works on the side wall, with plain unlabeled gears.",
      "face": null
    }
  ],
  "cast": [
    "tya",
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "one pace in on the side wall beside the pegboard, head turned up to the cord climbing from the tag under Tya's finger",
    "face": "doubting lean: chin tucked, head turned to the climbing cord, one eye narrowed to a slit, mouth pulled to one side, weight on the far hip, free hand half-raised"
  },
  "null_marker": null,
  "data": "Original values [7,13,11,10,1]; random indices [null,0,4,2,0]. All five clones have corresponding internal Next and Random links; output copied 5/5.",
  "modifiers": [],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "the complete ORIGINAL and COPY tag rows form the five cached mappings"
    }
  ],
  "turn": "Seen before? Reuse its copy",
  "oddity": "the copy-link fob under her finger stretches its cord up to the copy chain overhead, clipping itself in where the original's random cord points.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dim hall; one warm shaft on the pegboard and the finger-tag as the room's single primary source; slow dust motes",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "copy the next chain first, then chase every random cord from the head again — a full walk per link, quadratic.",
  "probe": {
    "room": "the key cabinet with two five-tag chains and exact random map",
    "who": "Tya with a visibly enormous head above a small narrow body, alongside Ness",
    "impossible": "five detached clone tags retaining their own pointer targets",
    "means": "seen[node] returns the cached copy; otherwise make it, store it, then recurse on next and random"
  },
  "notes": "Published five-node example and random map are complete in both views. Rejected prior cue was replaced with a legible giant-head memoization silhouette."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Support beacon: [`gear-nest`](../../../../assets/beacons/gear-nest/prompt.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_443 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm key cabinet with two detached five-tag chains and a random-index map.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Tya, with a giant thinking head and tiny body, points at the complete original and copy chains.; calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted toward the hung tag, finger resting on it, weight on both feet.

[BEACON:gear-nest] inside a real working clock, lift, or press with its panel off: meshed exposed gears, each driving one or two visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a bench — Unmanned open clock-works on the side wall, with plain unlabeled gears.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — one pace in on the side wall beside the pegboard, head turned up to the cord climbing from the tag under Tya's finger; doubting lean: chin tucked, head turned to the climbing cord, one eye narrowed to a slit, mouth pulled to one side, weight on the far hip, free hand half-raised

[MODIFIERS] map-bare-tag-vs-keyed-tag: the complete ORIGINAL and COPY tag rows form the five cached mappings

[DATA] Original values [7,13,11,10,1]; random indices [null,0,4,2,0]. All five clones have corresponding internal Next and Random links; output copied 5/5.

[ODDITY] the copy-link fob under her finger stretches its cord up to the copy chain overhead, clipping itself in where the original's random cord points.

[TONE] hushed wonder, theatrical: cool dim hall; one warm shaft on the pegboard and the finger-tag as the room's single primary source; slow dust motes. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only NESS reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (copy the next chain first, then chase every random cord from the head again — a full walk per link, quadratic.)
```

## Recall probe (§15)
1. **Which room?** the key cabinet with two five-tag chains and exact random map
2. **Who is in it, doing what?** Tya with a visibly enormous head above a small narrow body, alongside Ness
3. **What is impossible?** five detached clone tags retaining their own pointer targets
4. **What does it mean?** seen[node] returns the cached copy; otherwise make it, store it, then recurse on next and random

## Encoder notes
Published five-node example and random map are complete in both views. Rejected prior cue was replaced with a legible giant-head memoization silhouette.
