# Longest String Chain — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Sort by length + DP map · O(n log n + n·L²)
> Folder: `problems/key-cabinet/big-head/imp-68-longest-string-chain/` · legacy plate: `memory-scenes/problems/dynamic-programming/longest-string-chain.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of words, return the length of the longest word chain, in which each word is the previous word with exactly one letter inserted anywhere, the other letters keeping their order. A single word is a chain of length 1.
- **Idea:** For each word, try removing one char to find predecessor in dp.
- **Recipe:** Sort by length + DP map; For each word, try removing one char to find predecessor in dp
- **Tags:** dynamic-programming, hash-table · **Shared code:** sort-call, running-best, window-slide, memo-hit, dp-transition

## The turn (five words)
**Drop one letter, find predecessor.**

## Room spec (grammar v2.7; historical channels — review before a current render)
```json
{
  "id": "imp-68-longest-string-chain",
  "grammar": "v2.2",
  "setting": "key-cabinet",
  "kit": "big-head",
  "settingLine": "A cottage entry hall: a free-standing pegboard of identical hooks hung with word tags, boot bench beneath.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "link",
    "action": "Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; both hands hold the BA tag on its hook while the chain lines connect B, BA, BDA and BDCA.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the unlinked BCA tag beneath the four-link word chain",
      "face": "Serene tile-laying: lids half-closed, tiny closed smile, head level, deliberate hands on the next tile"
    }
  ],
  "cast": [
    "link",
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall, his donut in one hand",
    "face": "Delighted recognition — eyes wide, warm smile, donut in one hand as he watches the chain complete"
  },
  "null_marker": null,
  "data": "Six word tags read a, b, ba, bca, bda, bdca. A four-link chain b to ba to bda to bdca is marked by pouches 1, 2, 3, 4.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the tags already hung left to right in length order, shortest nearest the door, nobody sorting them"
    }
  ],
  "props": [
    {
      "id": "bare-hook",
      "where": "one empty hook among the hung tags — a predecessor word that is not in the map"
    },
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "every word tag carries a small pouch beneath it holding its chain length — a map, not a set"
    },
    {
      "id": "high-water-peg",
      "where": "a sliding peg on the board's edge post at the longest chain found so far"
    }
  ],
  "turn": "Drop one letter, find predecessor.",
  "oddity": "Three golden lines draw themselves from B to BA to BDA to BDCA while the unrelated A and BCA tags remain unlinked.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden hour raking from beside the doorway across the pegboard, dust motes lifting, chins up.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n + n·L²)"
  },
  "trap": "Compare every pair of words for the add-one-letter relation — quadratic in the word count, and it loses the shortest-first order.",
  "probe": {
    "room": "the cottage entry hall with a free-standing pegboard of word tags",
    "who": "the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed goggled boy hanging a tag, a tortoise laying letter tiles, a big kid with a donut startled",
    "impossible": "three golden links drawing themselves along B to BA to BDA to BDCA",
    "means": "sort words by length, then dp[w] = 1 + max dp of every word with one letter removed"
  },
  "notes": "Rules fired: DP over a hash map (big-head), strings (Buffer — one tortoise: predecessors are built by deletion, not compared character by character, so the two-Buffer combo does not fire), and the sorting modifier. Setting is the dp map itself, the key cabinet, with the bare hook carrying the map miss. One anchor-grade rule after the string certificate is placed as support. Cast Link for craft calm and freshness (chains stay clipped at his belt — not a list room); Ben witnesses one-handed with his canon donut, and Tya starred the neighbour. Element count 7. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Prop: [`bare-hook`](../../../../assets/props/bare-hook/prompt.md) — a map miss / a failed membership test
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_461 words after the style block, budget 490 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A cottage entry hall: a free-standing pegboard of identical hooks hung with word tags, boot bench beneath.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:big-head performed by LINK] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body — face/head and chest about 50% canonical scale, waist-to-sole lower body exactly three times waist-to-crown upper part and visibly dominant; both hands hold the BA tag on its hook while the chain lines connect B, BA, BDA and BDCA.; Calm upward build: brows level.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the unlinked BCA tag beneath the four-link word chain; Serene tile-laying: lids half-closed.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall, his donut in one hand; Delighted recognition — eyes wide, warm smile.

[MODIFIERS] sorting: the tags already hung left to right in length order, shortest nearest the door, nobody sorting them · bare-hook: one empty hook among the hung tags — a predecessor word that is not in the map · map-bare-tag-vs-keyed-tag: every word tag carries a small pouch beneath it holding its chain length — a map, not a set · high-water-peg: a sliding peg on the board's edge post at the longest chain found so far

[DATA] Six word tags read a, b, ba, bca, bda, bdca. A four-link chain b to ba to bda to bdca is marked by pouches 1, 2, 3, 4.

[ODDITY] Three golden lines draw themselves from B to BA to BDA to BDCA while the unrelated A and BCA tags remain unlinked.

[TONE] warm triumph, medium: Golden hour raking from beside the doorway across the pegboard, dust motes lifting, chins up. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every pair of words for the add-one-letter relation — quadratic in the word count, and it loses the shortest-first order.)
```

## Recall probe (§15)
1. **Which room?** the cottage entry hall with a free-standing pegboard of word tags
2. **Who is in it, doing what?** the bottom-up performer with a 50%-scale face/chest over a visibly dominant 3:1 waist-down body; a big-headed goggled boy hanging a tag, a tortoise laying letter tiles, a big kid with a donut startled
3. **What is impossible?** three golden links drawing themselves along B to BA to BDA to BDCA
4. **What does it mean?** sort words by length, then dp[w] = 1 + max dp of every word with one letter removed

## Encoder notes
Rules fired: DP over a hash map (big-head), strings (Buffer — one tortoise: predecessors are built by deletion, not compared character by character, so the two-Buffer combo does not fire), and the sorting modifier. Setting is the dp map itself, the key cabinet, with the bare hook carrying the map miss. One anchor-grade rule after the string certificate is placed as support. Cast Link for craft calm and freshness (chains stay clipped at his belt — not a list room); Ben witnesses one-handed with his canon donut, and Tya starred the neighbour. Element count 7. Direction contract: bottom-up construction uses face/head and chest at about 50% canonical scale over an exact 3:1 waist-down lower body; the bottom remains visibly dominant, including rolled state.
