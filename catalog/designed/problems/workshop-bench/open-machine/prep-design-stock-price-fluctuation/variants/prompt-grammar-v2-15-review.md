# Stock Price Fluctuation — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- `update(1,10)`, `update(2,5)` makes `maximum() = 10`, `minimum() = 5`, and `current() = 5`; the published output is `[10,5,5]`.
- The central ledger is the source of truth: timestamp 1 holds 10, timestamp 2 holds 5, and the latest-time marker points to 2.
- The red max jar and blue min jar hold price/timestamp slips, checked against the ledger before returning a top slip. A corrected price can leave a stale slip in either jar until it reaches the top.
- Rescanning every price slip at each query is the near-left wrong turn. The two heap jars and timestamp ledger show the lazy-heap design.

## Room direction

Dex, purple-haired in a purple robe, operates two fixed controls at the open machine and reads the three output windows. One task lamp lights the workshop. A plain two-stripe rug marks Medium. Cracked plaster, worn wood grain, tarnished brass, frayed rug pile, scuffed floor, and paper edges provide subordinate texture.

## Review checks

- Confirm the exact two updates, ledger values, latest timestamp 2, and outputs `10,5,5`.
- Confirm the two heap jars have distinct max/min roles and ledger validation is visually legible.
- Confirm the rescanning trap stays subordinate at the near-left door.
