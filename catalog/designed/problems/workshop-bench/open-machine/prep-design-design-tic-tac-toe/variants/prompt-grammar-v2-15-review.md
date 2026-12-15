# Design Tic-Tac-Toe — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- The published 3×3 moves put player 1 at `(0,0)`, `(0,1)`, `(0,2)` and player 2 at `(1,0)`, `(1,1)`. The returns are `[0,0,0,0,1]`.
- The machine's board shows that final state. The row counter beside the first row has three blue beads at its winning end; the second row has two red beads in the opposite direction. The output lip reads `0,0,0,0,1`.
- Each move updates only its row, column, and eligible diagonals with `+1` or `−1`; the winner appears when a line reaches absolute count `3`.
- The near-left door's repeatedly marked board and magnifier depict the wasteful full-board rescan.

## Room direction

Dex, the purple-haired boy wizard in his rune-covered coat, presses fixed counter controls inside the open machine and reacts with Eureka wonder at the top-row result. The 3×3 board and bead rods are miniature internals. One warm work light anchors a deep workshop. A simple two-stripe rug marks Medium difficulty. Small details include chipped plaster, nicked brass, split base wood, frayed rug, dusty floor, and worn hatch paint.

## Review checks

- Confirm exactly three blue tokens in the top row, two red tokens in the first two middle-row cells, and an empty bottom row.
- Confirm the top rod has three blue beads, the second has two red beads, and the output sequence ends in `1`.
- Confirm both of Dex's hands operate fixed controls rather than moving miniature tokens.
- Confirm the side-door trap and subordinate texture do not compete with the open machine.
