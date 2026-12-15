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

## Room spec (grammar v2.15)
```json
{
  "id": "imp-68-longest-string-chain",
  "grammar": "v2.15",
  "setting": "key-cabinet",
  "kit": "big-head",
  "settingLine": "Walkable cottage entry hall with one free-standing pegboard of letter-tile strips, a boot bench, and a far open passage.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "link",
    "action": "Bottom-up body with full legs visible. Bandaged finger touches the c tile of b-d-c-a, showing deletion to the existing b-d-a predecessor.",
    "face": "Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "steadying the first chain pouch beneath the b tile while the alternate b-c-a strip remains visible",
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
  "data": "Six input strips carry separate letter tiles a; b; b-a; b-c-a; b-d-a; b-d-c-a, hung in length order. Selected b, b-a, b-d-a, b-d-c-a strips have pouches 1,2,3,4. The a and b-c-a strips remain valid alternatives, unhighlighted.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "six word strips hang by increasing length; no one sorts letters within a word"
    }
  ],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "small numeric pouches under the four selected chain words mark saved lengths"
    },
    {
      "id": "high-water-peg",
      "where": "final pouch 4 is the longest chain found"
    }
  ],
  "turn": "Drop one letter, find predecessor.",
  "oddity": "Link touches the removable c in b-d-c-a, exposing b-d-a as a stored predecessor; two short gold links and pouches 1,2,3,4 mark the chosen chain.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "One warm doorway-side wash keys the pegboard; ember flecks remain deep behind the cast.",
    "deepSource": false
  },
  "probe": {
    "room": "the cottage pegboard with six length-ordered letter-tile strips",
    "who": "Link points to c in the final strip while Buffer steadies the first pouch and Ben reacts",
    "impossible": "removing one c reveals a stored b-d-a predecessor and pouches rise from one to four",
    "means": "sort words by length; for each word delete one letter at each position and take one plus the best stored predecessor, yielding length four"
  },
  "notes": "The Go reference sorts words by length, initializes dp[w]=1, tries every one-character deletion as a predecessor map key, and keeps the best stored predecessor length plus one. For [a,b,ba,bca,bda,bdca], one winning chain is b→ba→bda→bdca of length 4: remove c from bdca to find bda, then d to find ba, then a to find b. A can also precede ba, and bca is a valid alternate length-three predecessor of bdca; neither is invalid. The image shows all six words as separate single-letter tiles and pouches 1..4 on the selected route, with no false link between same-length bca and bda. Exact worst-case O(n log n + n·L²) time and O(n) map entries (excluding string storage); the reviewed O(n²) heat signature is a mnemonic for nested local deletion work, not a bound on independent n and L. Medium rug has two stripes. Five textures remain subordinate.",
  "danger": {
    "complexity": "O(n log n + n·L²)",
    "family": "O(n²)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "furniture",
      "detail": "hairline split in pegboard top"
    },
    {
      "surface": "asset",
      "detail": "worn hook above final strip"
    },
    {
      "surface": "person",
      "detail": "bandage on Link pointing finger",
      "nearCue": true
    },
    {
      "surface": "rug",
      "detail": "frayed near rug corner"
    },
    {
      "surface": "ground",
      "detail": "dark threshold floor scuff"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`big-head`](../../../../../assets/beacons/big-head/prompt.md) performed by [LINK](../../../../../memory-language/characters/link/link.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../../memory-language/characters/ben/ben.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Prop: [`high-water-peg`](../../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(n log n + n·L²) (worst-case); family O(n²)

## Render prompt — paste-ready (§12 order)

_468 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Walkable cottage entry hall with one free-standing pegboard of letter-tile strips, a boot bench, and a far open passage.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:big-head performed by LINK] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Bottom-up body with full legs visible. Bandaged finger touches the c tile of b-d-c-a, showing deletion to the existing b-d-a predecessor.; Calm upward build: brows level, mouth closed, gaze on the next state; weight grounded through one foot at the base or earlier state.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — steadying the first chain pouch beneath the b tile while the alternate b-c-a strip remains visible; Serene tile-laying: lids half-closed, tiny closed smile, head level, deliberate hands on the next tile

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall, his donut in one hand; Delighted recognition — eyes wide, warm smile, donut in one hand as he watches the chain complete

[MODIFIERS] sorting: six word strips hang by increasing length; no one sorts letters within a word · map-bare-tag-vs-keyed-tag: small numeric pouches under the four selected chain words mark saved lengths · high-water-peg: final pouch 4 is the longest chain found

[DATA] Six input strips carry separate letter tiles a; b; b-a; b-c-a; b-d-a; b-d-c-a, hung in length order. Selected b, b-a, b-d-a, b-d-c-a strips have pouches 1,2,3,4. The a and b-c-a strips remain valid alternatives, unhighlighted.

[ODDITY] Link touches the removable c in b-d-c-a, exposing b-d-a as a stored predecessor; two short gold links and pouches 1,2,3,4 mark the chosen chain.

[TONE] warm triumph, medium: One warm doorway-side wash keys the pegboard; ember flecks remain deep behind the cast. Only BEN reacts. Preserve each authored expression: BUFFER: Serene tile-laying: lids half-closed, tiny closed smile; LINK: mouth closed; BEN: Delighted recognition — eyes wide, warm smile.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Orange heat shimmer and scattered embers across a wide floor area; several safe steps remain. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] hairline split in pegboard top; worn hook above final strip; bandage on Link pointing finger; frayed near rug corner; dark threshold floor scuff.
```

## Recall probe (§15)
1. **Which room?** the cottage pegboard with six length-ordered letter-tile strips
2. **Who is in it, doing what?** Link points to c in the final strip while Buffer steadies the first pouch and Ben reacts
3. **What is impossible?** removing one c reveals a stored b-d-a predecessor and pouches rise from one to four
4. **What does it mean?** sort words by length; for each word delete one letter at each position and take one plus the best stored predecessor, yielding length four

## Encoder notes
The Go reference sorts words by length, initializes dp[w]=1, tries every one-character deletion as a predecessor map key, and keeps the best stored predecessor length plus one. For [a,b,ba,bca,bda,bdca], one winning chain is b→ba→bda→bdca of length 4: remove c from bdca to find bda, then d to find ba, then a to find b. A can also precede ba, and bca is a valid alternate length-three predecessor of bdca; neither is invalid. The image shows all six words as separate single-letter tiles and pouches 1..4 on the selected route, with no false link between same-length bca and bda. Exact worst-case O(n log n + n·L²) time and O(n) map entries (excluding string storage); the reviewed O(n²) heat signature is a mnemonic for nested local deletion work, not a bound on independent n and L. Medium rug has two stripes. Five textures remain subordinate.
