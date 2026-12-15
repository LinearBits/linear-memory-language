# Insert Delete GetRandom O(1) — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- The sample inserts `1,2,3`, removes `2`, then calls `getRandom`. With the supplied `randomIdx=0`, the resulting dense array `[1,3]` selects `1`; either live member is possible for an unconstrained random index.
- In the miniature machine, the old tail value `3` moves left into deleted value `2`'s index-`1` hole. The final active cubbies hold `1` at index `0` and `3` at index `1`; old index `2` is closed.
- The paired map tags show `1 → 0` and `3 → 1`. A fair two-position selector points to index `0` and outputs value `1`; removed `2` rests in the discard cup.
- The near-left row being shifted cell by cell is the slower middle-delete trap.

## Room direction

Tya, in the canonical pink hoodie and T tee, presses two fixed shuttle controls inside the open cabinet and looks at the filled hole. Cubbies and tiles stay miniature internals. A warm work lamp anchors a deep workshop. A two-stripe rug marks the current Learn catalog's Medium difficulty. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

## Review checks

- Confirm left-pointing tail-to-hole motion, final dense array `[1,3]`, and map update `3 → 1`.
- Confirm only indices `0` and `1` can be selected, with the shown deterministic index `0` producing `1`.
- Confirm Tya's hands work fixed controls, and the shifting-row trap is subordinate without a second face.
- Confirm the published example shows output `1` for the supplied `randomIdx=0`.
