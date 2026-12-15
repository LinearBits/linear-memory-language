# My Calendar I — approved Design memory room

> Medium · System Design / Design · O(n) per booking · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Booking `[10,20)` is accepted, `[15,25)` overlaps it and is refused, and `[20,30)` touches the first at 20 without sharing interior, so it is accepted. Outputs are `true,false,true`.
- The miniature rail retains blue `[10,20)` and green `[20,30)` end-to-end. Red `[15,25)` remains outside the accepted rail behind a closed gate.
- Open right-end caps make the half-open interval rule visible. Green, red, green lenses preserve the three decisions.
- The near-left mass of already pinned ribbons being untangled shows the wrong turn of inserting before testing overlap.

### Room direction

Tya, with her canonical pink hoodie and T tee, works a fixed overlap-test control inside the open cabinet and looks at the touching endpoint. The booking strips remain miniature internals. One task light anchors the deep workshop. A plain two-stripe rug marks the current Learn catalog's Medium difficulty. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

### Review checks

- Confirm accepted strips touch only at `20`, with red `[15,25)` excluded from the stored rail.
- Confirm output lenses read green, red, green and no second text competes with the intervals.
- Confirm the tangled-strip trap stays near-left and subordinate.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-my-calendar-i",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a half-open booking rail with an overlap gate inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "tya",
    "action": "Tya, with her canonical pink hoodie and T tee, works a fixed overlap-test control inside the open cabinet and looks at the touching endpoint.",
    "face": "Tya watches two accepted bookings touch at an open endpoint."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"books\": [     [10, 20],     [15, 25],     [20, 30]   ] }; output: true, false, true.",
  "modifiers": [],
  "props": [],
  "turn": "Touching open ends allow booking",
  "oddity": "Open right-end caps make the half-open interval rule visible. Green, red, green lenses preserve the three decisions.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n) per booking"
  },
  "trap": "Add the booking first and try to unpick the clash afterwards.",
  "probe": {
    "room": "the deep design workshop with its half-open booking rail with an overlap gate",
    "who": "Tya, with her canonical pink hoodie and T tee, works a fixed overlap-test control inside the open cabinet and looks at the touching endpoint.",
    "impossible": "Open right-end caps make the half-open interval rule visible. Green, red, green lenses preserve the three decisions.",
    "means": "test the new interval against every stored one; if start < other end and other start < end, refuse, else keep it"
  },
  "notes": "Approved v2.15 painting: Booking [10,20) is accepted, [15,25) overlaps it and is refused, and [20,30) touches the first at 20 without sharing interior, so it is accepted. Outputs are true,false,true."
}
```
