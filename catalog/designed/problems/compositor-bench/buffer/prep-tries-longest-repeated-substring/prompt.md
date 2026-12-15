# Longest repeated substring — memory room

> Medium · Tries / Tries · pattern: Suffix array + LCP scan · O(s^2 log s)
> Folder: `problems/compositor-bench/buffer/prep-tries-longest-repeated-substring/` · legacy plate: `memory-scenes/problems/tries/prep-tries-longest-repeated-substring.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string str, return its longest substring that occurs at least twice (the two occurrences may overlap), or "" if no substring repeats; when several repeated substrings share the maximum length, any one of them is accepted.
- **Idea:** Sort all suffixes; the longest common prefix found among adjacent pairs is the repeat.
- **Recipe:** sort suffixes; take max lcp over adjacent pairs
- **Tags:** trie, array · **Shared code:** sort-call, visited-mark

## The turn (five words)
**Sorted neighbours share the most.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-tries-longest-repeated-substring",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Print shop compositor's bench under a shuttered window, a rack of long tile rails holding single-letter tiles in rows.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer highlights the blue ab prefix on the top two adjacent sorted suffix rails while the second Buffer shows ab as the output and Bruno watches.",
    "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands holding the raised tile, chin level, shoulders unhurried."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "on the rail directly below, holding up his own third tile against the anchor's, his differing fourth tile already lifted",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level toward the fused tiles"
    }
  ],
  "cast": [
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "one pace in on the side wall, one flat hand on the bench top beside the rail rack",
    "face": "Protective frown — brows down, mouth pressed tight, feet planted wide, chest and gaze turned to the fused tiles"
  },
  "null_marker": null,
  "data": "Input abab has sorted suffixes index2:ab, index0:abab, index3:b, index1:bab. The first adjacent pair shares LCP ab of length 2; ab occurs at original indices 0 and 2 and is the longest repeat.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the rack's rails already stacked in alphabetical order, no hand on them"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "the LCP=2 marker beside the top two suffix rails"
    },
    {
      "id": "adjacent-hands",
      "where": "only the first two neighboring sorted rails have a blue shared-prefix highlight"
    }
  ],
  "turn": "Sorted neighbours share the most.",
  "oddity": "A blue matched pair spans the first two adjacent rails while two yellow ab windows glow at original indices 0..1 and 2..3.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Cool even wash raking past the doorway at forty-five degrees, dust hanging over the racked rails",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(s^2 log s)"
  },
  "trap": "Compare every pair of substrings directly — sorting the suffixes is what removes the outer pair loop.",
  "probe": {
    "room": "the print-shop compositor's bench with its rack of tile rails",
    "who": "two Buffers highlighting ab on neighboring suffix rails while Bruno watches",
    "impossible": "the blue ab pair spanning both rails and reappearing in two yellow original-string windows",
    "means": "sort all suffixes and compare adjacent longest common prefixes; the largest gives the repeated substring"
  },
  "notes": "Worked-example audit: Exact first Learn case str=abab has suffix order [ab,abab,b,bab] with source indices [2,0,3,1]. Adjacent LCP maximum is 2, and ab starts at positions 0 and 2. The old BANANA rail mixed incomplete suffixes and claimed a different match."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Prop: [`adjacent-hands`](../../../../assets/props/adjacent-hands/prompt.md) — adjacent-pair comparison
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_408 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Print shop compositor's bench under a shuttered window, a rack of long tile rails holding single-letter tiles in rows.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer highlights the blue ab prefix on the top two adjacent sorted suffix rails while the second Buffer shows ab as the output and Bruno watches.; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands holding the raised tile, chin level, shoulders unhurried.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — on the rail directly below, holding up his own third tile against the anchor's, his differing fourth tile already lifted; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, head level toward the fused tiles

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — one pace in on the side wall, one flat hand on the bench top beside the rail rack; Protective frown — brows down, mouth pressed tight, feet planted wide, chest and gaze turned to the fused tiles

[MODIFIERS] sorting: the rack's rails already stacked in alphabetical order, no hand on them · high-water-peg: the LCP=2 marker beside the top two suffix rails · adjacent-hands: only the first two neighboring sorted rails have a blue shared-prefix highlight

[DATA] Input abab has sorted suffixes index2:ab, index0:abab, index3:b, index1:bab. The first adjacent pair shares LCP ab of length 2; ab occurs at original indices 0 and 2 and is the longest repeat.

[ODDITY] A blue matched pair spans the first two adjacent rails while two yellow ab windows glow at original indices 0..1 and 2..3.

[TONE] steady craft, subtle: Cool even wash raking past the doorway at forty-five degrees, dust hanging over the racked rails. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every pair of substrings directly — sorting the suffixes is what removes the outer pair loop.)
```

## Recall probe (§15)
1. **Which room?** the print-shop compositor's bench with its rack of tile rails
2. **Who is in it, doing what?** two Buffers highlighting ab on neighboring suffix rails while Bruno watches
3. **What is impossible?** the blue ab pair spanning both rails and reappearing in two yellow original-string windows
4. **What does it mean?** sort all suffixes and compare adjacent longest common prefixes; the largest gives the repeated substring

## Encoder notes
Worked-example audit: Exact first Learn case str=abab has suffix order [ab,abab,b,bab] with source indices [2,0,3,1]. Adjacent LCP maximum is 2, and ab starts at positions 0 and 2. The old BANANA rail mixed incomplete suffixes and claimed a different match.
