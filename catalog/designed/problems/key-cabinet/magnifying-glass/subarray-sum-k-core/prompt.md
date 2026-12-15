# Subarray sum equals k — memory room

> Easy · Prefix Sum / Foundation · pattern: Prefix Sum Map · O(n)
> Folder: `problems/key-cabinet/magnifying-glass/subarray-sum-k-core/` · legacy plate: `memory-scenes/problems/prefix-sum/subarray-sum-equals-k.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums and an integer k, return the number of non-empty contiguous subarrays whose elements sum to exactly k.
- **Idea:** If `prefix[j] - prefix[i] == k`, then subarray `[i+1..j]` sums to `k`.
- **Recipe:** If `prefix[j] - prefix[i] == k`, then subarray `[i+1..j]` sums to `k`; Use a hashmap counting how many times each prefix sum has occurred
- **Tags:** prefix-sum · **Shared code:** —

## The turn (five words)
**The complement prefix already hangs.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "subarray-sum-k-core",
  "setting": "key-cabinet",
  "kit": "magnifying-glass",
  "settingLine": "Guest-house entry hall: a free-standing pegboard of identical hooks, a short bin run and jar shelf along the side wall.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "tya",
    "action": "Tya aims her magnifying glass at the prefix jars while the two overlapping windows [0..1] and [1..2] light up; both contribute one to count=2.",
    "face": "Shock — O-mouth, brows shot up, lids wide, up on her toes, head and chest twisted to the levelling jars."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Three input tiles [1,1,1] at indices 0,1,2 and four prefix jars [0,1,2,3], including the neutral zero. Exactly two length-two windows [0..1] and [1..2] each sum to 2.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "four transparent prefix jars above the three input tiles, including the leading zero"
    }
  ],
  "props": [
    {
      "id": "prefix-vessel-row",
      "where": "four jars labelled 0,1,2,3 above three input tiles labelled 1,1,1"
    },
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "the prefix-minus-k lookup tag beside the jars"
    }
  ],
  "turn": "The complement prefix already hangs.",
  "oddity": "Two overlapping windows glow at once under the lens, one blue and one green, and both deposit a count token on the same answer plaque.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "One low pool of hall lamplight on the cabinet, the bin run fading into cool shadow, air still",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Sum every subarray with a second loop — the prefix counter answers each right end in one look.",
  "probe": {
    "room": "the guest-house entry hall with its pegboard cabinet and short bin run",
    "who": "Tya aiming a magnifying glass at four prefix jars above three ones",
    "impossible": "two overlapping length-two windows glowing together and adding to one count plaque",
    "means": "carry a running prefix; count how many earlier prefixes equal prefix minus k, hook by hook, in one pass"
  },
  "notes": "Worked-example audit: The first public judge case is [1,1,1], k=2, output 2. Four prefix states [0,1,2,3] certify two windows: 1+1=2 at indices [0..1] and [1..2]. The old room mixed four input bins with inconsistent prefix jars."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`prefix-vessel-row`](../../../../assets/props/prefix-vessel-row/prompt.md) — a stored prefix-sum array (vs the single running vessel); range sum by difference
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_336 words after the style block, budget 340 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Guest-house entry hall: a free-standing pegboard of identical hooks, a short bin run and jar shelf along the side wall.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by TYA] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Tya aims her magnifying glass at the prefix jars while the two overlapping windows [0..1] and [1..2] light up; both contribute one to count=2.; Shock — O-mouth, brows shot up.

[MODIFIERS] running total or prefix accumulation: four transparent prefix jars above the three input tiles, including the leading zero · prefix-vessel-row: four jars labelled 0,1,2,3 above three input tiles labelled 1,1,1 · map-bare-tag-vs-keyed-tag: the prefix-minus-k lookup tag beside the jars

[DATA] Three input tiles [1,1,1] at indices 0,1,2 and four prefix jars [0,1,2,3], including the neutral zero. Exactly two length-two windows [0..1] and [1..2] each sum to 2.

[ODDITY] Two overlapping windows glow at once under the lens, one blue and one green, and both deposit a count token on the same answer plaque.

[TONE] quiet suspense, subtle: One low pool of hall lamplight on the cabinet, the bin run fading into cool shadow, air still. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sum every subarray with a second loop — the prefix counter answers each right end in one look.)
```

## Recall probe (§15)
1. **Which room?** the guest-house entry hall with its pegboard cabinet and short bin run
2. **Who is in it, doing what?** Tya aiming a magnifying glass at four prefix jars above three ones
3. **What is impossible?** two overlapping length-two windows glowing together and adding to one count plaque
4. **What does it mean?** carry a running prefix; count how many earlier prefixes equal prefix minus k, hook by hook, in one pass

## Encoder notes
Worked-example audit: The first public judge case is [1,1,1], k=2, output 2. Four prefix states [0,1,2,3] certify two windows: 1+1=2 at indices [0..1] and [1..2]. The old room mixed four input bins with inconsistent prefix jars.
