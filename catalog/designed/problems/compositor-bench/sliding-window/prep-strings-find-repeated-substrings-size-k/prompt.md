# Find repeated substrings size K — memory room

> Medium · Strings / Strings · pattern: Hash set substrings · O(n*k)
> Folder: `problems/compositor-bench/sliding-window/prep-strings-find-repeated-substrings-size-k/` · legacy plate: `memory-scenes/problems/strings/find-repeated-substrings-size-k.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s and an integer k, return, in any order, every distinct substring of length k that occurs at least twice in s (occurrences may overlap); return an empty list if there is none.
- **Idea:** Slide a length-K window; map tallies each substring.
- **Recipe:** seen[sub]++; emit when it first hits 2
- **Tags:** string, hash-map · **Shared code:** hashmap-count, visited-mark

## The turn (five words)
**Second sighting means a repeat**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-find-repeated-substrings-size-k",
  "setting": "compositor-bench",
  "kit": "sliding-window",
  "settingLine": "Attic compositor bench with one six-tile BANANA rail, two ANA sighting cards, and one output plaque.",
  "anchor": {
    "owner": null,
    "beacon": "sliding-window",
    "performer": "h",
    "action": "H compares separate ANA cards from positions 1 and 3 of the same six-tile BANANA input.",
    "face": "Measured double-take: brows up, mouth closed, head and chest turned to the rising strip, one hand paused on an upright, weight back."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Buffer presents the single repeated substring ANA in the output plaque.",
      "face": "Unbothered serenity: half-lidded, tiny smile, deliberate hands."
    }
  ],
  "cast": [
    "h"
  ],
  "witness": null,
  "null_marker": null,
  "data": "BANANA has exactly six indexed tiles B0 A1 N2 A3 N4 A5. With k=3, ANA appears at starts 1 and 3, so output is [\"ana\"].",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "identical strip tags stacking on one hook per distinct run — seen[sub] += 1"
    },
    {
      "name": "duplicate detection",
      "where": "the two unmistakably identical a b c runs on the rail"
    }
  ],
  "props": [
    {
      "id": "output-bench",
      "where": "a single output plaque containing [\"ana\"] with starts 1 and 3"
    }
  ],
  "turn": "Second sighting means a repeat",
  "oddity": "Two identical ANA sighting cards rise above one BANANA source row, while the output lists the substring only once.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "warm even wash from the round window, a brighter disc on the rail's last tiles, calm loft air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n·k)"
  },
  "trap": "Compare every length-k slice with every later slice — quadratic pairs instead of one pass through a seen-count map.",
  "probe": {
    "room": "the loft bench with one six-tile BANANA source",
    "who": "H comparing the two ANA cards while Buffer holds the output",
    "impossible": "two overlapping sightings appearing as separate cards without duplicating any source tile",
    "means": "slide a k-wide window; count each slice in a map; the moment a slice's count reaches two, emit it"
  },
  "notes": "Published example: BANANA, k=3 has repeated ANA at starts 1 and 3. Both images have exactly six source tiles, no duplicate index, and output [\"ana\"]."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`sliding-window`](../../../../assets/beacons/sliding-window/prompt.md) performed by [H](../../../../memory-language/characters/h/h.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_360 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Attic compositor bench with one six-tile BANANA rail, two ANA sighting cards, and one output plaque.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:sliding-window performed by H] a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright — H compares separate ANA cards from positions 1 and 3 of the same six-tile BANANA input.; Measured double-take: brows up, mouth closed, head and chest turned to the rising strip, one hand paused on an upright, weight back.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer presents the single repeated substring ANA in the output plaque.; Unbothered serenity: half-lidded, tiny smile, deliberate hands.

[MODIFIERS] frequency counting: identical strip tags stacking on one hook per distinct run — seen[sub] += 1 · duplicate detection: the two unmistakably identical a b c runs on the rail · output-bench: a single output plaque containing ["ana"] with starts 1 and 3

[DATA] BANANA has exactly six indexed tiles B0 A1 N2 A3 N4 A5. With k=3, ANA appears at starts 1 and 3, so output is ["ana"].

[ODDITY] Two identical ANA sighting cards rise above one BANANA source row, while the output lists the substring only once.

[TONE] steady craft, medium: warm even wash from the round window, a brighter disc on the rail's last tiles, calm loft air.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Compare every length-k slice with every later slice — quadratic pairs instead of one pass through a seen-count map.)
```

## Recall probe (§15)
1. **Which room?** the loft bench with one six-tile BANANA source
2. **Who is in it, doing what?** H comparing the two ANA cards while Buffer holds the output
3. **What is impossible?** two overlapping sightings appearing as separate cards without duplicating any source tile
4. **What does it mean?** slide a k-wide window; count each slice in a map; the moment a slice's count reaches two, emit it

## Encoder notes
Published example: BANANA, k=3 has repeated ANA at starts 1 and 3. Both images have exactly six source tiles, no duplicate index, and output ["ana"].
