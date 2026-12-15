# Sort linked list — memory room

> Medium · Linked Lists / Linked lists · pattern: Merge sort list · O(n log n)
> Folder: `problems/chain-workshop/minions/prep-linked-lists-sort-linked-list/` · legacy plate: `memory-scenes/problems/linked-lists/sort-linked-list.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the head of a singly linked list, sort its nodes in ascending order and return the head of the sorted list.
- **Idea:** Split at the middle, sort each half, merge them back.
- **Recipe:** slow/fast split; recurse both; mergeSorted
- **Tags:** linked-list, sorting · **Shared code:** guard-empty, node-struct, list-advance, fast-slow-pointer, dummy-node

## The turn (five words)
**cut the middle, merge back**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-linked-lists-sort-linked-list",
  "setting": "chain-workshop",
  "kit": "minions",
  "settingLine": "Blue-lit chain workshop with a four-node input, two half-list panels, and sorted output board.",
  "anchor": {
    "owner": null,
    "beacon": "minions",
    "performer": "bruno",
    "action": "Bruno and two smaller copies sort the halves of 4→2→1→3 and merge to 1→2→3→4.",
    "face": "receiving combiner: brows lifted, lips parted, chin level, arms out at waist height, palms up, weight centred on wide-planted feet"
  },
  "support": [
    {
      "owner": null,
      "beacon": "minion-basket",
      "performer": "bruno",
      "doing": "a half-size Bruno, head-top at his waist, same tee and beard, returning laughing with a sorted graded half-chain held out in both hands at arm's length",
      "face": "success: brows up, eyes crescent, mouth open wide, chin up, weight forward on the front foot"
    },
    {
      "owner": null,
      "beacon": "re-link",
      "performer": "bruno",
      "doing": "the other half-size copy, back to camera, head down, hands on the live link clipping the smaller of two heads onto an empty starter ring",
      "face": "face hidden, head down, shoulders hunched to the work, hands steady on the live link"
    }
  ],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the side wall, hands clasped, head tipped up at the chain cutting itself again",
    "face": "caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the self-parting chain, weight rocked back"
  },
  "null_marker": null,
  "data": "Input [4,2,1,3], split [4,2] and [1,3], sort each half, merge to [1,2,3,4].",
  "modifiers": [
    {
      "name": "partitioning",
      "where": "the chain unclipped at its middle link, the two halves hung a gap apart on two hooks — the slow/fast cut"
    }
  ],
  "props": [],
  "turn": "cut the middle, merge back",
  "oddity": "above Bruno's palms the chain keeps cutting itself at its middle link, each half parting again into halves, unclipping by no hand",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dim room, one pool from a deep lamp over the parting chain as the only source, slow motes, wide eyes",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "copy the values into an array, sort it and write them back — O(n) extra space and no list surgery at all.",
  "probe": {
    "room": "workshop with input 4→2→1→3 and result 1→2→3→4",
    "who": "Bruno receiving sorted halves from two smaller copies",
    "impossible": "the chain cutting itself at the middle again and again above his palms",
    "means": "cut at the middle with slow and fast, sort each half, merge by the smaller head onto a dummy"
  },
  "notes": "Both views show the exact four-node published input, correct split, and sorted output. The child boards [1,2] and [3,4] represent sorted halves."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`chain-workshop`](../../../../assets/settings/chain-workshop/prompt.md) — Chain workshop
- Anchor beacon: [`minions`](../../../../assets/beacons/minions/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Support beacon: [`minion-basket`](../../../../assets/beacons/minion-basket/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Support beacon: [`re-link`](../../../../assets/beacons/re-link/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_547 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Blue-lit chain workshop with a four-node input, two half-list panels, and sorted output board.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:minions performed by BRUNO] the main human full-size, arms out at waist height palms up; at most three uniformly shrunk copies (same costume, hair), head-tops at the main human's waist, on the floor, not overlapping — Bruno and two smaller copies sort the halves of 4→2→1→3 and merge to 1→2→3→4.; receiving combiner: brows lifted, lips parted, chin level, arms out at waist height, palms up, weight centred on wide-planted feet

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:minion-basket performed by BRUNO] a shrunk copy of the main human, a basket held out in both hands at arm's length, chin up, mid-stride toward the main human — a half-size Bruno, head-top at his waist, same tee and beard, returning laughing with a sorted graded half-chain held out in both hands at arm's length; success: brows up, eyes crescent, mouth open wide, chin up, weight forward on the front foot

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:re-link performed by BRUNO] chains across the ceiling, each link clipped to its next (both ways only when the spec says doubly); both hands on one live link under them — the other half-size copy, back to camera, head down, hands on the live link clipping the smaller of two heads onto an empty starter ring; face hidden, head down, shoulders hunched to the work, hands steady on the live link

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the side wall, hands clasped, head tipped up at the chain cutting itself again; caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the self-parting chain, weight rocked back

[MODIFIERS] partitioning: the chain unclipped at its middle link, the two halves hung a gap apart on two hooks — the slow/fast cut

[DATA] Input [4,2,1,3], split [4,2] and [1,3], sort each half, merge to [1,2,3,4].

[ODDITY] above Bruno's palms the chain keeps cutting itself at its middle link, each half parting again into halves, unclipping by no hand

[TONE] hushed wonder, theatrical: cool dim room, one pool from a deep lamp over the parting chain as the only source, slow motes, wide eyes. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (copy the values into an array, sort it and write them back — O(n) extra space and no list surgery at all.)
```

## Recall probe (§15)
1. **Which room?** workshop with input 4→2→1→3 and result 1→2→3→4
2. **Who is in it, doing what?** Bruno receiving sorted halves from two smaller copies
3. **What is impossible?** the chain cutting itself at the middle again and again above his palms
4. **What does it mean?** cut at the middle with slow and fast, sort each half, merge by the smaller head onto a dummy

## Encoder notes
Both views show the exact four-node published input, correct split, and sorted output. The child boards [1,2] and [3,4] represent sorted halves.
