# Dot Product of Two Sparse Vectors — approved Design memory room

> Medium · System Design / Design · O(a + b) · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The published vectors are `[1,0,0,2,3]` and `[0,3,0,4,0]`; their dot product is `8`.
- The upper rail stores only pairs `(0,1)`, `(3,2)`, `(4,3)`. The lower rail stores only `(1,3)`, `(3,4)`. The glow aligns the two index-`3` pairs and feeds `2×4=8` into one product cup.
- Each cursor advances through increasing stored indices. On unequal indices, only the smaller index cursor moves; equal indices multiply and advance both. The faint five-slot template and the near-left full-vector scan show which zeros the sparse representation avoids.
- The ordered nonzero pairs and two cursors match the published Go solution and memory card.

### Room direction

Tya, in her pink hoodie and high ponytail, works two fixed brass cursor controls inside the open hatch while focusing on the matching pair. The rails, pair tiles, and cup remain miniature machine internals. A single bright task lamp anchors the deep workshop. A plain two-stripe rug marks Medium difficulty. Nicked brass, split foot wood, chipped plaster, frayed rug, dented cup, and dusty floor scuff add subordinate texture.

### Review checks

- Confirm both exact ordered pair lists and the index-`3` match read correctly; no other indices multiply.
- Confirm the output cup reads `2×4=8`, Tya's hands touch fixed controls, and the full-vector trap stays near-left.
- Confirm the room probe names sorted nonzero pair lists and two advancing cursors, matching the published reference solution.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-dot-product-of-two-sparse-vectors",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a paired sparse-index rails with two moving cursors inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "tya",
    "action": "Tya, in her pink hoodie and high ponytail, works two fixed brass cursor controls inside the open hatch while focusing on the matching pair.",
    "face": "Tya focuses on the one matching pair of sparse indices."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: [1,0,0,2,3] · [0,3,0,4,0]; output: 8.",
  "modifiers": [],
  "props": [],
  "turn": "Matching sparse indices feed product",
  "oddity": "Each cursor advances through increasing stored indices. On unequal indices, only the smaller index cursor moves; equal indices multiply and advance both. The faint five-slot template and the near-left full-vector scan show which zeros the sparse representation avoids.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(a + b)"
  },
  "trap": "Multiply the two full-length vectors index by index — the zeros that dominate the input and buy nothing.",
  "probe": {
    "room": "the deep design workshop with its paired sparse-index rails with two moving cursors",
    "who": "Tya, in her pink hoodie and high ponytail, works two fixed brass cursor controls inside the open hatch while focusing on the matching pair.",
    "impossible": "Each cursor advances through increasing stored indices. On unequal indices, only the smaller index cursor moves; equal indices multiply and advance both. The faint five-slot template and the near-left full-vector scan show which zeros the sparse representation avoids.",
    "means": "store only sorted nonzero index-and-value pairs; walk both pair lists with cursors, multiply equal indices, and advance only the smaller index on a mismatch"
  },
  "notes": "Approved v2.15 painting: The published vectors are [1,0,0,2,3] and [0,3,0,4,0]; their dot product is 8."
}
```
