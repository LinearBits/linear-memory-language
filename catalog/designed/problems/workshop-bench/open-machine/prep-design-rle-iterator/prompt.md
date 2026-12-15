# RLE Iterator — approved Design memory room

> Medium · System Design / Design · O(r + calls) total · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Encoded pairs are `(3,0)`, `(2,2)`, `(1,1)`. `next(4)` consumes three zeros and one 2, returning 2 while leaving one 2. `next(2)` consumes that saved 2 and the final 1, returning 1.
- Three miniature reels retain counts and values without expanding the stream. A small `1` marker at the middle reel records its leftover after the first call.
- Input request coins read `4,2`; output windows read `2,1`. The near-left pile of unwound frames is the wrong turn of expanding all counts into a flat list.

### Room direction

Leo, with huge glasses, olive jacket, and oversized boots, works fixed reel controls inside the open machine and recognizes the partly spent middle reel. One task lamp anchors a deep workshop. A plain two-stripe rug marks the current Learn catalog's Medium difficulty. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

### Review checks

- Confirm the exact three count/value pairs and the leftover `1` on `(2,2)` after `next(4)`.
- Confirm the two request/output pairs `4 → 2` and `2 → 1` without a fully expanded main-scene array.
- Confirm Leo uses fixed controls and the expanded-reel trap remains subordinate near-left.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-rle-iterator",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a three counted run reels and a persistent cursor inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "leo",
    "action": "Leo, with huge glasses, olive jacket, and oversized boots, works fixed reel controls inside the open machine and recognizes the partly spent middle reel.",
    "face": "Leo recognizes the partly spent middle run reel."
  },
  "support": [],
  "cast": [
    "leo"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: [3,0,2,2,1,1] · next 4,2; output: [2, 1].",
  "modifiers": [],
  "props": [],
  "turn": "Reel keeps residual count between calls",
  "oddity": "Input request coins read 4,2; output windows read 2,1. The near-left pile of unwound frames is the wrong turn of expanding all counts into a flat list.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(r + calls) total"
  },
  "trap": "Expand the encoding into a flat run of values and index into it — the counts can be enormous and the run never fits.",
  "probe": {
    "room": "the deep design workshop with its three counted run reels and a persistent cursor",
    "who": "Leo, with huge glasses, olive jacket, and oversized boots, works fixed reel controls inside the open machine and recognizes the partly spent middle reel.",
    "impossible": "Input request coins read 4,2; output windows read 2,1. The near-left pile of unwound frames is the wrong turn of expanding all counts into a flat list.",
    "means": "subtract the request from the front pair's count; when that count is spent, skip two positions to the next pair; the value beside the count is the answer"
  },
  "notes": "Approved v2.15 painting: Encoded pairs are (3,0), (2,2), (1,1). next(4) consumes three zeros and one 2, returning 2 while leaving one 2. next(2) consumes that saved 2 and the final 1, returning 1."
}
```
