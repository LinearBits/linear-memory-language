# Read N Characters Given Read4 II — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- The file chunk is `abc`; sequential read requests are `1,3,1`. Outputs are `(1,a)`, `(2,bc)`, then `(0,empty)`.
- A miniature four-slot tin has delivered `a` to the first cup while `b,c` remain in its slots across calls. The next request drains `b,c` into the second cup; a final request sees EOF and returns zero.
- Three request coins read `1,3,1`; three output cups show counts `1,2,0` with letter tiles `a`, `bc`, and none respectively.
- The near-left fresh read4 scoop dumping b,c on the floor depicts the wrong turn that loses an unread suffix.

## Room direction

Tya, in her pink hoodie and T tee, works fixed tin-drain controls inside the open machine while watching the saved `b,c`. One task lamp anchors a deep workshop. A plain three-stripe rug marks the current Learn catalog's Hard difficulty. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

## Review checks

- Confirm b,c remain in the persistent tin after the first output and that the second output holds both in order.
- Confirm request sequence `1,3,1`, output counts `1,2,0`, and an empty final cup.
- Confirm Tya works machine controls and discarded b,c appear only in the near-left trap.
