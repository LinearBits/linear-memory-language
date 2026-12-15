# Snapshot Array — approved Design memory room

> Medium · System Design / Design · O(1) set/snap · O(log u) get · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Length is 3. `set(0,5)`, `snap()` returning id `0`, `set(0,6)`, then `get(0,0)` returns `5`; reported outputs are `[0,5]`.
- The miniature current array shows `[6,0,0]`. Index 0's history holds `(0,5)` then `(1,6)`, while untouched indices retain seeded `(0,0)` pairs.
- The query control selects index 0 at snapshot 0 and lands on the last history pair whose stamp is ≤ 0, yielding old value 5 even while current value is 6.
- Full array copies stacked in the near-left room are the high-memory wrong turn.

### Room direction

Ness, dark-curled in a black jacket with gold badge, works fixed history-search controls inside the open machine and studies the old value. One task lamp anchors a deep workshop. A plain two-stripe rug marks Medium. Scratched brass, split wood, chipped plaster, frayed rug, dented drawer pull, and scuffed floor add small texture.

### Review checks

- Confirm current `[6,0,0]`, index-0 history `(0,5),(1,6)`, query `(0,0)`, and output cups `0,5`.
- Confirm the older value is selected by last stamp ≤ snapshot ID rather than exact-current lookup.
- Confirm Ness operates fixed controls and the full-copy trap remains subordinate near-left.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-snapshot-array",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a array history drawers and a snapshot search control inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "ness",
    "action": "Ness, dark-curled in a black jacket with gold badge, works fixed history-search controls inside the open machine and studies the old value.",
    "face": "Ness studies the old value returned from snapshot zero."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"length\": 3,   \"ops\": [     {\"kind\": \"set\", \"index\": 0, \"val\": 5},     {\"kind\": \"snap\"},     {\"kind\": \"set\", \"index\": 0, \"val\": 6},     {\"kind\": \"get\", \"index\": 0, \"snapId\": 0}   ] }; output: [0, 5].",
  "modifiers": [],
  "props": [],
  "turn": "History search recovers older value",
  "oddity": "The query control selects index 0 at snapshot 0 and lands on the last history pair whose stamp is ≤ 0, yielding old value 5 even while current value is 6.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(1) set/snap · O(log u) get"
  },
  "trap": "Copy the whole array at every snap — memory explodes long before the snapshots run out.",
  "probe": {
    "room": "the deep design workshop with its array history drawers and a snapshot search control",
    "who": "Ness, dark-curled in a black jacket with gold badge, works fixed history-search controls inside the open machine and studies the old value.",
    "impossible": "The query control selects index 0 at snapshot 0 and lands on the last history pair whose stamp is ≤ 0, yielding old value 5 even while current value is 6.",
    "means": "append a snapshot-and-value jar per index only when the value changes, then binary-search that index's jars for the last snapshot at or before the query"
  },
  "notes": "Approved v2.15 painting: Length is 3. set(0,5), snap() returning id 0, set(0,6), then get(0,0) returns 5; reported outputs are [0,5]."
}
```
