# Find Median from Data Stream — approved Design memory room

> Hard · System Design / Design · O(log n) add · O(1) median · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Input arrives as `1,2,3,4,5`; medians after each insertion are `1,1.5,2,2.5,3`.
- The final low max-heap dome holds `1,2,3` with `3` on top, while the high min-heap dome holds `4,5` with `4` on top. Low has one extra element, so the final median window shows `3`.
- Crossed internal transfer bars and fixed controls depict the two-stage add: push into low, move its top to high, then move high's top back when high is larger.
- The near-left repeated shelves of sorted stones show the slow alternative of sorting the entire stream after each insertion.

### Room direction

Link, goggles up and chains clipped only at his belt, operates two fixed controls inside an open front service hatch while looking at the low heap's top. The two glass domes and numbered stones stay miniature internals. One bright work lamp anchors a deep workshop. A neutral three-stripe rug marks the current Learn catalog's Hard difficulty. Scratched glass, worn brass, split cabinet foot, chipped plaster, frayed rug, and scuffed floor provide small texture.

### Review checks

- Confirm both final heap memberships and the full five-result sequence, including fractional `1.5` and `2.5`.
- Confirm the low and high top values are respectively `3` and `4`, and neither heap has more than one extra item.
- Confirm Link's hands operate fixed controls without touching stones or glass; no unattached hand may remain.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-find-median-from-data-stream",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a low and high heap domes with a median window inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "link",
    "action": "Link, goggles up and chains clipped only at his belt, operates two fixed controls inside an open front service hatch while looking at the low heap's top.",
    "face": "Link watches the low heap top that supplies the final median."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"nums\": [1, 2, 3, 4, 5] }; output: [1, 1.5, 2, 2.5, 3].",
  "modifiers": [],
  "props": [],
  "turn": "Balanced heaps expose middle value",
  "oddity": "Crossed internal transfer bars and fixed controls depict the two-stage add: push into low, move its top to high, then move high's top back when high is larger.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(log n) add · O(1) median"
  },
  "trap": "Sort the whole collection again after every insertion just to read the middle.",
  "probe": {
    "room": "the deep design workshop with its low and high heap domes with a median window",
    "who": "Link, goggles up and chains clipped only at his belt, operates two fixed controls inside an open front service hatch while looking at the low heap's top.",
    "impossible": "Crossed internal transfer bars and fixed controls depict the two-stage add: push into low, move its top to high, then move high's top back when high is larger.",
    "means": "push, pop the top across to the other heap, rebalance; the median is the top or the two tops averaged"
  },
  "notes": "Approved v2.15 painting: Input arrives as 1,2,3,4,5; medians after each insertion are 1,1.5,2,2.5,3."
}
```
