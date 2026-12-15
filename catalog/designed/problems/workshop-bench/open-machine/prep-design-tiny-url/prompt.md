# Tiny URL — approved Design memory room

> Medium · System Design / Design · O(1) · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The published example encodes two distinct long addresses as host `/1` and host `/2`, then decodes `/1` back to the first address. The image uses single-letter stand-ins A and B for those exact addresses, since room art permits single letters but not URL text.
- The counter advances once for each new address; encoding A again reuses 1.
- The forward slots show A→1 and B→2. Reverse slots show 1→A and 2→B. Query token 1 opens an output drawer with A.
- At the near-left door, a hash bowl sends two different ribbons toward one token: collision would break reversible decoding.

### Room direction

Prof. Quest, white-haired in his canonical khaki expedition outfit with forehead goggles and giant backpack, turns fixed brass controls inside the open machine. One warm task lamp anchors the workshop. A neutral two-stripe rug marks Medium. Cracked plaster, chipped stone, worn paper, scratched brass, splintered wood, and frayed rug edges provide subordinate texture.

### Review checks

- Confirm the physical A/B stand-ins preserve the distinct encode outputs and decode of the first.
- Confirm both inverse mappings, the monotonic counter, and the duplicate-encode reuse rule.
- Confirm both hands operate fixed controls, and the collision trap stays subordinate at the near-left door.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-tiny-url",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a two-way address slots driven by an increasing code counter inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "prof-quest",
    "action": "Prof. Quest, white-haired in his canonical khaki expedition outfit with forehead goggles and giant backpack, turns fixed brass controls inside the open machine.",
    "face": "Prof. Quest watches a short code reopen its original address."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"host\": \"https://tiny.example\",   \"ops\": [     {\"kind\": \"encode\", \"url\": \"https://example.com/problems/demo\"},     {\"kind\": \"encode\", \"url\": \"https://docs.example\"},     {\"kind\": \"decode\", \"short\": \"https://tiny.example/1\"}   ] }; output: [https://tiny.example/1, https://tiny.example/2, https://example.com/problems/demo].",
  "modifiers": [],
  "props": [],
  "turn": "Counter maps addresses both directions",
  "oddity": "The forward slots show A→1 and B→2. Reverse slots show 1→A and 2→B. Query token 1 opens an output drawer with A.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Hash the long address into the code — two different addresses collide onto one short link and the mapping is no longer reversible.",
  "probe": {
    "room": "the deep design workshop with its two-way address slots driven by an increasing code counter",
    "who": "Prof. Quest, white-haired in his canonical khaki expedition outfit with forehead goggles and giant backpack, turns fixed brass controls inside the open machine.",
    "impossible": "The forward slots show A→1 and B→2. Reverse slots show 1→A and 2→B. Query token 1 opens an output drawer with A.",
    "means": "bump a counter, convert that id to a base-62 code by repeated division, and store the pair in two maps so either side finds the other"
  },
  "notes": "Approved v2.15 painting: The published example encodes two distinct long addresses as host /1 and host /2, then decodes /1 back to the first address. The image uses single-letter stand-ins A and B for those exact addresses, since room art permits single letters but not URL text."
}
```
