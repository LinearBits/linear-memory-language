# Snapshot Array — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- Length is 3. `set(0,5)`, `snap()` returning id `0`, `set(0,6)`, then `get(0,0)` returns `5`; reported outputs are `[0,5]`.
- The miniature current array shows `[6,0,0]`. Index 0's history holds `(0,5)` then `(1,6)`, while untouched indices retain seeded `(0,0)` pairs.
- The query control selects index 0 at snapshot 0 and lands on the last history pair whose stamp is ≤ 0, yielding old value 5 even while current value is 6.
- Full array copies stacked in the near-left room are the high-memory wrong turn.

## Room direction

Ness, dark-curled in a black jacket with gold badge, works fixed history-search controls inside the open machine and studies the old value. One task lamp anchors a deep workshop. A plain two-stripe rug marks Medium. Scratched brass, split wood, chipped plaster, frayed rug, dented drawer pull, and scuffed floor add small texture.

## Review checks

- Confirm current `[6,0,0]`, index-0 history `(0,5),(1,6)`, query `(0,0)`, and output cups `0,5`.
- Confirm the older value is selected by last stamp ≤ snapshot ID rather than exact-current lookup.
- Confirm Ness operates fixed controls and the full-copy trap remains subordinate near-left.
