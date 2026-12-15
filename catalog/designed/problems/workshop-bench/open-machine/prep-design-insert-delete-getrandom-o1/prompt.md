# Insert Delete GetRandom O(1) — approved Design memory room

> Medium · System Design / Design · O(1) average per operation · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The sample inserts `1,2,3`, removes `2`, then calls `getRandom`. With the supplied `randomIdx=0`, the resulting dense array `[1,3]` selects `1`; either live member is possible for an unconstrained random index.
- In the miniature machine, the old tail value `3` moves left into deleted value `2`'s index-`1` hole. The final active cubbies hold `1` at index `0` and `3` at index `1`; old index `2` is closed.
- The paired map tags show `1 → 0` and `3 → 1`. A fair two-position selector points to index `0` and outputs value `1`; removed `2` rests in the discard cup.
- The near-left row being shifted cell by cell is the slower middle-delete trap.

### Room direction

Tya, in the canonical pink hoodie and T tee, presses two fixed shuttle controls inside the open cabinet and looks at the filled hole. Cubbies and tiles stay miniature internals. A warm work lamp anchors a deep workshop. A two-stripe rug marks the current Learn catalog's Medium difficulty. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

### Review checks

- Confirm left-pointing tail-to-hole motion, final dense array `[1,3]`, and map update `3 → 1`.
- Confirm only indices `0` and `1` can be selected, with the shown deterministic index `0` producing `1`.
- Confirm Tya's hands work fixed controls, and the shifting-row trap is subordinate without a second face.
- Confirm the published example shows output `1` for the supplied `randomIdx=0`.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-insert-delete-getrandom-o1",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a dense cubbies with a tail shuttle, map tags, and a fair selector inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "tya",
    "action": "Tya, in the canonical pink hoodie and T tee, presses two fixed shuttle controls inside the open cabinet and looks at the filled hole.",
    "face": "Tya watches the old tail fill the deleted middle slot."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"ops\": [     {\"kind\": \"insert\", \"val\": 1},     {\"kind\": \"insert\", \"val\": 2},     {\"kind\": \"insert\", \"val\": 3},     {\"kind\": \"remove\", \"val\": 2},     {\"kind\": \"getRandom\"}   ],   \"randomIdx\": 0 }; output: [true, true, true, true, 1].",
  "modifiers": [],
  "props": [],
  "turn": "Tail fills hole before fair draw",
  "oddity": "The paired map tags show 1 → 0 and 3 → 1. A fair two-position selector points to index 0 and outputs value 1; removed 2 rests in the discard cup.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1) average per operation"
  },
  "trap": "Remove from the middle of the list and shift everything after it down one slot.",
  "probe": {
    "room": "the deep design workshop with its dense cubbies with a tail shuttle, map tags, and a fair selector",
    "who": "Tya, in the canonical pink hoodie and T tee, presses two fixed shuttle controls inside the open cabinet and looks at the filled hole.",
    "impossible": "The paired map tags show 1 → 0 and 3 → 1. A fair two-position selector points to index 0 and outputs value 1; removed 2 rests in the discard cup.",
    "means": "map value to index; on remove, move the last item into the hole and fix its index; random picks any bin"
  },
  "notes": "Approved v2.15 painting: The sample inserts 1,2,3, removes 2, then calls getRandom. With the supplied randomIdx=0, the resulting dense array [1,3] selects 1; either live member is possible for an unconstrained random index."
}
```
