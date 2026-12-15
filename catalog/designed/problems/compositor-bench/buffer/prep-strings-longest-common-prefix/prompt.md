# Longest common prefix — memory room

> Medium · Strings / Strings · pattern: Vertical scan · O(n*m)
> Folder: `problems/compositor-bench/buffer/prep-strings-longest-common-prefix/` · legacy plate: `memory-scenes/problems/strings/longest-common-prefix.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of strings strs, return the longest string that is a prefix of every string in strs, or the empty string if they share no common prefix.
- **Idea:** Compare column by column across all words.
- **Recipe:** for i in word0: any mismatch/short -> return word0[:i]
- **Tags:** string · **Shared code:** guard-empty, running-best

## The turn (five words)
**Stop at first column mismatch**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-longest-common-prefix",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Book-lined study compositor's bench: three tile rails stacked one above another like shelves, their tiles aligned in columns.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Hand running down the third column, fingertips on the o, o and i tiles of the three stacked rails; two columns behind already fused, the columns ahead untouched.",
    "face": "Static gag: eyes fully closed mid-blink, tiny smile, the hand steady down the column — still serene."
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "mid-depth at the bench's end, one hand half-raised toward the splitting rails",
    "face": "Sheepish oops: shoulders to ears, half-smile, eyes down at the rails prying apart under the tortoise's palm."
  },
  "null_marker": null,
  "data": "Three stacked rails f l o w e r, f l o w, f l i g h t, tiles aligned in columns.",
  "modifiers": [],
  "props": [
    {
      "id": "cross-empty-slot",
      "where": "the f l o w rail ends after four tiles — bare rail beneath the longer words' later columns: i >= len(word)"
    }
  ],
  "turn": "Stop at first column mismatch",
  "oddity": "The two columns behind his hand have fused into single tall tiles spanning all three rails; the column under his palm pries the rails apart.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one green-shaded desk lamp pooling on the stacked rails, the book walls dim, held-breath stillness",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n·m)"
  },
  "trap": null,
  "probe": {
    "room": "the book-lined study with three rails stacked like shelves",
    "who": "a tortoise running his hand down one column of the stacked rails, a wizard boy cringing",
    "impossible": "earlier columns fused into tall single tiles, the current column prying the rails apart",
    "means": "walk the first word's indices; at each column compare every other word; on a mismatch or a short word return the prefix so far"
  },
  "notes": "Rules fired: Buffer (strings) only — the vertical scan is his tile walk turned column-wise (several strings, one hand, no pairwise comparison, so a single Buffer, not two). Buffer anchors. Direct contact (the rails pry apart under his palm) — static gag beside Dex's true reaction; Dex not adjacent to room 8. No canonical wrong approach, trap null. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)

## Render prompt — paste-ready (§12 order)

_308 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Book-lined study compositor's bench: three tile rails stacked one above another like shelves, their tiles aligned in columns.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Hand running down the third column, fingertips on the o, o and i tiles of the three stacked rails; two columns behind already fused, the columns ahead untouched.; Static gag: eyes fully closed mid-blink, tiny smile, the hand steady down the column — still serene.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — mid-depth at the bench's end, one hand half-raised toward the splitting rails; Sheepish oops: shoulders to ears, half-smile, eyes down at the rails prying apart under the tortoise's palm.

[MODIFIERS] cross-empty-slot: the f l o w rail ends after four tiles — bare rail beneath the longer words' later columns: i >= len(word)

[DATA] Three stacked rails f l o w e r, f l o w, f l i g h t, tiles aligned in columns.

[ODDITY] The two columns behind his hand have fused into single tall tiles spanning all three rails; the column under his palm pries the rails apart.

[TONE] quiet suspense, medium: one green-shaded desk lamp pooling on the stacked rails, the book walls dim, held-breath stillness. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only DEX reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the book-lined study with three rails stacked like shelves
2. **Who is in it, doing what?** a tortoise running his hand down one column of the stacked rails, a wizard boy cringing
3. **What is impossible?** earlier columns fused into tall single tiles, the current column prying the rails apart
4. **What does it mean?** walk the first word's indices; at each column compare every other word; on a mismatch or a short word return the prefix so far

## Encoder notes
Rules fired: Buffer (strings) only — the vertical scan is his tile walk turned column-wise (several strings, one hand, no pairwise comparison, so a single Buffer, not two). Buffer anchors. Direct contact (the rails pry apart under his palm) — static gag beside Dex's true reaction; Dex not adjacent to room 8. No canonical wrong approach, trap null. Element count 6.
