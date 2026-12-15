# Random Pick with Weight — approved Design memory room

> Medium · System Design / Design · O(n) build · O(log n) pick · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Weights `[1,3]` make prefix sums `[1,4]` and four equally likely tickets. Ticket `1` selects index `0`; ticket `4` selects index `1`.
- The miniature ticket ruler gives blue index 0 exactly one slot and amber index 1 exactly three slots. Prefix pegs stand at `1` and `4`; a search caliper chooses the first peg at or beyond each ticket.
- The two physical ticket cups hold `1` and `4`, and their output windows read `0` and `1`. The near-left shelf searched jar by jar is the slower linear-pick trap.

### Room direction

Link, goggles up with chains clipped only to his belt, operates fixed caliper controls inside the open machine and studies ticket 4 at the amber endpoint. One warm task lamp anchors a deep workshop. A plain two-stripe rug marks the current Learn catalog's Medium difficulty. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

### Review checks

- Confirm the one-to-three ribbon widths, tickets `1..4`, prefix endpoints `1,4`, and outputs `0,1`.
- Confirm ticket `4` belongs to the second interval via first prefix ≥ ticket, including the endpoint.
- Confirm Link acts on fixed controls and the sequential-search trap remains near-left.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-random-pick-with-weight",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a weighted ticket ruler with prefix pegs and a search caliper inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "link",
    "action": "Link, goggles up with chains clipped only to his belt, operates fixed caliper controls inside the open machine and studies ticket 4 at the amber endpoint.",
    "face": "Link studies ticket 4 at the amber range endpoint."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"weights\": [1, 3],   \"targets\": [1, 4] }; output: [0, 1].",
  "modifiers": [],
  "props": [],
  "turn": "Ticket falls into weighted prefix range",
  "oddity": "The two physical ticket cups hold 1 and 4, and their output windows read 0 and 1. The near-left shelf searched jar by jar is the slower linear-pick trap.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n) build · O(log n) pick"
  },
  "trap": "Walk the prefix row from the front to find the slice — a linear pick where the sorted row already allows binary search.",
  "probe": {
    "room": "the deep design workshop with its weighted ticket ruler with prefix pegs and a search caliper",
    "who": "Link, goggles up with chains clipped only to his belt, operates fixed caliper controls inside the open machine and studies ticket 4 at the amber endpoint.",
    "impossible": "The two physical ticket cups hold 1 and 4, and their output windows read 0 and 1. The near-left shelf searched jar by jar is the slower linear-pick trap.",
    "means": "accumulate the weights into a prefix row, draw a random ticket in one to the total, and binary-search the first jar that reaches it"
  },
  "notes": "Approved v2.15 painting: Weights [1,3] make prefix sums [1,4] and four equally likely tickets. Ticket 1 selects index 0; ticket 4 selects index 1."
}
```
