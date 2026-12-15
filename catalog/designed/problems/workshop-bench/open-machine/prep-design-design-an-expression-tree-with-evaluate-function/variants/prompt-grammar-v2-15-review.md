# Design an Expression Tree — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- Postfix input is `3 4 + 2 ×`; the built tree has root `×`, left child `+` with leaves `3` and `4`, and right child `2`. Evaluation gives `14`.
- The lower miniature input strip preserves token order. The five tree nodes preserve left and right operand order, and the output window shows `14`.
- Badger's small left-branch descent depicts recursive depth-first evaluation of the completed tree; the near-left pile of duplicated token strips depicts wasteful reparsing on every evaluate call.

## Room direction

Link, goggles up and chains clipped to his belt, operates fixed builder controls inside the open cabinet, without holding chains or directly moving the miniature nodes. Badger is subordinate inside the tree. One overhead task lamp anchors a deep workshop. A plain two-stripe rug marks Medium. Worn hinge brass, split cabinet wood, chipped plaster, frayed rug, cracked cup, and scuffed floor add small texture.

## Review checks

- Confirm the exact tree topology and postfix order remain readable; reversing the children changes the problem's teaching contract.
- Confirm the result is `14`, Badger descends left first, and the repeated-parse trap stays near-left.
- Keep all visible text to numerals and arithmetic symbols.
