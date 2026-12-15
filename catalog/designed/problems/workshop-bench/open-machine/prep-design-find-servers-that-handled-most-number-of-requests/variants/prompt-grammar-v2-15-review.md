# Find Servers That Handled Most Requests — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- The published sample has `k=3`, arrivals `1,2,3,4,5`, loads `5,1,4,3,2`, and busiest output `[1]`.
- Requests 0, 1, and 2 start on servers 0, 1, and 2. Server 1 frees at time 3 and takes request 3 after its target server 0 is busy. At time 5, server 0 is busy until 6 and servers 1 and 2 until 7, so request 4 is dropped.
- The miniature machine has hooks `0,1,2`, busy-until tiles `6,7,7`, handling tallies `1,2,1`, four accepted request coins and one red dropped coin. The output cup holds only `1`.
- A compact expiry rack and circular ordered free register depict freeing completed jobs before choosing the first free server at or after `i mod k`, wrapping once. The near-left row of hooks searched by hand is the slow wrong turn.

## Room direction

Bruno, bald and bearded in the canonical black UNO shirt, works fixed controls inside the single open cabinet and reacts to the dropped fifth request. The hooks and requests stay miniature internals. One bright work lamp anchors a deep workshop. A plain three-stripe rug marks Hard. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and dusty floor add small texture.

## Review checks

- Confirm the three tallies read `1,2,1` under hooks `0,1,2`; the expiry tiles read `6,7,7`.
- Confirm request `4` is the only red dropped coin and the output cup reads `1`.
- Confirm only Bruno's main face is visible, with the manual hook scan quiet behind the near-left trap door.
