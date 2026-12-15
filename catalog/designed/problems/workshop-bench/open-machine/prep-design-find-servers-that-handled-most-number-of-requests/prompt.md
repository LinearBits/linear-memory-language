# Find Servers That Handled Most Number of Requests — approved Design memory room

> Hard · System Design / Design · O(k + n log k) · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The published sample has `k=3`, arrivals `1,2,3,4,5`, loads `5,1,4,3,2`, and busiest output `[1]`.
- Requests 0, 1, and 2 start on servers 0, 1, and 2. Server 1 frees at time 3 and takes request 3 after its target server 0 is busy. At time 5, server 0 is busy until 6 and servers 1 and 2 until 7, so request 4 is dropped.
- The miniature machine has hooks `0,1,2`, busy-until tiles `6,7,7`, handling tallies `1,2,1`, four accepted request coins and one red dropped coin. The output cup holds only `1`.
- A compact expiry rack and circular ordered free register depict freeing completed jobs before choosing the first free server at or after `i mod k`, wrapping once. The near-left row of hooks searched by hand is the slow wrong turn.

### Room direction

Bruno, bald and bearded in the canonical black UNO shirt, works fixed controls inside the single open cabinet and reacts to the dropped fifth request. The hooks and requests stay miniature internals. One bright work lamp anchors a deep workshop. A plain three-stripe rug marks Hard. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and dusty floor add small texture.

### Review checks

- Confirm the three tallies read `1,2,1` under hooks `0,1,2`; the expiry tiles read `6,7,7`.
- Confirm request `4` is the only red dropped coin and the output cup reads `1`.
- Confirm only Bruno's main face is visible, with the manual hook scan quiet behind the near-left trap door.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-find-servers-that-handled-most-number-of-requests",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a three server hooks with busy-until tiles and handling tallies inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "bruno",
    "action": "Bruno, bald and bearded in the canonical black UNO shirt, works fixed controls inside the single open cabinet and reacts to the dropped fifth request.",
    "face": "Bruno reacts to the fifth request being dropped when every server is busy."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: k=3, arrival=[1,2,3,4,5], load=[5,1,4,3,2]; output: [1].",
  "modifiers": [],
  "props": [],
  "turn": "Next free server accepts eligible request",
  "oddity": "The miniature machine has hooks 0,1,2, busy-until tiles 6,7,7, handling tallies 1,2,1, four accepted request coins and one red dropped coin. The output cup holds only 1.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(k + n log k)"
  },
  "trap": "Walk all k servers from the request's own index on every arrival instead of keeping the free ones ordered.",
  "probe": {
    "room": "the deep design workshop with its three server hooks with busy-until tiles and handling tallies",
    "who": "Bruno, bald and bearded in the canonical black UNO shirt, works fixed controls inside the single open cabinet and reacts to the dropped fifth request.",
    "impossible": "The miniature machine has hooks 0,1,2, busy-until tiles 6,7,7, handling tallies 1,2,1, four accepted request coins and one red dropped coin. The output cup holds only 1.",
    "means": "free the servers whose finish time has passed, take the next free hook going round, count each hook's takes, drop the request when none is free"
  },
  "notes": "Approved v2.15 painting: The published sample has k=3, arrivals 1,2,3,4,5, loads 5,1,4,3,2, and busiest output [1]."
}
```
