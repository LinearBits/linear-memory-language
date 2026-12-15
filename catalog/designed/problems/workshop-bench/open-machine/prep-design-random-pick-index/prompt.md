# Random Pick Index — approved Design memory room

> Medium · System Design / Design · O(n) per pick · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The published array is `[1,2,3,3,3]`; picking target `3` can return indices `2,3,4`, and the sample run returns `3`.
- The miniature five-slot track labels indices `0..4` above values `1,2,3,3,3`; only slots 2, 3, and 4 glow as matches. A running count reads `3`.
- One reservoir chair holds only index `3`; the output niche also reads `3`. A sequence of one-, two-, and three-sided die faces suggests the k-th match replaces the held index with probability `1/k`.
- A basket collecting every match behind the near-left trap door depicts unnecessary extra storage.

### Room direction

Prof. Quest, clean-shaven with white hair, forehead goggles, khaki jacket, boots, and giant backpack, operates fixed scan controls inside the open machine while studying the held index. One warm task lamp anchors a deep workshop. A neutral two-stripe rug marks Medium. Scratched brass, split wood, chipped plaster, frayed rug, dented cup, and scuffed floor add small texture.

### Review checks

- Confirm the five exact input values under indices `0..4` and only the final three highlighted matches.
- Confirm the single held index and output both read `3`, with no main-scene list of all matches.
- Confirm Prof. Quest uses fixed controls and the matching-index basket stays subordinate near-left.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-random-pick-index",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a five-slot match track and one reservoir chair inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "prof-quest",
    "action": "Prof. Quest, clean-shaven with white hair, forehead goggles, khaki jacket, boots, and giant backpack, operates fixed scan controls inside the open machine while studying the held index.",
    "face": "Prof. Quest studies the one index held by the reservoir."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: [1,2,3,3,3] target=3 draws=[0,0,1]; output: index 3.",
  "modifiers": [],
  "props": [],
  "turn": "Reservoir keeps one uniformly replaced index",
  "oddity": "One reservoir chair holds only index 3; the output niche also reads 3. A sequence of one-, two-, and three-sided die faces suggests the k-th match replaces the held index with probability 1/k.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n) per pick"
  },
  "trap": "Collect every matching index into a list first and pick from that — extra memory the one-pass reservoir never needs.",
  "probe": {
    "room": "the deep design workshop with its five-slot match track and one reservoir chair",
    "who": "Prof. Quest, clean-shaven with white hair, forehead goggles, khaki jacket, boots, and giant backpack, operates fixed scan controls inside the open machine while studying the held index.",
    "impossible": "One reservoir chair holds only index 3; the output niche also reads 3. A sequence of one-, two-, and three-sided die faces suggests the k-th match replaces the held index with probability 1/k.",
    "means": "one pass over the run; at the k-th match keep it with probability one in k, so every match ends equally likely"
  },
  "notes": "Approved v2.15 painting: The published array is [1,2,3,3,3]; picking target 3 can return indices 2,3,4. The sample draws [0,0,1] select index 3; the painting shows the possible outcome and one-, two-, and three-way choices rather than the draw values."
}
```
