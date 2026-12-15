# Sentence Screen Fitting — memory room

> Medium · Dynamic Programming / Reference problems · pattern: Pointer simulation · O(rows · maxWordLen)
> Folder: `problems/compositor-bench/sliding-window/imp-83-sentence-screen-fitting/` · legacy plate: `memory-scenes/problems/dynamic-programming/sentence-screen-fitting.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a sentence as a list of words and a screen of rows × cols, return how many times the whole sentence can be written on the screen. Words keep their order, a word is never split across lines, consecutive words on a line are separated by one space, and a new copy continues right after the previous one.
- **Idea:** Circular sentence string; advance start by cols each row.
- **Recipe:** Pointer simulation; Circular sentence string; advance start by cols each row
- **Tags:** dynamic-programming, string · **Shared code:** guard-empty, prefix-sum

## The turn (five words)
**Advance one endless looping sentence**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-83-sentence-screen-fitting",
  "setting": "compositor-bench",
  "kit": "sliding-window",
  "settingLine": "A tall compositor's loft: one long tile rail on the bench, a ruled screen board fixed above it.",
  "anchor": {
    "owner": null,
    "beacon": "sliding-window",
    "performer": "h",
    "action": "Hands flat on both uprights of the glassless frame spanning four tiles, dragging it back one tile onto the blank spacer before a word, leaning that way.",
    "face": "Appraising jolt — one eye narrowed to a slit, cheek pushed up, head snapped up at the curving rail, hands locked on the uprights"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Laying the sentence tiles along the rail, a low blank spacer tile set after each word",
      "face": "Unbothered serenity — half-lidded, tiny smile, deliberate hands laying each tile perfectly straight"
    }
  ],
  "cast": [
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Sentence words HELLO and WORLD; a two-row, eight-column screen board shows HELLO plus three blanks on the first row and WORLD plus three blanks on the second, completing one sentence.",
  "modifiers": [],
  "props": [
    {
      "id": "spacer-blanks",
      "where": "the low blank tiles after each word — the joined spaces the frame's left edge must land on"
    },
    {
      "id": "lazy-susan-ring-buffer",
      "where": "the rail closing into a ring so the index runs on past the last tile into the first"
    }
  ],
  "turn": "Advance one endless looping sentence",
  "oddity": "The word-tile rail bends around the bench and continues toward a looping return while the frame keeps tracing its repeating sequence.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even rake from beside and above the doorway along the rail, sawdust hanging in the beam",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(rows · maxWordLen)"
  },
  "trap": "Fill the screen cell by cell, word by word, for every row — simulating characters instead of jumping one index per row.",
  "probe": {
    "room": "the compositor's loft, a tile rail under a ruled screen board",
    "who": "a very tall man with a hand on each upright of a wooden frame, a tortoise laying tiles",
    "impossible": "the word-tile rail curving back toward its own beginning while carrying the frame",
    "means": "join the sentence with trailing spaces, jump the index by cols per row, then back up to a space"
  },
  "notes": "One anchor-grade rule fires: a window of width cols advanced per row and pulled back while it splits a word is the sliding-window beacon (expand right, shrink left while invalid) — rule 1, done. Strings fires Buffer as support. The circular index is the lazy-susan prop plus the oddity; the joined spaces are the spacer blanks. sliding-window is not a state beacon and the rail moves the frame in his hands, so H takes the reaction under direct contact — no witness, two characters. H cast for the tall frame against the loft and to keep the neighbour rooms' humans apart."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`sliding-window`](../../../../assets/beacons/sliding-window/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`spacer-blanks`](../../../../assets/props/spacer-blanks/prompt.md) — delimiters
- Prop: [`lazy-susan-ring-buffer`](../../../../assets/props/lazy-susan-ring-buffer/prompt.md) — circular buffer / modulo indexing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_391 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A tall compositor's loft: one long tile rail on the bench, a ruled screen board fixed above it.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:sliding-window performed by H] a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright — Hands flat on both uprights of the glassless frame spanning four tiles, dragging it back one tile onto the blank spacer before a word, leaning that way.; Appraising jolt — one eye narrowed to a slit, cheek pushed up, head snapped up at the curving rail, hands locked on the uprights

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Laying the sentence tiles along the rail, a low blank spacer tile set after each word; Unbothered serenity — half-lidded, tiny smile, deliberate hands laying each tile perfectly straight

[MODIFIERS] spacer-blanks: the low blank tiles after each word — the joined spaces the frame's left edge must land on · lazy-susan-ring-buffer: the rail closing into a ring so the index runs on past the last tile into the first

[DATA] Sentence words HELLO and WORLD; a two-row, eight-column screen board shows HELLO plus three blanks on the first row and WORLD plus three blanks on the second, completing one sentence.

[ODDITY] The word-tile rail bends around the bench and continues toward a looping return while the frame keeps tracing its repeating sequence.

[TONE] steady craft, medium: Warm even rake from beside and above the doorway along the rail, sawdust hanging in the beam.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Fill the screen cell by cell, word by word, for every row — simulating characters instead of jumping one index per row.)
```

## Recall probe (§15)
1. **Which room?** the compositor's loft, a tile rail under a ruled screen board
2. **Who is in it, doing what?** a very tall man with a hand on each upright of a wooden frame, a tortoise laying tiles
3. **What is impossible?** the word-tile rail curving back toward its own beginning while carrying the frame
4. **What does it mean?** join the sentence with trailing spaces, jump the index by cols per row, then back up to a space

## Encoder notes
One anchor-grade rule fires: a window of width cols advanced per row and pulled back while it splits a word is the sliding-window beacon (expand right, shrink left while invalid) — rule 1, done. Strings fires Buffer as support. The circular index is the lazy-susan prop plus the oddity; the joined spaces are the spacer blanks. sliding-window is not a state beacon and the rail moves the frame in his hands, so H takes the reaction under direct contact — no witness, two characters. H cast for the tall frame against the loft and to keep the neighbour rooms' humans apart.
