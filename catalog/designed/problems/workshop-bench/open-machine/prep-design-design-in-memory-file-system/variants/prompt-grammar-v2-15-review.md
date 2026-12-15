# Design In-Memory File System — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review-v2.png for the Design room on 2026-10-20. The nested cabinet fronts still have a known visual ambiguity; the approved v2 image is retained with that limitation documented.

## Teaching contract

- The published operations create `/a/b`, append `hello` then ` world` to `/a/b/c`, list `/a/b` as `[c]`, and read `/a/b/c` as `hello world`.
- The open machine is a nested path cabinet: root contains `a`, `a` contains `b`, and `b` contains the file `c`. One path segment means one descent.
- The `c` leaf holds a blue five-mark content strip followed by an amber six-mark strip. The joined strips depict append order and the second content's leading space without placing forbidden prose on the image. A separate single `c` file slip on the output lip depicts the file's own name returned by `ls`.
- The near-left trap door exposes a flat, unsorted wall of file slips that must be searched repeatedly, in contrast to the cabinet's direct child walk. Tiny Destiny peeks from behind its ajar boarded leaf.

## Room direction

Ness, the dark-curled teen detective in a black jacket and gold badge, presses two fixed catches inside a single open cabinet while focusing on the appended amber strip. The drawers and content remain miniature internals. A warm task lamp is the primary light in a deep, walkable timber workshop. The plain rug has three narrow stripes for the current Learn catalog's Hard difficulty. Subordinate details include chipped plaster, scratched catches, splintered cabinet base, a frayed rug corner, cracked ceramic inkwell, and scuffed floorboards.

## Review checks

- Confirm the nested `a → b → c` path and blue-then-amber append order remain readable at room scale.
- Known visual limitation accepted in the approved v2 painting: the `a`, `b`, and `c` fronts can read as sibling drawers even though the teaching contract is a nested path. The problem text and memory card supply the exact `/a/b/c` hierarchy.
- Confirm both working forearms belong to Ness and touch cabinet controls rather than miniature content.
- Confirm the `c` output slip, three rug stripes, five or more small surface textures, and Destiny peeking from behind the subordinate trap leaf.
- Exact string content lives in the problem UI and this brief; room lettering stays within the grammar's single-letter allowance.
- The implementation must keep a separate file marker so a file created with empty content still lists its own name.
