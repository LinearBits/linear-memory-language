# Amount of New Area Painted Each Day — approved Design memory room

> Hard · System Design / Design · O((n + C) log C) · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Input: half-open paint intervals `[1,4)` and `[2,5)`.
- Day one paints positions 1, 2, and 3, yielding 3 new units. Day two encounters the already painted positions 2 and 3, then paints position 4, yielding 1 new unit.
- The machine's small jump links advance across previously painted positions in order (`2 → 3 → 4`) before the fresh position is counted. A direct leap from 2 to 5 would miss position 4.
- The two cups hold three blue pieces and one amber piece, preserving the output `[3,1]` without a text label.

### Room direction

A walkable timber paint workshop with a single open bench machine. Bruno, in his canonical black UNO shirt, works both forearms inside the open panel on fixed valves beside the fresh amber stream; the numbered boards and jump links remain miniature internals. One warm work light guides attention from his face to the machine. An unlit lamp, chipped plaster, split bench edge, dented cup, scuffed floor, and frayed three-stripe rug supply small subordinate texture. A boarded, ajar near-left door reveals Destiny repainting an already blue board with a brush, the wrong-turn trap. Green moss and fine gold cross-gusts preserve this room's environmental signature.

### Review checks

- Confirm in the image that the blue interval covers 1–3 and the amber interval covers 2–4, with the only newly amber board at 4.
- Confirm Bruno's hands are on the machine controls rather than manipulating the miniature boards or links.
- Confirm the jump arrows read 2 → 3 → 4, the rug has three stripes for the current Learn catalog's Hard difficulty, and the trap stays in the near flank.
- Keep all wording out of the image except the allowed board numerals and canonical UNO costume text.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-amount-of-new-area-painted-each-day",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a paint machine with numbered boards and jump links inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "bruno",
    "action": "Bruno, in his canonical black UNO shirt, works both forearms inside the open panel on fixed valves beside the fresh amber stream; the numbered boards and jump links remain miniature internals.",
    "face": "Bruno watches the fresh amber paint after the jump skips old coverage."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: [[1,4],[2,5]]; output: [3, 1].",
  "modifiers": [],
  "props": [],
  "turn": "Jump links skip already-painted cells",
  "oddity": "The machine's small jump links advance across previously painted positions in order (2 → 3 → 4) before the fresh position is counted. A direct leap from 2 to 5 would miss position 4.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O((n + C) log C)"
  },
  "trap": "Paint cell by cell for every day — the repeated walk over already-painted ground the jump pointers erase.",
  "probe": {
    "room": "the deep design workshop with its paint machine with numbered boards and jump links",
    "who": "Bruno, in his canonical black UNO shirt, works both forearms inside the open panel on fixed valves beside the fresh amber stream; the numbered boards and jump links remain miniature internals.",
    "impossible": "The machine's small jump links advance across previously painted positions in order (2 → 3 → 4) before the fresh position is counted. A direct leap from 2 to 5 would miss position 4.",
    "means": "a next-unpainted map; find(position) with path compression so a painted run is skipped in one hop; count only the cells actually painted"
  },
  "notes": "Approved v2.15 painting: Input: half-open paint intervals [1,4) and [2,5)."
}
```
