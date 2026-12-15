# Sequentially Ordinal Rank Tracker — approved Design memory room

> Hard · System Design / Design · O(log n) add · O(log n) get · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The sample adds bradford score 2, branta score 3, alameda score 3, then two gets return alameda and branta.
- Single-letter name pouches encode A=alameda, B=branta, C=bradford. The selected worst-first heap holds A/3 and B/3 with B at its root before the second get; the candidate best-first heap holds C/2.
- Output coins read A then B. The rank rope and get counter `2` show the border moving one rank per get. Equal score 3 favors alphabetically smaller A before B.
- The near-left heap of cards being fully sorted for every get is the slow wrong turn.
- The two heaps implement `O(log n)` add and get, matching the published Go solution and memory card.

### Room direction

H, the tall dad in navy with a star badge, works fixed heap-transfer levers inside the open machine and appraises B at the selected root. One task lamp anchors a deep workshop. A plain three-stripe rug marks the current Learn catalog's Hard difficulty. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

### Review checks

- Confirm A/3 and B/3 on selected side, C/2 on candidate side, and output A then B.
- Confirm H touches fixed controls, and the re-sort trap remains near-left and subordinate.
- Confirm the room copy teaches heap transfer and `O(log n)` add and get.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-sequentially-ordinal-rank-tracker",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a selected and candidate rank heaps joined by a moving border inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "h",
    "action": "H, the tall dad in navy with a star badge, works fixed heap-transfer levers inside the open machine and appraises B at the selected root.",
    "face": "H appraises the next ranked name at the selected heap root."
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"ops\": [     {\"kind\": \"add\", \"name\": \"bradford\", \"score\": 2},     {\"kind\": \"add\", \"name\": \"branta\", \"score\": 3},     {\"kind\": \"add\", \"name\": \"alameda\", \"score\": 3},     {\"kind\": \"get\"},     {\"kind\": \"get\"}   ] }; output: [\"alameda\", \"branta\"].",
  "modifiers": [],
  "props": [],
  "turn": "Heap border advances after each get",
  "oddity": "Output coins read A then B. The rank rope and get counter 2 show the border moving one rank per get. Equal score 3 favors alphabetically smaller A before B.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(log n) add · O(log n) get"
  },
  "trap": "Re-sort the whole collection on every query — an O(n log n) get instead of balancing the two heaps in O(log n).",
  "probe": {
    "room": "the deep design workshop with its selected and candidate rank heaps joined by a moving border",
    "who": "H, the tall dad in navy with a star badge, works fixed heap-transfer levers inside the open machine and appraises B at the selected root.",
    "impossible": "Output coins read A then B. The rank rope and get counter 2 show the border moving one rank per get. Equal score 3 favors alphabetically smaller A before B.",
    "means": "keep the best queried-rank frontier in a worst-first selected heap and the rest in a best-first candidate heap; each get reads the selected root and advances that frontier"
  },
  "notes": "Approved v2.15 painting: The sample adds bradford score 2, branta score 3, alameda score 3, then two gets return alameda and branta."
}
```
