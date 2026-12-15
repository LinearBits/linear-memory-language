# Dot Product of Two Sparse Vectors — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- The published vectors are `[1,0,0,2,3]` and `[0,3,0,4,0]`; their dot product is `8`.
- The upper rail stores only pairs `(0,1)`, `(3,2)`, `(4,3)`. The lower rail stores only `(1,3)`, `(3,4)`. The glow aligns the two index-`3` pairs and feeds `2×4=8` into one product cup.
- Each cursor advances through increasing stored indices. On unequal indices, only the smaller index cursor moves; equal indices multiply and advance both. The faint five-slot template and the near-left full-vector scan show which zeros the sparse representation avoids.
- The ordered nonzero pairs and two cursors match the published Go solution and memory card.

## Room direction

Tya, in her pink hoodie and high ponytail, works two fixed brass cursor controls inside the open hatch while focusing on the matching pair. The rails, pair tiles, and cup remain miniature machine internals. A single bright task lamp anchors the deep workshop. A plain two-stripe rug marks Medium difficulty. Nicked brass, split foot wood, chipped plaster, frayed rug, dented cup, and dusty floor scuff add subordinate texture.

## Review checks

- Confirm both exact ordered pair lists and the index-`3` match read correctly; no other indices multiply.
- Confirm the output cup reads `2×4=8`, Tya's hands touch fixed controls, and the full-vector trap stays near-left.
- Confirm the room probe names sorted nonzero pair lists and two advancing cursors, matching the published reference solution.
