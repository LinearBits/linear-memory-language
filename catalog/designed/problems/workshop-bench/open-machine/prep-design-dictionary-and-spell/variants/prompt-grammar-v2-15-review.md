# Dictionary and Spell — approved room v2.15

Status: Ahmed approved room-grammar-v2-15-review.png for the Design room on 2026-10-20.

## Teaching contract

- Stored words are `cat`, `cats`, `car`, `card`. Exact search for `cat` succeeds; `ca` is only a prefix and fails. Suggesting three words from `ca` returns `car`, `card`, `cat` in lexicographic order.
- The machine's nested drawer trie shares `c → a`, then forks to `r → d` and `t → s`. Bells mark complete words at `r`, `d`, `t`, and `s`; there is no word-end bell at `a`.
- Badger follows the depth-first letter-order branch `r`, `d`, then backtracks to `t`. The first three bells glow, the `s` bell stays dim after the limit of three, and three small output coins mark the result count.
- The near-left flat pile of loose word slips is the wrong turn: rescanning every stored word for search and prefix suggestion.

## Room direction

Leo, in huge glasses, olive jacket, and oversized boots, operates fixed catches inside the open cabinet and recognizes the shared prefix. Badger, in his miner outfit and headlamp, is a miniature support actor inside the trie. One overhead task lamp anchors the room. A simple two-stripe rug marks the current Learn catalog's Medium difficulty. Scratched brass bells, split base wood, chipped plaster, frayed rug, dusty floor, and cracked ceramic add subordinate texture.

## Review checks

- Confirm the readable lowercase single-letter tags form exactly `c → a` then `r → d` and `t → s`.
- Confirm the word-end bells at `r`, `d`, and `t` glow, while `s` stays dim, and no bell marks `a` as a whole word.
- Confirm Leo's hands work controls, Badger remains a subordinate DFS cue, and the trap stays in the near-left flank.
- Confirm the teaching copy uses `O(P + K·L²)` for prefix suggestions.
