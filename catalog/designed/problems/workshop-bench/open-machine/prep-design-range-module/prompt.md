# Range Module — approved Design memory room

> Hard · System Design / Design · O(n) add/remove · O(log n) query · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- `add[10,20)` and `add[15,25)` merge into `[10,25)`. The published `query[12,18)` occurs next and is true. Only then does `remove[14,16)` split tracked coverage into `[10,14)` and `[16,25)`.
- The miniature upper rail shows the one merged strip with a query caliper wholly inside it and one green result lens. A downward step leads to the lower rail, where a red cutout leaves the visible hole 14–16.
- The near-left corridor of one peg per individual position depicts the unscalable wrong turn for huge bounds.

### Room direction

Bruno, bald and bearded in his black UNO shirt, works fixed fuse/cut controls inside the open cabinet and looks at the falling gap piece. One task lamp anchors a deep workshop. A plain three-stripe rug marks Hard. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

### Review checks

- Confirm the green true query belongs to the upper pre-removal state, while the lower post-removal state has an explicit 14–16 gap and no second query output.
- Confirm upper coverage `[10,25)` and lower pieces `[10,14)`, `[16,25)` are consistent with half-open endpoints.
- Confirm Bruno's hands work fixed controls and the point-by-point trap remains subordinate near-left.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-range-module",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a coverage rail with a contained query caliper and removable gap inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "bruno",
    "action": "Bruno, bald and bearded in his black UNO shirt, works fixed fuse/cut controls inside the open cabinet and looks at the falling gap piece.",
    "face": "Bruno looks at the gap falling from the merged range."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"ops\": [     {\"kind\": \"add\", \"left\": 10, \"right\": 20},     {\"kind\": \"add\", \"left\": 15, \"right\": 25},     {\"kind\": \"query\", \"left\": 12, \"right\": 18},     {\"kind\": \"remove\", \"left\": 14, \"right\": 16}   ] }; output: [true].",
  "modifiers": [],
  "props": [],
  "turn": "Merged coverage splits around removed gap",
  "oddity": "The miniature upper rail shows the one merged strip with a query caliper wholly inside it and one green result lens. A downward step leads to the lower rail, where a red cutout leaves the visible hole 14–16.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n) add/remove · O(log n) query"
  },
  "trap": "Track every unit point of the range separately — a set of individual positions that blows up the moment the bounds are large.",
  "probe": {
    "room": "the deep design workshop with its coverage rail with a contained query caliper and removable gap",
    "who": "Bruno, bald and bearded in his black UNO shirt, works fixed fuse/cut controls inside the open cabinet and looks at the falling gap piece.",
    "impossible": "The miniature upper rail shows the one merged strip with a query caliper wholly inside it and one green result lens. A downward step leads to the lower rail, where a red cutout leaves the visible hole 14–16.",
    "means": "keep the ranges sorted and disjoint: on add, fuse everything that touches or overlaps; on remove, cut the covering slat into the pieces that survive"
  },
  "notes": "Approved v2.15 painting: add[10,20) and add[15,25) merge into [10,25). The published query[12,18) occurs next and is true. Only then does remove[14,16) split tracked coverage into [10,14) and [16,25)."
}
```
