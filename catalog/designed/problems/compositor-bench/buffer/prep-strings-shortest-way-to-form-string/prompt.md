# Shortest Way to Form String — memory room

> Medium · Strings / Strings · pattern: Two Pointers Greedy · O(|source| · |target|) worst
> Folder: `problems/compositor-bench/buffer/prep-strings-shortest-way-to-form-string/` · legacy plate: `memory-scenes/problems/strings/shortest-way-to-form-string.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given strings source and target, return the minimum number of subsequences of source whose concatenation equals target, or -1 if target cannot be formed.
- **Idea:** Repeatedly sweep source left to right to consume the longest possible prefix of the remaining target; zero progress means the target is impossible.
- **Recipe:** repeatedly sweep source to consume the longest remaining target prefix; if a sweep makes no progress, return -1
- **Tags:** string, greedy · **Shared code:** guard-empty

## The turn (five words)
**Restart source, keep target place**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-shortest-way-to-form-string",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Attic compositor bench with source ABC, target ABCBC, and two completed subsequence trays.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "The source Buffer presents PASS 1 ABC while the second Buffer presents PASS 2 BC to complete target ABCBC.",
    "face": "Unbothered serenity: half-lidded eyes, tiny closed smile, head level along the rail, one deliberate foot landing on the first tile, weight forward"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "The second Buffer stands beside the completed BC second-pass tray.",
      "face": "Unbothered serenity: half-lidded eyes, tiny smile, head turned to the source rail, tile held up in both hands, weight even"
    }
  ],
  "cast": [
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "mid-depth between the rails' far ends, a stack of spare tiles under one arm, chest turned to the doubled footprints",
    "face": "Measured double-take: brows up, mouth closed, head and chest turned to the restarting prints, chin lifted, hand paused, weight on the heels"
  },
  "null_marker": null,
  "data": "Source \"abc\", target \"abcbc\". Pass 1 takes ABC; pass 2 takes BC. ABC+BC=ABCBC, so the minimum is 2 subsequences.",
  "modifiers": [],
  "props": [],
  "turn": "Restart source, keep target place",
  "oddity": "The two separate pass trays align under the five-letter target as one completed answer.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Even warm wash from a dormer window down both rails, sleeves-rolled calm, motes drifting",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(|source| · |target|)"
  },
  "trap": null,
  "probe": {
    "room": "the attic bench with source, target, and two completed pass trays",
    "who": "two Buffers beside ABC and BC while H checks their joined target",
    "impossible": "the two passes settling themselves into the full target",
    "means": "walk source again and again, advancing target only on a match; each restart counts one subsequence; a lap with no progress means -1"
  },
  "notes": "Published example: source ABC forms target ABCBC in exactly two subsequences, ABC and BC. Both views show ANSWER 2."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_318 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Attic compositor bench with source ABC, target ABCBC, and two completed subsequence trays.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — The source Buffer presents PASS 1 ABC while the second Buffer presents PASS 2 BC to complete target ABCBC.; Unbothered serenity: half-lidded eyes, tiny closed smile, head level along the rail, one deliberate foot landing on the first tile, weight forward

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — The second Buffer stands beside the completed BC second-pass tray.; Unbothered serenity: half-lidded eyes, tiny smile, head turned to the source rail, tile held up in both hands, weight even

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — mid-depth between the rails' far ends, a stack of spare tiles under one arm, chest turned to the doubled footprints; Measured double-take: brows up, mouth closed, head and chest turned to the restarting prints, chin lifted, hand paused, weight on the heels

[DATA] Source "abc", target "abcbc". Pass 1 takes ABC; pass 2 takes BC. ABC+BC=ABCBC, so the minimum is 2 subsequences.

[ODDITY] The two separate pass trays align under the five-letter target as one completed answer.

[TONE] steady craft, medium: Even warm wash from a dormer window down both rails, sleeves-rolled calm, motes drifting. Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the attic bench with source, target, and two completed pass trays
2. **Who is in it, doing what?** two Buffers beside ABC and BC while H checks their joined target
3. **What is impossible?** the two passes settling themselves into the full target
4. **What does it mean?** walk source again and again, advancing target only on a match; each restart counts one subsequence; a lap with no progress means -1

## Encoder notes
Published example: source ABC forms target ABCBC in exactly two subsequences, ABC and BC. Both views show ANSWER 2.
