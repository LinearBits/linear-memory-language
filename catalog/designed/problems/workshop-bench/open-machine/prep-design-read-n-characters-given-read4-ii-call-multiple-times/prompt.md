# Read N Characters Given Read4 II - Call Multiple Times — approved Design memory room

> Hard · System Design / Design · O(n) per read · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The file chunk is `abc`; sequential read requests are `1,3,1`. Outputs are `(1,a)`, `(2,bc)`, then `(0,empty)`.
- A miniature four-slot tin has delivered `a` to the first cup while `b,c` remain in its slots across calls. The next request drains `b,c` into the second cup; a final request sees EOF and returns zero.
- Three request coins read `1,3,1`; three output cups show counts `1,2,0` with letter tiles `a`, `bc`, and none respectively.
- The near-left fresh read4 scoop dumping b,c on the floor depicts the wrong turn that loses an unread suffix.

### Room direction

Tya, in her pink hoodie and T tee, works fixed tin-drain controls inside the open machine while watching the saved `b,c`. One task lamp anchors a deep workshop. A plain three-stripe rug marks the current Learn catalog's Hard difficulty. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

### Review checks

- Confirm b,c remain in the persistent tin after the first output and that the second output holds both in order.
- Confirm request sequence `1,3,1`, output counts `1,2,0`, and an empty final cup.
- Confirm Tya works machine controls and discarded b,c appear only in the near-left trap.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-read-n-characters-given-read4-ii-call-multiple-times",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a four-slot read tin with saved letters and three output cups inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "tya",
    "action": "Tya, in her pink hoodie and T tee, works fixed tin-drain controls inside the open machine while watching the saved b,c.",
    "face": "Tya watches b and c remain saved across read calls."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"chunks\": [\"abc\"],   \"reads\": [1, 3, 1] }; output: [   {\"count\": 1, \"text\": \"a\"},   {\"count\": 2, \"text\": \"bc\"},   {\"count\": 0, \"text\": \"\"} ].",
  "modifiers": [],
  "props": [],
  "turn": "Saved letters cross sequential read calls",
  "oddity": "Three request coins read 1,3,1; three output cups show counts 1,2,0 with letter tiles a, bc, and none respectively.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n) per read"
  },
  "trap": "Call read4 fresh on every read and drop whatever the caller did not ask for — the next call silently loses those characters.",
  "probe": {
    "room": "the deep design workshop with its four-slot read tin with saved letters and three output cups",
    "who": "Tya, in her pink hoodie and T tee, works fixed tin-drain controls inside the open machine while watching the saved b,c.",
    "impossible": "Three request coins read 1,3,1; three output cups show counts 1,2,0 with letter tiles a, bc, and none respectively.",
    "means": "drain the saved four-slot buffer first, refill it with read4 only when it is empty, copy up to n, and keep the unread suffix for next time"
  },
  "notes": "Approved v2.15 painting: The file chunk is abc; sequential read requests are 1,3,1. Outputs are (1,a), (2,bc), then (0,empty)."
}
```
