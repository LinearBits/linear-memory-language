# Design Parking System — approved Design memory room

> Easy · System Design / Design · O(1) · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Start capacities are big `1`, medium `1`, small `0`. The arrivals are `1, 2, 1, 3` and the results are `true, true, false, false`.
- Three independent numbered lanes stand for the only state needed: remaining spaces for each type. The upper counters read `0, 0, 0` after the first two arrivals use their matching spaces.
- The first blue type-1 and yellow type-2 miniature cars have passed their gates. A second blue type-1 and a green type-3 car face lowered gates. Four small result lenses read green, green, red, red in arrival order.
- A pile of old car records in the boarded near-left side room depicts the wrong approach of rescanning all parked cars for each arrival.

### Room direction

Tya, with her high ponytail and pink hoodie, operates fixed gate controls inside a single open cabinet and reacts to the refused third arrival. The model cars and counters remain small internals. One work lamp leads the eye to her face and the gates. A plain one-stripe rug marks Easy difficulty. Scratched brass, split cabinet wood, chipped plaster, a frayed rug edge, dented cup, and scuffed floor provide subordinate texture.

### Review checks

- Confirm lane labels and input tokens read `1, 2, 3` and `1, 2, 1, 3` respectively; the four result lenses must remain green, green, red, red.
- Confirm the two accepted cars stay behind their own gates, while the two refused cars remain outside.
- Confirm both of Tya's forearms connect to her body and touch fixed controls, with no stray hand or second focal actor.
- Keep lettering to the allowed single numerals and the canonical single-letter costume mark.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-design-parking-system",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a three-lane parking gate cabinet with remaining-space counters inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "tya",
    "action": "Tya, with her high ponytail and pink hoodie, operates fixed gate controls inside a single open cabinet and reacts to the refused third arrival.",
    "face": "Tya reacts to the third car being refused at its empty lane."
  },
  "support": [],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"big\": 1,   \"medium\": 1,   \"small\": 0,   \"cars\": [1, 2, 1, 3] }; output: [true, true, false, false].",
  "modifiers": [],
  "props": [],
  "turn": "Matching gate spends one space",
  "oddity": "The first blue type-1 and yellow type-2 miniature cars have passed their gates. A second blue type-1 and a green type-3 car face lowered gates. Four small result lenses read green, green, red, red in arrival order.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Keep a list of every parked car and count matches on each arrival — a scan where one counter suffices.",
  "probe": {
    "room": "the deep design workshop with its three-lane parking gate cabinet with remaining-space counters",
    "who": "Tya, with her high ponytail and pink hoodie, operates fixed gate controls inside a single open cabinet and reacts to the refused third arrival.",
    "impossible": "The first blue type-1 and yellow type-2 miniature cars have passed their gates. A second blue type-1 and a green type-3 car face lowered gates. Four small result lenses read green, green, red, red in arrival order.",
    "means": "one counter per car type; if that type's count is zero return false, else decrement and return true"
  },
  "notes": "Approved v2.15 painting: Start capacities are big 1, medium 1, small 0. The arrivals are 1, 2, 1, 3 and the results are true, true, false, false."
}
```
