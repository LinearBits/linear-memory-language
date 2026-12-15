# Find most popular cost books — memory room

> Easy · Hash Maps / Hash maps · pattern: Two-pass frequency map · O(n)
> Folder: `problems/key-cabinet/magnifying-glass/prep-hash-maps-find-most-popular-cost-books/` · legacy plate: `memory-scenes/problems/hash-maps/find-most-popular-cost-books.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of books, each with an id and a cost, return the ids of all books whose cost is the one shared by the most books, in any order.
- **Idea:** Count costs, find the mode cost, then gather its books.
- **Recipe:** costCount++; pick max-count cost; collect ids at that cost
- **Tags:** hash-map · **Shared code:** guard-empty, sort-call, window-slide, hashmap-count

## The turn (five words)
**Tallest pile's hook names answer**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-hash-maps-find-most-popular-cost-books",
  "setting": "key-cabinet",
  "kit": "magnifying-glass",
  "settingLine": "Bookshop back room: the pegboard key cabinet beside a reading table, a low output bench, a wall post with one peg.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "ness",
    "action": "Ness counts price tags, selects cost 10 at frequency three, then gathers exactly books A,C,F onto the output bench.",
    "face": "Doubting lean: chin tucked, head turned to the hanging books, one eye slitted, cheek pushed up, mouth pulled aside, weight back on the far hip."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Six books A:10, B:20, C:10, D:30, E:20, F:10. Cost frequencies are 10→3,20→2,30→1; the most popular cost is 10 and the output IDs are [A,C,F].",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "identical cost-tags stacked on one hook, the taller stack the more books at that price"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "COUNTER: identical tags stacked on one hook, the hook bowing"
    },
    {
      "id": "high-water-peg",
      "where": "a plain wall post beside the cabinet, one peg at three-tag height, no hand on it — the best count so far"
    },
    {
      "id": "output-bench",
      "where": "a low bench at the light end holding the gathered books in arrival order"
    }
  ],
  "turn": "Tallest pile's hook names answer",
  "oddity": "The three cost-10 books rise together from their separate hooks and settle on the output bench while the other three stay put.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden-hour shaft from a high shop window onto the cabinet, dust motes, warm wood tones.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "the bookshop back room with the pegboard and a wall-post peg",
    "who": "a teen detective with a lens on the one bowing hook",
    "impossible": "books hanging in a column from the tallest tag stack",
    "means": "count each cost; the tallest count's cost wins; gather every book at that cost"
  },
  "notes": "Two-pass count then gather: no owner or technique beacon fires → structure-star magnifying-glass on the counter cabinet (the tallest stack frozen). Frequency-counting modifier; best-so-far peg for bestCnt; output bench for the ids. Ness cast for variety (Leo, Ben neighbours) and her hunting lean. Direct contact (a book nudges the lens): Ness takes the reaction, solo cast. Warm triumph, medium. Element count 6. Worked-example audit: All six Learn input books and costs match the frequency board; cost 10 occurs three times and output [A,C,F] keeps the original IDs."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_312 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Bookshop back room: the pegboard key cabinet beside a reading table, a low output bench, a wall post with one peg.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by NESS] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Ness counts price tags, selects cost 10 at frequency three, then gathers exactly books A,C,F onto the output bench.; Doubting lean: chin tucked, head turned to the hanging books, one eye slitted, cheek pushed up, mouth pulled aside, weight back on the far hip.

[MODIFIERS] frequency counting: identical cost-tags stacked on one hook, the taller stack the more books at that price · map-bare-tag-vs-keyed-tag: COUNTER: identical tags stacked on one hook, the hook bowing · high-water-peg: a plain wall post beside the cabinet, one peg at three-tag height, no hand on it — the best count so far · output-bench: a low bench at the light end holding the gathered books in arrival order

[DATA] Six books A:10, B:20, C:10, D:30, E:20, F:10. Cost frequencies are 10→3,20→2,30→1; the most popular cost is 10 and the output IDs are [A,C,F].

[ODDITY] The three cost-10 books rise together from their separate hooks and settle on the output bench while the other three stay put.

[TONE] warm triumph, medium: Golden-hour shaft from a high shop window onto the cabinet, dust motes, warm wood tones.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the bookshop back room with the pegboard and a wall-post peg
2. **Who is in it, doing what?** a teen detective with a lens on the one bowing hook
3. **What is impossible?** books hanging in a column from the tallest tag stack
4. **What does it mean?** count each cost; the tallest count's cost wins; gather every book at that cost

## Encoder notes
Two-pass count then gather: no owner or technique beacon fires → structure-star magnifying-glass on the counter cabinet (the tallest stack frozen). Frequency-counting modifier; best-so-far peg for bestCnt; output bench for the ids. Ness cast for variety (Leo, Ben neighbours) and her hunting lean. Direct contact (a book nudges the lens): Ness takes the reaction, solo cast. Warm triumph, medium. Element count 6. Worked-example audit: All six Learn input books and costs match the frequency board; cost 10 occurs three times and output [A,C,F] keeps the original IDs.
