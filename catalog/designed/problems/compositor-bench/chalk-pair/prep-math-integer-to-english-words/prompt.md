# Integer to English Words — memory room

> Medium · Math / Math · pattern: Chunk by 1000 + Lookup · O(1)
> Folder: `problems/compositor-bench/chalk-pair/prep-math-integer-to-english-words/` · legacy plate: `memory-scenes/problems/math/integer-to-english.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a non-negative integer num (at most 2³¹ − 1), return its English words representation with capitalized words separated by single spaces, for example 1234567 → "One Million Two Hundred Thirty Four Thousand Five Hundred Sixty Seven" and 0 → "Zero".
- **Idea:** Split the number into three-digit chunks, spell each chunk below 1000, attach Thousand, Million, or Billion, and join the nonzero chunks.
- **Recipe:** split into three-digit chunks; spell each chunk below 1000; append its scale name; join nonzero chunks from highest to lowest
- **Tags:** math · **Shared code:** swap, binary-search-init

## The turn (five words)
**Chunk by thousands, name each.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-integer-to-english-words",
  "setting": "compositor-bench",
  "kit": "chalk-pair",
  "settingLine": "Foundry type-shop: tile rail, chest-high chalkboard, output tray, and a wall clock standing open beside them.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "link",
    "action": "Frozen mid-stroke: chalking the arrow from a three-slug chunk to its word tiles, two chunks already chalked; arms lifted, chalk mid-air.",
    "face": "Transformation wonder: eyes and mouth round, brows high, arms lifted, chalk mid-air at the board, weight on the toes."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "setting the finished word tiles onto the output tray in scale order, chunk after chunk",
      "face": "Unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying each tile perfectly straight"
    },
    {
      "owner": null,
      "beacon": "gear-nest",
      "performer": null,
      "doing": "the open wall clock beside the board: one wheel driving a visibly smaller identical one, the smallest solid and stamped 1 — the helper naming everything under a hundred",
      "face": null
    }
  ],
  "cast": [
    "link",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "one pace in at the bench's near end, one hand flat on the tray rim, chin lifted to the floating words",
    "face": "Dry appraisal shaken loose: brows raised together, lids wide, mouth open, head tilted back, weight on the back heel, gaze up at the floating Million tile"
  },
  "null_marker": null,
  "data": "Three slug groups on the bench — one; two-three-four; five-six-seven — with the thousand and million scales chalked beside them.",
  "modifiers": [],
  "props": [
    {
      "id": "output-bench",
      "where": "the flat tray at the light end holding the finished word tiles in arrival order"
    }
  ],
  "turn": "Chunk by thousands, name each.",
  "oddity": "Each chalked chunk-word peels off the board and hangs itself in the air in scale order, the Million tile floating highest, unsupported.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden low sun through the shop window, dust motes over the output tray, even wash from the door side.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Spelling the digits left to right one at a time, so the thousand and million scales never land in the right place.",
  "probe": {
    "room": "the foundry type-shop with a chalkboard and an open wall clock",
    "who": "a boy in goggles chalking a chunk into words, a tortoise setting the word tiles on the tray",
    "impossible": "the finished chunk-words peeling off the board and hanging in the air in scale order",
    "means": "split the number into three-digit chunks, name each chunk from the lookup tables, append its scale word"
  },
  "notes": "Two rules fire: chalk-pair (the below20/tens lookup mapping) and gear-nest (helper recurses on n % 100, pure recursion, no memo). Big Idea test — 'chunk it in threes and spell each chunk' — puts the mapping in the whispered sentence, so chalk-pair anchors and the fired gear-nest stays in scene as unmanned support, never dropped. Buffer fires because the answer is a built string. Setting is the string being assembled. Rule 2 reaction: H witnesses, Link keeps the working face. Element count 7."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support beacon: [`gear-nest`](../../../../assets/beacons/gear-nest/prompt.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_496 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Foundry type-shop: tile rail, chest-high chalkboard, output tray, and a wall clock standing open beside them.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by LINK] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — Frozen mid-stroke: chalking the arrow from a three-slug chunk to its word tiles, two chunks already chalked; arms lifted, chalk mid-air.; Transformation wonder: eyes and mouth round, brows high, arms lifted, chalk mid-air at the board, weight on the toes.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — setting the finished word tiles onto the output tray in scale order, chunk after chunk; Unbothered serenity: half-lidded eyes, tiny smile, deliberate hands laying each tile perfectly straight

[BEACON:gear-nest] inside a real working clock, lift, or press with its panel off: meshed exposed gears, each driving one or two visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a bench — the open wall clock beside the board: one wheel driving a visibly smaller identical one, the smallest solid and stamped 1 — the helper naming everything under a hundred

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — one pace in at the bench's near end, one hand flat on the tray rim, chin lifted to the floating words; Dry appraisal shaken loose: brows raised together, lids wide, mouth open, head tilted back, weight on the back heel, gaze up at the floating Million tile

[MODIFIERS] output-bench: the flat tray at the light end holding the finished word tiles in arrival order

[DATA] Three slug groups on the bench — one; two-three-four; five-six-seven — with the thousand and million scales chalked beside them.

[ODDITY] Each chalked chunk-word peels off the board and hangs itself in the air in scale order, the Million tile floating highest, unsupported.

[TONE] warm triumph, medium: Golden low sun through the shop window, dust motes over the output tray, even wash from the door side. Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Spelling the digits left to right one at a time, so the thousand and million scales never land in the right place.)
```

## Recall probe (§15)
1. **Which room?** the foundry type-shop with a chalkboard and an open wall clock
2. **Who is in it, doing what?** a boy in goggles chalking a chunk into words, a tortoise setting the word tiles on the tray
3. **What is impossible?** the finished chunk-words peeling off the board and hanging in the air in scale order
4. **What does it mean?** split the number into three-digit chunks, name each chunk from the lookup tables, append its scale word

## Encoder notes
Two rules fire: chalk-pair (the below20/tens lookup mapping) and gear-nest (helper recurses on n % 100, pure recursion, no memo). Big Idea test — 'chunk it in threes and spell each chunk' — puts the mapping in the whispered sentence, so chalk-pair anchors and the fired gear-nest stays in scene as unmanned support, never dropped. Buffer fires because the answer is a built string. Setting is the string being assembled. Rule 2 reaction: H witnesses, Link keeps the working face. Element count 7.
