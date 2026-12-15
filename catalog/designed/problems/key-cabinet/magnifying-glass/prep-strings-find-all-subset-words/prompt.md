# Find all subset words — memory room

> Medium · Strings / Strings · pattern: Multiset match · O(n)
> Folder: `problems/key-cabinet/magnifying-glass/prep-strings-find-all-subset-words/` · legacy plate: `memory-scenes/problems/strings/find-all-subset-words.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string text and a list of words, return (in any order) every word that can be spelled from text's letters, using each letter at most as many times as it occurs in text; each word is checked on its own against all of text.
- **Idea:** Each word's letters must fit inside text's letter pile.
- **Recipe:** count text; word letter freq must stay <= text
- **Tags:** string · **Shared code:** sort-call, hashmap-count

## The turn (five words)
**No letter beyond text's count**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-find-all-subset-words",
  "setting": "key-cabinet",
  "kit": "magnifying-glass",
  "settingLine": "Round-skylit entry hall: eight CODEBASE letter tags on a pegboard above five word trays.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "ness",
    "action": "Ness compares the CODEBASE source letters through her lens against the five valid word trays below.",
    "face": "Detail fascination: leaning in, lens an inch from the hook, head craned over it, lids wide, mouth slightly open, weight on the toes."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Buffer presents the CODE, BASE, CAB, ACE, and BAD trays beneath the source letters.",
      "face": "Unbothered serenity: half-lidded, tiny smile, deliberate hands."
    }
  ],
  "cast": [
    "ness",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "mid-depth beside the source board, a spare tag in one hand, looking at the five accepted trays",
    "face": "Measured double-take: brows up, mouth closed, head and chest turned to the curling hook, chin lifted, hand paused mid-gesture, weight back on the heels."
  },
  "null_marker": null,
  "data": "Source text CODEBASE has letters C,O,D,E,B,A,S,E. The five checked words CODE, BASE, CAB, ACE, BAD all fit its letter counts; the answer is those five words.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "identical tags stacked per letter hook — the text's tally; the word's own tally is the tiles Buffer has lifted"
    }
  ],
  "props": [
    {
      "id": "output-bench",
      "where": "five separate accepted-word trays under the CODEBASE source board"
    }
  ],
  "turn": "No letter beyond text's count",
  "oddity": "The five accepted word trays settle into place beneath the source letters as Ness checks their counts.",
  "tone": {
    "register": "comic chaos",
    "intensity": "medium",
    "light": "bright even skylight wash straight down, the hook's snapping shadow on the tiles below, dust in the shaft",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Call text.count for every letter of every word — rescanning the text each time instead of counting it once.",
  "probe": {
    "room": "the skylit hall with CODEBASE above five output trays",
    "who": "Ness inspecting the five trays through a lens, Buffer presenting them, and H watching",
    "impossible": "all five valid words arranging themselves below the available source letters",
    "means": "count the text once; per word, tally as you go and reject the moment a letter's tally exceeds the text's"
  },
  "notes": "The published example uses CODEBASE and five valid words CODE, BASE, CAB, ACE, BAD. Every displayed word fits the source multiset. Ness compares counts with a lens while Buffer presents the output trays."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_423 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Round-skylit entry hall: eight CODEBASE letter tags on a pegboard above five word trays.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by NESS] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Ness compares the CODEBASE source letters through her lens against the five valid word trays below.; Detail fascination: leaning in, lens an inch from the hook, head craned over it, lids wide, mouth slightly open, weight on the toes.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer presents the CODE, BASE, CAB, ACE, and BAD trays beneath the source letters.; Unbothered serenity: half-lidded, tiny smile, deliberate hands.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — mid-depth beside the source board, a spare tag in one hand, looking at the five accepted trays; Measured double-take: brows up, mouth closed, head and chest turned to the curling hook, chin lifted, hand paused mid-gesture, weight back on the heels.

[MODIFIERS] frequency counting: identical tags stacked per letter hook — the text's tally; the word's own tally is the tiles Buffer has lifted · output-bench: five separate accepted-word trays under the CODEBASE source board

[DATA] Source text CODEBASE has letters C,O,D,E,B,A,S,E. The five checked words CODE, BASE, CAB, ACE, BAD all fit its letter counts; the answer is those five words.

[ODDITY] The five accepted word trays settle into place beneath the source letters as Ness checks their counts.

[TONE] comic chaos, medium: bright even skylight wash straight down, the hook's snapping shadow on the tiles below, dust in the shaft. Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Call text.count for every letter of every word — rescanning the text each time instead of counting it once.)
```

## Recall probe (§15)
1. **Which room?** the skylit hall with CODEBASE above five output trays
2. **Who is in it, doing what?** Ness inspecting the five trays through a lens, Buffer presenting them, and H watching
3. **What is impossible?** all five valid words arranging themselves below the available source letters
4. **What does it mean?** count the text once; per word, tally as you go and reject the moment a letter's tally exceeds the text's

## Encoder notes
The published example uses CODEBASE and five valid words CODE, BASE, CAB, ACE, BAD. Every displayed word fits the source multiset. Ness compares counts with a lens while Buffer presents the output trays.
