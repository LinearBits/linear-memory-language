# Meeting Rooms III — approved Design memory room

> Hard · System Design / Design · O(m log m + m log n) · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The published meetings are `[0,10)`, `[1,5)`, `[2,7)`, `[3,4)` across two rooms. Room 0 wins the most-booked tie.
- Room 0's miniature blue schedule is `[0,10)` then `[10,11)`. Room 1's amber schedule is `[1,5)` then `[5,10)`, preserving the delayed `[2,7)` meeting's length of 5.
- Both room tally boxes read `2`; at the final equal release time 10, the smaller room ID 0 takes the last one-unit meeting, and the output cup reads `0`.
- The two small key racks stand for free rooms ordered by number and busy rooms ordered by `(end,room)`. The near-left stack of newly built rooms shows the wrong turn of opening a new room for every meeting.

### Room direction

Bruno, bald and bearded in the canonical black UNO shirt, works fixed rack controls in an open machine while looking at the tie. The ribbons and keys remain miniature internals. One work lamp anchors a deep workshop. A neutral three-stripe rug marks the current Learn catalog's Hard difficulty. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add subordinate texture.

### Review checks

- Confirm all four original meeting tickets, both delayed end times, room counts `2,2`, and output `0`.
- Confirm the second amber ribbon spans 5 through 10 rather than ending at its original 7.
- Confirm Bruno uses machine controls and the extra-room trap remains near-left and subordinate.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-meeting-rooms-iii",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a two room schedule racks with release keys and booking tallies inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "bruno",
    "action": "Bruno, bald and bearded in the canonical black UNO shirt, works fixed rack controls in an open machine while looking at the tie.",
    "face": "Bruno looks at the equal booking tallies and the smaller room ID."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"n\": 2,   \"meetings\": [     [0, 10],     [1, 5],     [2, 7],     [3, 4]   ] }; output: room 0.",
  "modifiers": [],
  "props": [],
  "turn": "Delayed meeting keeps duration and tie",
  "oddity": "Both room tally boxes read 2; at the final equal release time 10, the smaller room ID 0 takes the last one-unit meeting, and the output cup reads 0.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m log m + m log n)"
  },
  "trap": "Open a brand-new room for every meeting instead of reusing the ones that have already finished.",
  "probe": {
    "room": "the deep design workshop with its two room schedule racks with release keys and booking tallies",
    "who": "Bruno, bald and bearded in the canonical black UNO shirt, works fixed rack controls in an open machine while looking at the tie.",
    "impossible": "Both room tally boxes read 2; at the final equal release time 10, the smaller room ID 0 takes the last one-unit meeting, and the output cup reads 0.",
    "means": "free every room whose end has passed, take the lowest-numbered free one, else wait for the earliest to free and keep the meeting's full length"
  },
  "notes": "Approved v2.15 painting: The published meetings are [0,10), [1,5), [2,7), [3,4) across two rooms. Room 0 wins the most-booked tie."
}
```
