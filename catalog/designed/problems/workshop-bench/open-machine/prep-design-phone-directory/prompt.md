# Phone directory — approved Design memory room

> Medium · System Design / Design · O(d) add · O(p + k) suggest · O(1) lookup · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Add Alice at `123`, then Bob at `124`. Exact lookup `123` returns Alice; suggesting prefix `12` returns `[Alice,Bob]` in insertion order.
- The miniature digit trie shares `1 → 2`, then forks to `3` and `4`. Shared drawers 1 and 2 each carry an A pouch followed by a B pouch; terminal 3 carries A and terminal 4 carries B.
- A separate direct lookup rack highlights `123` and yields A. The suggestion tray at prefix `12` holds A then B. Each pouch carries only a permitted single-letter shorthand; full names stay in problem content.
- Loose numbered contacts being scanned and re-sorted behind the near-left door show the slow suggestion trap.

### Room direction

Dex, purple-haired in his rune coat, operates fixed side controls inside the open cabinet while watching the shared prefix. The drawers and pouches stay miniature internals. A work lamp anchors a deep workshop. A neutral two-stripe rug marks Medium. Scratched brass, split wood, chipped plaster, frayed rug, dented hook, and scuffed floor add small texture.

### Review checks

- Confirm `1 → 2 → {3,4}`, A/B pouch order on shared nodes, and terminal A at 3, B at 4.
- Confirm the exact lookup selects illuminated `123` for A, while the prefix tray remains A then B.
- Confirm Dex's hands work fixed controls and the side scan stays subordinate.
- Confirm the teaching copy separates `O(d)` add, `O(p+k)` suggest, and `O(1)` lookup.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-phone-directory",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a digit-drawer trie with terminal name pouches inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "dex",
    "action": "Dex, purple-haired in his rune coat, operates fixed side controls inside the open cabinet while watching the shared prefix.",
    "face": "Dex watches the shared digit prefix yield two ordered suggestions."
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"ops\": [     {\"kind\": \"add\", \"number\": \"123\", \"name\": \"Alice\"},     {\"kind\": \"add\", \"number\": \"124\", \"name\": \"Bob\"},     {\"kind\": \"lookup\", \"number\": \"123\"},     {\"kind\": \"suggest\", \"prefix\": \"12\"}   ] }; output: Alice; [Alice, Bob].",
  "modifiers": [],
  "props": [],
  "turn": "Shared prefix yields ordered names",
  "oddity": "A separate direct lookup rack highlights 123 and yields A. The suggestion tray at prefix 12 holds A then B. Each pouch carries only a permitted single-letter shorthand; full names stay in problem content.",
  "tone": {
    "register": "steady craft",
    "intensity": "theatrical",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(d) add, O(p + k) suggest, O(1) lookup"
  },
  "trap": "Scan every contact and re-sort the matches on each suggestion instead of descending the stored digit trie.",
  "probe": {
    "room": "the deep design workshop with its digit-drawer trie with terminal name pouches",
    "who": "Dex, purple-haired in his rune coat, operates fixed side controls inside the open cabinet while watching the shared prefix.",
    "impossible": "A separate direct lookup rack highlights 123 and yields A. The suggestion tray at prefix 12 holds A then B. Each pouch carries only a permitted single-letter shorthand; full names stay in problem content.",
    "means": "store each name pouch along its number's digit path; descend the prefix and return the names already held at its final hook"
  },
  "notes": "Approved v2.15 painting: Add Alice at 123, then Bob at 124. Exact lookup 123 returns Alice; suggesting prefix 12 returns [Alice,Bob] in insertion order."
}
```
