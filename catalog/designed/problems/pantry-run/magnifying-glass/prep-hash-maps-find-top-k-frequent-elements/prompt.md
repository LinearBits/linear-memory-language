# Find top K frequent elements — memory room

> Medium · Hash Maps / Hash maps · pattern: Frequency map + bucket sort · O(n)
> Folder: `problems/pantry-run/magnifying-glass/prep-hash-maps-find-top-k-frequent-elements/` · legacy plate: `memory-scenes/problems/hash-maps/find-top-k-frequent-elements.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array a and an integer k, return the k values that occur most often in a, in any order.
- **Idea:** Bucket numbers by their frequency, then scan buckets high to low.
- **Recipe:** freq map; buckets[cnt]; collect from top until k
- **Tags:** hash-map, sorting · **Shared code:** dequeue, enqueue, sort-call, swap, hashmap-count

## The turn (five words)
**Count becomes the bin's address**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-hash-maps-find-top-k-frequent-elements",
  "setting": "pantry-run",
  "kit": "magnifying-glass",
  "settingLine": "Tall larder, the bin run used as numbered buckets, a small pegboard key cabinet nested on the near wall, output bench beyond.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "dex",
    "action": "Dex reads the count-three bucket for value 1, then the count-two bucket for value 2; Ben stops the scan at k=2 before value 3.",
    "face": "Detail fascination: leaning in past comfort, lens an inch from the top bin, head craned, lids wide, mouth slightly open, weight over the toes."
  },
  "support": [],
  "cast": [
    "dex",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall, donut hand frozen halfway to his mouth, head and chest snapped toward the flying piles",
    "face": "Wide-eyed surprise: brows shot up, round eyes, mouth open, head and chest snapped toward the flying piles, weight back, donut forgotten."
  },
  "null_marker": null,
  "data": "Six input values [1,1,1,2,2,3] with k=2. Value 1 has count 3, value 2 count 2, value 3 count 1; scan buckets 3 then 2 and stop at [1,2].",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "identical number tags stacked on the nested cabinet's hooks, taller stack = more"
    }
  ],
  "props": [
    {
      "id": "pigeonhole-bucket-rack",
      "where": "the bin run as buckets: bin position = count, piles in some bins, others standing empty"
    },
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "COUNTER on the nested cabinet: identical tags stacked per hook"
    },
    {
      "id": "output-bench",
      "where": "a bench at the light end receiving tags from the highest bin down, in order"
    }
  ],
  "turn": "Count becomes the bin's address",
  "oddity": "The two highest bucket labels lift toward the output bench, while the count-one value remains in its rack.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Hard bright overhead wash, tag piles in flight throwing crisp shadows, dust kicked up in the air.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Sort the count map by frequency — the n log n sort the buckets make unnecessary.",
  "probe": {
    "room": "the tall larder with a bucket run and a nested pegboard",
    "who": "a wild-haired wizard boy with a lens on the highest bin",
    "impossible": "tag piles flying into the bin numbered by their own height",
    "means": "count, then buckets[count].append(num); read buckets from the top until k"
  },
  "notes": "Counter map + buckets by count + scan high to low: no owner or technique beacon fires → structure-star magnifying-glass over the bucket run (the top bin being read frozen). Frequency counting modifier; pigeonhole bucket rack nested with the counter cabinet; the backwards scan is named here rather than staged as a reversal row. Dex cast for variety and mischief. Oddity not in contact with the anchor → witness Ben takes the reaction (one startled witness, Dex heads-down — comic chaos binding). Comic chaos, theatrical. Element count 6. Worked-example audit: Exact input [1,1,1,2,2,3] yields frequencies 3,2,1; output [1,2] stops after two distinct values and does not collect the count-one bucket."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`pigeonhole-bucket-rack`](../../../../assets/props/pigeonhole-bucket-rack/prompt.md) — index-by-value: bucket sort, counting sort, top-k by frequency buckets
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_383 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Tall larder, the bin run used as numbered buckets, a small pegboard key cabinet nested on the near wall, output bench beyond.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by DEX] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Dex reads the count-three bucket for value 1, then the count-two bucket for value 2; Ben stops the scan at k=2 before value 3.; Detail fascination: leaning in past comfort.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall, donut hand frozen halfway to his mouth, head and chest snapped toward the flying piles; Wide-eyed surprise: brows shot up.

[MODIFIERS] frequency counting: identical number tags stacked on the nested cabinet's hooks, taller stack = more · pigeonhole-bucket-rack: the bin run as buckets: bin position = count, piles in some bins, others standing empty · map-bare-tag-vs-keyed-tag: COUNTER on the nested cabinet: identical tags stacked per hook · output-bench: a bench at the light end receiving tags from the highest bin down, in order

[DATA] Six input values [1,1,1,2,2,3] with k=2. Value 1 has count 3, value 2 count 2, value 3 count 1; scan buckets 3 then 2 and stop at [1,2].

[ODDITY] The two highest bucket labels lift toward the output bench, while the count-one value remains in its rack.

[TONE] comic chaos, theatrical: Hard bright overhead wash, tag piles in flight throwing crisp shadows, dust kicked up in the air. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sort the count map by frequency — the n log n sort the buckets make unnecessary.)
```

## Recall probe (§15)
1. **Which room?** the tall larder with a bucket run and a nested pegboard
2. **Who is in it, doing what?** a wild-haired wizard boy with a lens on the highest bin
3. **What is impossible?** tag piles flying into the bin numbered by their own height
4. **What does it mean?** count, then buckets[count].append(num); read buckets from the top until k

## Encoder notes
Counter map + buckets by count + scan high to low: no owner or technique beacon fires → structure-star magnifying-glass over the bucket run (the top bin being read frozen). Frequency counting modifier; pigeonhole bucket rack nested with the counter cabinet; the backwards scan is named here rather than staged as a reversal row. Dex cast for variety and mischief. Oddity not in contact with the anchor → witness Ben takes the reaction (one startled witness, Dex heads-down — comic chaos binding). Comic chaos, theatrical. Element count 6. Worked-example audit: Exact input [1,1,1,2,2,3] yields frequencies 3,2,1; output [1,2] stops after two distinct values and does not collect the count-one bucket.
