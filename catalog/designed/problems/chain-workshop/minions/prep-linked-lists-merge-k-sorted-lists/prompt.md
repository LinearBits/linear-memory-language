# Merge K sorted lists — memory room

> Medium · Linked Lists / Linked lists · pattern: Pairwise Divide-and-Conquer Linked-List Merge · O(n log k)
> Folder: `problems/chain-workshop/minions/prep-linked-lists-merge-k-sorted-lists/` · legacy plate: `memory-scenes/problems/linked-lists/merge-k-sorted-lists.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of k linked lists, each sorted in ascending order, merge all of their nodes into one ascending linked list and return its head (null when there are no nodes).
- **Idea:** Pairwise-merge the lists until a single list remains.
- **Recipe:** while len>1: merge i with i+1 into a new slice
- **Tags:** linked-list · **Shared code:** guard-empty, node-struct, list-advance, dummy-node

## The turn (five words)
**merge pairs, halve the pile**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-merge-k-sorted-lists",
  "setting": "chain-workshop",
  "kit": "minions",
  "settingLine": "Chain workshop with three exact sorted input chains and one eight-node output line.",
  "anchor": {
    "owner": null,
    "beacon": "minions",
    "performer": "h",
    "action": "H and his two smaller copies merge the A, B, and C chains into one sorted chain without losing duplicates.",
    "face": "receiving combiner: brows lifted, lips parted, chin level, arms out at waist height, palms up, weight centred"
  },
  "support": [
    {
      "owner": null,
      "beacon": "minion-basket",
      "performer": "h",
      "doing": "a half-size H, head-top at his waist, same shirt and badge, returning laughing with a fused graded chain held out in both hands at arm's length",
      "face": "success: brows up, eyes crescent, mouth open wide, chin up, weight forward on the front foot"
    },
    {
      "owner": null,
      "beacon": "re-link",
      "performer": "h",
      "doing": "the other half-size H, back to camera, head down, hands on the live link clipping the smaller of two heads onto an empty starter ring",
      "face": "face hidden, head down, shoulders hunched to the work, hands steady on the live link"
    }
  ],
  "cast": [
    "h",
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "one pace in on the side wall, a coil of chain in his arms, goggles turned up at the sliding hooks",
    "face": "flustered scramble: knees bent, arms juggling the coil, mouth open, eyes and goggles turned up to the fusing hooks, weight forward"
  },
  "null_marker": null,
  "data": "A=[1,4,5], B=[1,3,4], C=[2,6]. Merge to [1,1,2,3,4,4,5,6].",
  "modifiers": [],
  "props": [
    {
      "id": "dummy-ring",
      "where": "a blank oversized starter ring of dull metal under the working copy's hands, the fused chain growing off it"
    },
    {
      "id": "list-link-size-sorted",
      "where": "every chain graded small to large; the two heads in the working copy's hands compared by size"
    }
  ],
  "turn": "merge pairs, halve the pile",
  "oddity": "the four hooks over H's head are sliding toward each other along the beam by themselves, two already fused into one hook above his palms",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden wash raking in from beside the door, dust motes, a laughing copy, lifted chins",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log k)"
  },
  "trap": "merge the lists one after another into a single accumulator — O(nk) instead of pairing them up each round.",
  "probe": {
    "room": "workshop with three sorted chains and an eight-node output",
    "who": "H with two smaller working copies combining list heads",
    "impossible": "the chains fusing while both repeated 1 and repeated 4 values remain",
    "means": "merge the lists two at a time, each round halving the count, until one chain remains"
  },
  "notes": "Published example has three lists [1,4,5], [1,3,4], [2,6]. Both views include every source node and exact sorted result [1,1,2,3,4,4,5,6]."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`minions`](../../../../assets/beacons/minions/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Support beacon: [`minion-basket`](../../../../assets/beacons/minion-basket/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Support beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Prop: [`dummy-ring`](../../../../assets/props/dummy-ring/prompt.md) — a dummy head node
- Prop: [`list-link-size-sorted`](../../../../assets/props/list-link-size-sorted/prompt.md) — list values; sorted lists; merge by the smaller head
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_536 words after the style block, budget 565 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Chain workshop with three exact sorted input chains and one eight-node output line.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:minions performed by H] the main human full-size, arms out at waist height palms up; at most three uniformly shrunk copies (same costume, hair), head-tops at the main human's waist, on the floor, not overlapping — H and his two smaller copies merge the A, B, and C chains into one sorted chain without losing duplicates.; receiving combiner: brows lifted.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:minion-basket performed by H] a shrunk copy of the main human, a basket held out in both hands at arm's length, chin up, mid-stride toward the main human — a half-size H, head-top at his waist, same shirt and badge, returning laughing with a fused graded chain held out in both hands at arm's length; success: brows up.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:re-link performed by H] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — the other half-size H, back to camera, head down, hands on the live link clipping the smaller of two heads onto an empty starter ring; face hidden, head down.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — one pace in on the side wall, a coil of chain in his arms, goggles turned up at the sliding hooks; flustered scramble: knees bent.

[MODIFIERS] dummy-ring: a blank oversized starter ring of dull metal under the working copy's hands, the fused chain growing off it · list-link-size-sorted: every chain graded small to large; the two heads in the working copy's hands compared by size

[DATA] A=[1,4,5], B=[1,3,4], C=[2,6]. Merge to [1,1,2,3,4,4,5,6].

[ODDITY] the four hooks over H's head are sliding toward each other along the beam by themselves, two already fused into one hook above his palms

[TONE] warm triumph, medium: golden wash raking in from beside the door, dust motes, a laughing copy, lifted chins. Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (merge the lists one after another into a single accumulator — O(nk) instead of pairing them up each round.)
```

## Recall probe (§15)
1. **Which room?** workshop with three sorted chains and an eight-node output
2. **Who is in it, doing what?** H with two smaller working copies combining list heads
3. **What is impossible?** the chains fusing while both repeated 1 and repeated 4 values remain
4. **What does it mean?** merge the lists two at a time, each round halving the count, until one chain remains

## Encoder notes
Published example has three lists [1,4,5], [1,3,4], [2,6]. Both views include every source node and exact sorted result [1,1,2,3,4,4,5,6].
