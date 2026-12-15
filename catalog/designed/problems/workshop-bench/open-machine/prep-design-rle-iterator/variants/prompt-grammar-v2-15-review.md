# RLE Iterator — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- Encoded pairs are `(3,0)`, `(2,2)`, `(1,1)`. `next(4)` consumes three zeros and one 2, returning 2 while leaving one 2. `next(2)` consumes that saved 2 and the final 1, returning 1.
- Three miniature reels retain counts and values without expanding the stream. A small `1` marker at the middle reel records its leftover after the first call.
- Input request coins read `4,2`; output windows read `2,1`. The near-left pile of unwound frames is the wrong turn of expanding all counts into a flat list.

## Room direction

Leo, with huge glasses, olive jacket, and oversized boots, works fixed reel controls inside the open machine and recognizes the partly spent middle reel. One task lamp anchors a deep workshop. A plain two-stripe rug marks the current Learn catalog's Medium difficulty. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

## Review checks

- Confirm the exact three count/value pairs and the leftover `1` on `(2,2)` after `next(4)`.
- Confirm the two request/output pairs `4 → 2` and `2 → 1` without a fully expanded main-scene array.
- Confirm Leo uses fixed controls and the expanded-reel trap remains subordinate near-left.
