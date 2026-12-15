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

## Room spec (grammar v2.15)
```json
{
  "id": "imp-83-sentence-screen-fitting",
  "setting": "compositor-bench",
  "kit": "sliding-window",
  "settingLine": "Compositor loft: a curved word-tile conveyor beneath a two-row screen board; plain plaster wall.",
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
  "oddity": "The sentence rail curves back toward its beginning as the two screen rows complete one HELLO WORLD copy.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even rake from beside and above the doorway along the rail, sawdust hanging in the beam",
    "deepSource": false
  },
  "probe": {
    "room": "the compositor's loft, a tile rail under a ruled screen board",
    "who": "a very tall man with a hand on each upright of a wooden frame, a tortoise laying tiles",
    "impossible": "the word-tile rail curving back toward its own beginning while carrying the frame",
    "means": "join the sentence with trailing spaces, jump the index by cols per row, then back up to a space"
  },
  "notes": "Two rows of eight cells show HELLO plus three blanks, then WORLD plus three blanks: one full sentence. The Go reference joins words with spaces and a trailing space, jumps the cursor by cols per row, then backs up if a word would split. Exact time O(rows · maxWordLen), space O(sentence length); reviewed linear danger family treats rows as the repeated scale with bounded word backtracking. No framed staircase picture remains.",
  "grammar": "v2.15",
  "danger": {
    "complexity": "O(rows · maxWordLen)",
    "family": "O(n)",
    "bound": "worst-case"
  },
  "textures": [
    {
      "surface": "wall",
      "detail": "fine loft-plaster crack"
    },
    {
      "surface": "furniture",
      "detail": "tiny chip on board frame"
    },
    {
      "surface": "asset",
      "detail": "conveyor scuff by blank spacer",
      "nearCue": true
    },
    {
      "surface": "rug",
      "detail": "frayed orange rug corner"
    },
    {
      "surface": "person",
      "detail": "bandage on H hand"
    }
  ]
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`sliding-window`](../../../../../assets/beacons/sliding-window/prompt.md) performed by [H](../../../../../memory-language/characters/h/h.md)
- Support owner: [BUFFER](../../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`spacer-blanks`](../../../../../assets/props/spacer-blanks/prompt.md) — delimiters
- Prop: [`lazy-susan-ring-buffer`](../../../../../assets/props/lazy-susan-ring-buffer/prompt.md) — circular buffer / modulo indexing
- Rug: [`difficulty-rug`](../../../../../assets/channels/difficulty-rug/prompt-v2.5.md) — undyed neutral wool, 2 stripes
- Runtime danger: [`runtime-danger`](../../../../../assets/channels/runtime-danger/prompt.md) — O(rows · maxWordLen) (worst-case); family O(n)

## Render prompt — paste-ready (§12 order)

_414 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Compositor loft: a curved word-tile conveyor beneath a two-row screen board; plain plaster wall.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:sliding-window performed by H] a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright — Hands flat on both uprights of the glassless frame spanning four tiles, dragging it back one tile onto the blank spacer before a word, leaning that way.; Appraising jolt — one eye narrowed to a slit, cheek pushed up, head snapped up at the curving rail, hands locked on the uprights

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Laying the sentence tiles along the rail, a low blank spacer tile set after each word; Unbothered serenity — half-lidded, tiny smile, deliberate hands laying each tile perfectly straight

[MODIFIERS] spacer-blanks: the low blank tiles after each word — the joined spaces the frame's left edge must land on · lazy-susan-ring-buffer: the rail closing into a ring so the index runs on past the last tile into the first

[DATA] Sentence words HELLO and WORLD; a two-row, eight-column screen board shows HELLO plus three blanks on the first row and WORLD plus three blanks on the second, completing one sentence.

[ODDITY] The sentence rail curves back toward its beginning as the two screen rows complete one HELLO WORLD copy.

[TONE] steady craft, medium: Warm even rake from beside and above the doorway along the rail, sawdust hanging in the beam. Preserve each authored expression: BUFFER: Unbothered serenity — half-lidded, tiny smile; H: Appraising jolt — one eye narrowed to a slit.

[RUG] undyed neutral wool rug with 2 border stripes; one complete band visible, underfoot, secondary.

[DANGER] Broad green moss and foliage make the room visibly green; living growth traces one continuous route through it, with leaves drifting near the floor; the anchor and data stay clear. Whole-room environment behind the anchor; cast and data remain clear. Physical particles and distance must read in grayscale. Ambient color only, never the key light or oddity. No framed picture, stairs, glyph, or chart encodes runtime.

[TEXTURE] fine loft-plaster crack; tiny chip on board frame; conveyor scuff by blank spacer; frayed orange rug corner; bandage on H hand.
```

## Recall probe (§15)
1. **Which room?** the compositor's loft, a tile rail under a ruled screen board
2. **Who is in it, doing what?** a very tall man with a hand on each upright of a wooden frame, a tortoise laying tiles
3. **What is impossible?** the word-tile rail curving back toward its own beginning while carrying the frame
4. **What does it mean?** join the sentence with trailing spaces, jump the index by cols per row, then back up to a space

## Encoder notes
Two rows of eight cells show HELLO plus three blanks, then WORLD plus three blanks: one full sentence. The Go reference joins words with spaces and a trailing space, jumps the cursor by cols per row, then backs up if a word would split. Exact time O(rows · maxWordLen), space O(sentence length); reviewed linear danger family treats rows as the repeated scale with bounded word backtracking. No framed staircase picture remains.
