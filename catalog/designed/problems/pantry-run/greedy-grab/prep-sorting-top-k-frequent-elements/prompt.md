# Top K Frequent Elements — memory room

> Medium · Sorting / Sorting · pattern: Bucket Sort · O(n)
> Folder: `problems/pantry-run/greedy-grab/prep-sorting-top-k-frequent-elements/` · legacy plate: `memory-scenes/problems/sorting/prep-sorting-top-k-frequent-elements.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums and an integer k, return the k values that occur most often in nums, in any order; the answer is guaranteed to be unique.
- **Idea:** Count frequencies with a map, then use **bucket sort**: `buckets[freq]` holds elements with that frequency.
- **Recipe:** Count frequencies, bucket values by frequency, then scan buckets from highest to lowest until `k` values have been collected.
- **Tags:** sorting · **Shared code:** dequeue, enqueue, sort-call, swap, hashmap-count

## The turn (five words)
**Counts become the shelf index.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-sorting-top-k-frequent-elements",
  "setting": "pantry-run",
  "kit": "greedy-grab",
  "settingLine": "Tenement shoe-cubby wall: a grid of open cubbies indexed bottom to top, a low sorting bench beside it.",
  "anchor": {
    "owner": null,
    "beacon": "greedy-grab",
    "performer": "ben",
    "action": "Ben gathers the three value-1 tiles from count-three bucket, then two value-2 tiles from count-two bucket, stopping when two distinct values [1,2] are selected.",
    "face": "Decisive grab — brows high and relaxed, eyes on the shoes in his closed hand, open grin, weight rocked onto the front foot."
  },
  "support": [],
  "cast": [
    "ben",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "mid-depth beside the sorting bench, a shoe-brush held still in both hands",
    "face": "Caught thinking — brows up, mouth flattened, finger to chin, head and shoulders tipped toward the stack hanging above his palm"
  },
  "null_marker": null,
  "data": "Six input tiles [1,1,1,2,2,3], k=2. Frequency buckets are value 1→3, value 2→2, value 3→1; scanning from highest count selects output [1,2].",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "matching shoes piled together, each pile sitting in the cubby whose position is its count"
    },
    {
      "name": "sorting",
      "where": "the cubby grid graded by count, the fullest counts at the top, so his hand starts high and walks down"
    }
  ],
  "props": [
    {
      "id": "pigeonhole-bucket-rack",
      "where": "the count-indexed cubby grid: three red value-1 shoes have left count three, two blue value-2 shoes have left count two, and one green value-3 shoe remains at count one"
    },
    {
      "id": "output-bench",
      "where": "the low bench holds the two blue value-2 shoes with selected-value plaques 1 and 2; Ben holds the red value-1 trio over the first plaque"
    },
    {
      "id": "lidded-run-ahead",
      "where": "the scan stops at k=2 selected values while the single green shoe remains in the lower count-one cubby"
    }
  ],
  "turn": "Counts become the shelf index.",
  "oddity": "The shoes he lifts stay stacked in mid-air above his open palm, exactly three high — as tall as the number of the cubby they came from.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Late golden light across the cubby wall, motes lifting where the pile came out, warm still air.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Sort the whole frequency table by count — an O(n log n) sort when the counts themselves can be the index.",
  "probe": {
    "room": "the shoe-cubby wall whose cubbies are numbered by how many, with a sorting bench beside it",
    "who": "a big kid holding the three red shoes lifted from the empty count-three cubby, with the blue pair already selected on the bench",
    "impossible": "the lifted pile hangs stacked in the air, as tall as the cubby's own number",
    "means": "count with a map, drop each item into the cubby of its count, then walk the cubbies downward until k are taken"
  },
  "notes": "Reference solution is a counter plus bucket sort plus a downward collection loop. Index-by-value is the pigeonhole prop and counting is a modifier; the collection loop takes the fullest bucket first and never revisits, so greedy-grab fires and anchors by §4 rule 1 (no heap in the reference, so shelf-rank may not appear). Rule 3's magnifying glass is also barred here by the neighbour contract — the previous room already stars it. greedy-grab is a state beacon, so Leo takes the reaction; Ben is cast on a one-handed beacon as his rule requires. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`greedy-grab`](../../../../assets/beacons/greedy-grab/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`pigeonhole-bucket-rack`](../../../../assets/props/pigeonhole-bucket-rack/prompt.md) — index-by-value: bucket sort, counting sort, top-k by frequency buckets
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Prop: [`lidded-run-ahead`](../../../../assets/props/lidded-run-ahead/prompt.md) — early return / break once found
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_407 words after the style block, budget 415 · faces compressed to their tell · dropped from the tail: [TRAP]. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Tenement shoe-cubby wall: a grid of open cubbies indexed bottom to top, a low sorting bench beside it.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:greedy-grab performed by BEN] a graded horizontal row of objects (size or front position), one item already in one closed hand, a visible gap where it stood, the rest untouched — Ben gathers the three value-1 tiles from count-three bucket, then two value-2 tiles from count-two bucket, stopping when two distinct values [1,2] are selected.; Decisive grab — brows high and relaxed, eyes on the shoes in his closed hand.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — mid-depth beside the sorting bench, a shoe-brush held still in both hands; Caught thinking — brows up, mouth flattened.

[MODIFIERS] frequency counting: matching shoes piled together, each pile sitting in the cubby whose position is its count · sorting: the cubby grid graded by count, the fullest counts at the top, so his hand starts high and walks down · pigeonhole-bucket-rack: the count-indexed cubby grid: three red value-1 shoes have left count three, two blue value-2 shoes have left count two, and one green value-3 shoe remains at count one · output-bench: the low bench holds the two blue value-2 shoes with selected-value plaques 1 and 2; Ben holds the red value-1 trio over the first plaque · lidded-run-ahead: the scan stops at k=2 selected values while the single green shoe remains in the lower count-one cubby

[DATA] Six input tiles [1,1,1,2,2,3], k=2. Frequency buckets are value 1→3, value 2→2, value 3→1; scanning from highest count selects output [1,2].

[ODDITY] The shoes he lifts stay stacked in mid-air above his open palm, exactly three high — as tall as the number of the cubby they came from.

[TONE] warm triumph, medium: Late golden light across the cubby wall, motes lifting where the pile came out, warm still air. Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the shoe-cubby wall whose cubbies are numbered by how many, with a sorting bench beside it
2. **Who is in it, doing what?** a big kid holding the three red shoes lifted from the empty count-three cubby, with the blue pair already selected on the bench
3. **What is impossible?** the lifted pile hangs stacked in the air, as tall as the cubby's own number
4. **What does it mean?** count with a map, drop each item into the cubby of its count, then walk the cubbies downward until k are taken

## Encoder notes
Reference solution is a counter plus bucket sort plus a downward collection loop. Index-by-value is the pigeonhole prop and counting is a modifier; the collection loop takes the fullest bucket first and never revisits, so greedy-grab fires and anchors by §4 rule 1 (no heap in the reference, so shelf-rank may not appear). Rule 3's magnifying glass is also barred here by the neighbour contract — the previous room already stars it. greedy-grab is a state beacon, so Leo takes the reaction; Ben is cast on a one-handed beacon as his rule requires. Element count 6.
