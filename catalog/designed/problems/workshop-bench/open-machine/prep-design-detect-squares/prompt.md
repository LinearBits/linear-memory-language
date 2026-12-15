# Detect Squares — approved Design memory room

> Medium · System Design / Design · O(1) add · O(p) count · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The published operations add `(0,0)`, `(0,1)`, `(1,0)` and count at query `(1,1)`, returning `1`.
- The miniature pegboard shows three blue stored points and one distinct amber query point. The amber query-to-`(0,0)` diagonal fixes the other two corners, and brass side bars close one unit square.
- Each stored point has a count-`1` tally and the output niche shows `1`; the query point is visually distinct because it is not required to have been added.
- The near-left room's piles of point triplets depict the slower wrong turn of trying every triple rather than selecting a diagonal candidate and multiplying corner counts.

### Room direction

H, the tall dad in navy with a star badge, holds a fixed brass selector at the open machine and narrows his eye toward the diagonal. The board and pegs remain miniature internals. A work lamp anchors a deep workshop. A neutral two-stripe rug marks Medium difficulty. Chipped plaster, nicked brass, split cabinet wood, frayed rug fringe, cracked clay cup, and scuffed floor add subordinate texture.

### Review checks

- Confirm exactly three stored blue pegs at the published coordinates and a separate amber query peg at `(1,1)`.
- Confirm the diagonal and both forced corners form an axis-aligned square of positive area; output remains `1`.
- Confirm H acts on a cabinet control rather than directly moving the miniature pegs.
- Keep the triple-search trap subordinate in the near flank and all visible lettering to single numerals.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-detect-squares",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a point pegboard with a diagonal selector and square bars inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "h",
    "action": "H, the tall dad in navy with a star badge, holds a fixed brass selector at the open machine and narrows his eye toward the diagonal.",
    "face": "H narrows one eye toward the diagonal that closes the square."
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"ops\": [     {\"kind\": \"add\", \"point\": [0, 0]},     {\"kind\": \"add\", \"point\": [0, 1]},     {\"kind\": \"add\", \"point\": [1, 0]},     {\"kind\": \"count\", \"point\": [1, 1]}   ] }; output: 1.",
  "modifiers": [],
  "props": [],
  "turn": "Diagonal fixes two remaining corners",
  "oddity": "Each stored point has a count-1 tally and the output niche shows 1; the query point is visually distinct because it is not required to have been added.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(1) add · O(p) count"
  },
  "trap": "Try every triple of stored points as three corners — the cubic search the diagonal rule removes.",
  "probe": {
    "room": "the deep design workshop with its point pegboard with a diagonal selector and square bars",
    "who": "H, the tall dad in navy with a star badge, holds a fixed brass selector at the open machine and narrows his eye toward the diagonal.",
    "impossible": "Each stored point has a count-1 tally and the output niche shows 1; the query point is visually distinct because it is not required to have been added.",
    "means": "count points in a map; for each stored point on a true diagonal from the query, multiply the three corner counts and add"
  },
  "notes": "Approved v2.15 painting: The published operations add (0,0), (0,1), (1,0) and count at query (1,1), returning 1."
}
```
