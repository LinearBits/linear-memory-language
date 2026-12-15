# Stock Price Fluctuation — approved Design memory room

> Medium · System Design / Design · O(log n) update · O(log n) amortized min/max · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- `update(1,10)`, `update(2,5)` makes `maximum() = 10`, `minimum() = 5`, and `current() = 5`; the published output is `[10,5,5]`.
- The central ledger is the source of truth: timestamp 1 holds 10, timestamp 2 holds 5, and the latest-time marker points to 2.
- The red max jar and blue min jar hold price/timestamp slips, checked against the ledger before returning a top slip. A corrected price can leave a stale slip in either jar until it reaches the top.
- Rescanning every price slip at each query is the near-left wrong turn. The two heap jars and timestamp ledger show the lazy-heap design.

### Room direction

Dex, purple-haired in a purple robe, operates two fixed controls at the open machine and reads the three output windows. One task lamp lights the workshop. A plain two-stripe rug marks Medium. Cracked plaster, worn wood grain, tarnished brass, frayed rug pile, scuffed floor, and paper edges provide subordinate texture.

### Review checks

- Confirm the exact two updates, ledger values, latest timestamp 2, and outputs `10,5,5`.
- Confirm the two heap jars have distinct max/min roles and ledger validation is visually legible.
- Confirm the rescanning trap stays subordinate at the near-left door.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-stock-price-fluctuation",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a timestamp price ledger beside max and min jars inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "dex",
    "action": "Dex, purple-haired in a purple robe, operates two fixed controls at the open machine and reads the three output windows.",
    "face": "Dex reads the current, maximum, and minimum output windows."
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"ops\": [     {\"kind\": \"update\", \"timestamp\": 1, \"price\": 10},     {\"kind\": \"update\", \"timestamp\": 2, \"price\": 5},     {\"kind\": \"maximum\"},     {\"kind\": \"minimum\"},     {\"kind\": \"current\"}   ] }; output: [10, 5, 5].",
  "modifiers": [],
  "props": [],
  "turn": "Ledger invalidates stale price tops",
  "oddity": "The red max jar and blue min jar hold price/timestamp slips, checked against the ledger before returning a top slip. A corrected price can leave a stale slip in either jar until it reaches the top.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(log n) update · O(log n) amortized min/max"
  },
  "trap": "Rescan every timestamp to find the extreme on each query — O(n) work instead of checking the lazy heap top against the timestamp ledger.",
  "probe": {
    "room": "the deep design workshop with its timestamp price ledger beside max and min jars",
    "who": "Dex, purple-haired in a purple robe, operates two fixed controls at the open machine and reads the three output windows.",
    "impossible": "The red max jar and blue min jar hold price/timestamp slips, checked against the ledger before returning a top slip. A corrected price can leave a stale slip in either jar until it reaches the top.",
    "means": "the timestamp map is the truth; each update adds a slip to the max and min heaps, and each query discards stale heap tops until the map confirms one"
  },
  "notes": "Approved v2.15 painting: update(1,10), update(2,5) makes maximum() = 10, minimum() = 5, and current() = 5; the published output is [10,5,5]."
}
```
