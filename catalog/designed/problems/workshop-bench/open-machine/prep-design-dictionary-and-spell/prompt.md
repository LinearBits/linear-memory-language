# Dictionary and spell — approved Design memory room

> Medium · System Design / Design · O(L) add/search · O(P + K·L²) suggest · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- Stored words are `cat`, `cats`, `car`, `card`. Exact search for `cat` succeeds; `ca` is only a prefix and fails. Suggesting three words from `ca` returns `car`, `card`, `cat` in lexicographic order.
- The machine's nested drawer trie shares `c → a`, then forks to `r → d` and `t → s`. Bells mark complete words at `r`, `d`, `t`, and `s`; there is no word-end bell at `a`.
- Badger follows the depth-first letter-order branch `r`, `d`, then backtracks to `t`. The first three bells glow, the `s` bell stays dim after the limit of three, and three small output coins mark the result count.
- The near-left flat pile of loose word slips is the wrong turn: rescanning every stored word for search and prefix suggestion.

### Room direction

Leo, in huge glasses, olive jacket, and oversized boots, operates fixed catches inside the open cabinet and recognizes the shared prefix. Badger, in his miner outfit and headlamp, is a miniature support actor inside the trie. One overhead task lamp anchors the room. A simple two-stripe rug marks the current Learn catalog's Medium difficulty. Scratched brass bells, split base wood, chipped plaster, frayed rug, dusty floor, and cracked ceramic add subordinate texture.

### Review checks

- Confirm the readable lowercase single-letter tags form exactly `c → a` then `r → d` and `t → s`.
- Confirm the word-end bells at `r`, `d`, and `t` glow, while `s` stays dim, and no bell marks `a` as a whole word.
- Confirm Leo's hands work controls, Badger remains a subordinate DFS cue, and the trap stays in the near-left flank.
- Confirm the teaching copy uses `O(P + K·L²)` for prefix suggestions.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-dictionary-and-spell",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a nested letter-drawer trie with word-end bells inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "leo",
    "action": "Leo, in huge glasses, olive jacket, and oversized boots, operates fixed catches inside the open cabinet and recognizes the shared prefix.",
    "face": "Leo recognizes the shared prefix while Badger follows its word branches."
  },
  "support": [
    {
      "owner": "badger",
      "beacon": null,
      "performer": null,
      "doing": "Badger follows the trie branches in depth-first letter order, stopping after three word-end bells.",
      "face": "focused"
    }
  ],
  "cast": [
    "leo"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"words\": [\"cat\", \"cats\", \"car\", \"card\"],   \"ops\": [     {\"kind\": \"search\", \"word\": \"cat\"},     {\"kind\": \"search\", \"word\": \"ca\"},     {\"kind\": \"suggest\", \"prefix\": \"ca\", \"limit\": 3}   ] }; output: [   true,   false,   [\"car\", \"card\", \"cat\"] ].",
  "modifiers": [],
  "props": [],
  "turn": "Prefix branches yield first three words",
  "oddity": "Badger follows the depth-first letter-order branch r, d, then backtracks to t. The first three bells glow, the s bell stays dim after the limit of three, and three small output coins mark the result count.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(L) add/search, O(P + K·L²) suggest"
  },
  "trap": "Keep the words in a plain list and scan every one of them for each search and each prefix query — the trie answers both by walking only the query's own letters.",
  "probe": {
    "room": "the deep design workshop with its nested letter-drawer trie with word-end bells",
    "who": "Leo, in huge glasses, olive jacket, and oversized boots, operates fixed catches inside the open cabinet and recognizes the shared prefix.",
    "impossible": "Badger follows the depth-first letter-order branch r, d, then backtracks to t. The first three bells glow, the s bell stays dim after the limit of three, and three small output coins mark the result count.",
    "means": "hold the words in a trie — one drawer per letter, shared prefixes sharing their outer drawer; a closed box marks a whole word, so search walks the word's letters and reads the box, and suggest walks the prefix's letters then goes depth-first through everything under that drawer, stopping at the limit"
  },
  "notes": "Approved v2.15 painting: Stored words are cat, cats, car, card. Exact search for cat succeeds; ca is only a prefix and fails. Suggesting three words from ca returns car, card, cat in lexicographic order."
}
```
