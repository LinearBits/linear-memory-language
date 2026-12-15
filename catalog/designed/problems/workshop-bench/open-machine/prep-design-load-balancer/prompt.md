# Load balancer — approved Design memory room

> Easy · System Design / Design · O(1) next · O(n) add/remove · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Start with servers `A,B`. Three `next` calls return `A,B,A`; appending `C` does not move the cursor, so the following `next` returns `B`.
- The miniature turntable holds `A,B,C` in order under a fixed pointer at `B`. Four separate output coins read `A,B,A,B`.
- Serving reads the current card before stepping modulo the current pool size; the newly appended `C` waits after `B` on this lap.
- The near-left load gauges being scanned for least-loaded backend depict a different, unnecessary search strategy.

### Room direction

H, tall in navy with a gold star badge, works fixed pointer controls inside the open cabinet and appraises the card under the pointer. The cards remain miniature internals. One work lamp anchors the deep workshop. A plain one-stripe rug marks the current Learn catalog's Easy difficulty. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

### Review checks

- Confirm the server order `A,B,C`, fixed pointer at `B`, and four output coins `A,B,A,B`.
- Confirm H's hands operate cabinet controls without touching the mini cards.
- Confirm the side-gauge trap remains near-left and visually subordinate.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-load-balancer",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a server turntable with a fixed round-robin pointer inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "h",
    "action": "H, tall in navy with a gold star badge, works fixed pointer controls inside the open cabinet and appraises the card under the pointer.",
    "face": "H appraises server B under the unchanged round-robin pointer."
  },
  "support": [],
  "cast": [
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"servers\": [\"A\", \"B\"],   \"ops\": [     {\"kind\": \"next\"},     {\"kind\": \"next\"},     {\"kind\": \"next\"},     {\"kind\": \"add\", \"server\": \"C\"},     {\"kind\": \"next\"}   ] }; output: A, B, A, B.",
  "modifiers": [],
  "props": [],
  "turn": "Pointer advances after serving current backend",
  "oddity": "Serving reads the current card before stepping modulo the current pool size; the newly appended C waits after B on this lap.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1) next · O(n) add/remove"
  },
  "trap": "Rescan every backend for the least loaded one on each request instead of just stepping the index.",
  "probe": {
    "room": "the deep design workshop with its server turntable with a fixed round-robin pointer",
    "who": "H, tall in navy with a gold star badge, works fixed pointer controls inside the open cabinet and appraises the card under the pointer.",
    "impossible": "Serving reads the current card before stepping modulo the current pool size; the newly appended C waits after B on this lap.",
    "means": "serve servers[index], then index = (index + 1) mod length — the pointer wraps, nothing is searched"
  },
  "notes": "Approved v2.15 painting: Start with servers A,B. Three next calls return A,B,A; appending C does not move the cursor, so the following next returns B."
}
```
