# Guess the Word — approved Design memory room

> Hard · System Design / Design · O(G · n² · L), G ≤ 10 · Memory Room Grammar v2.15

## Approved painting

- [Selected painting](./variants/room-grammar-v2-15-review.png)
- [Approved teaching brief](./variants/prompt-grammar-v2-15-review.md)
- Review date: 2026-10-20.
- Review note: Ahmed approved the redesigned Design room painting and its v2.15 teaching brief on 2026-10-20.

## Teaching and art direction

### Teaching contract

- The four published candidates are `acckzz`, `ccbazz`, `eiowzz`, and `abcczz`; the sample secret is `acckzz`, found in one guess.
- Each candidate is a physical six-cube cartridge, one allowed single letter per cube. Selecting `acckzz` lights six exact-position bulbs, gives feedback `6`, and leaves the attempt counter at `1`.
- Against the selected candidate, the other three cartridges score `3`, `2`, and `4` exact-position matches respectively. Each sits in its own small feedback bucket, illustrating a good split before filtering.
- The near-left blind bag of candidate cartridges is the random-guess trap; limited guesses favor the candidate whose largest feedback group is smallest.

### Room direction

Dex, the purple-haired wizard in a rune-covered coat, works fixed controls inside the open cabinet and reacts with wonder to all six green bulbs. The cartridges remain miniature internals. One task lamp anchors a deep workshop. A plain three-stripe rug marks the current Learn catalog's Hard difficulty. Scratched brass, split wood, chipped plaster, frayed rug, cracked cup, and scuffed floor supply texture.

### Review checks

- Confirm the four rows read exactly `acckzz`, `ccbazz`, `eiowzz`, `abcczz`, with each character on its own cube.
- Confirm the three nonselected scores `3,2,4`, selected score `6`, and attempt counter `1`.
- Confirm Dex's hands touch fixed controls and the blind-bag trap remains subordinate near-left.

## Authored room language

The room spec below mirrors [rooms.json](../../../rooms.json), the source used for the decoder and database seed. The painting above is its approved visual cue.

```json
{
  "id": "prep-design-guess-the-word",
  "setting": "workshop-bench",
  "kit": "open-machine",
  "settingLine": "A deep, walkable design workshop holds a six-letter candidate cartridges and exact-match bulbs inside one open bench machine.",
  "anchor": {
    "owner": null,
    "beacon": "open-machine",
    "performer": "dex",
    "action": "Dex, the purple-haired wizard in a rune-covered coat, works fixed controls inside the open cabinet and reacts with wonder to all six green bulbs.",
    "face": "Dex reacts with wonder to all six exact-match bulbs."
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Published input: {   \"secret\": \"acckzz\",   \"words\": [\"acckzz\", \"ccbazz\", \"eiowzz\", \"abcczz\"] }; output: {   \"word\": \"acckzz\",   \"guesses\": 1 }.",
  "modifiers": [],
  "props": [],
  "turn": "Six matching bulbs reveal secret",
  "oddity": "Against the selected candidate, the other three cartridges score 3, 2, and 4 exact-position matches respectively. Each sits in its own small feedback bucket, illustrating a good split before filtering.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "One task lamp lights the actor and changing miniature state across a deep, walkable workshop.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(G · n² · L), G ≤ 10"
  },
  "trap": "Guess a random surviving word each round and hope ten tries is enough.",
  "probe": {
    "room": "the deep design workshop with its six-letter candidate cartridges and exact-match bulbs",
    "who": "Dex, the purple-haired wizard in a rune-covered coat, works fixed controls inside the open cabinet and reacts with wonder to all six green bulbs.",
    "impossible": "Against the selected candidate, the other three cartridges score 3, 2, and 4 exact-position matches respectively. Each sits in its own small feedback bucket, illustrating a good split before filtering.",
    "means": "guess, take the match count, keep only the candidates that score the same against that guess"
  },
  "notes": "Approved v2.15 painting: The four published candidates are acckzz, ccbazz, eiowzz, and abcczz; the sample secret is acckzz, found in one guess."
}
```
