# Minimum window substring — memory room

> Medium · Sliding Window / Foundation · pattern: Sliding Window with freq array · O(m+n)
> Folder: `problems/compositor-bench/sliding-window/minimum-window-substring-core/` · legacy plate: `memory-scenes/problems/sliding-window/minimum-window-substring.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given strings s and t, return the shortest substring of s that contains every character of t, counting repeats (the leftmost one if several are equally short), or "" if no substring does.
- **Idea:** Use a frequency array `[128]int` for `t`. Track `need` = how many characters of `t` (with repeats) the window still lacks.
- **Recipe:** Count required characters in `freq`; expand right to satisfy them, then shrink left while all are covered, keeping the shortest valid window.
- **Tags:** sliding-window, array · **Shared code:** —

## The turn (five words)
**Shrink left while still valid.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "minimum-window-substring-core",
  "setting": "compositor-bench",
  "kit": "sliding-window",
  "settingLine": "School stage-prop workshop bench, one long tile rail down its length, a flat type case lying beside it.",
  "anchor": {
    "owner": null,
    "beacon": "sliding-window",
    "performer": "ness",
    "action": "Ness holds the wooden sliding frame around only index-4 C, index-5 B, and index-6 A; Buffer waits beside the last C tile.",
    "face": "Doubting lean-in — brows drawn hard, lips parted, head craned low toward the tugging type case, one hand still on the upright."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "laying the next letter tile at the rail's right end, tile footprints along the bench behind him",
      "face": "Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, chin level, weight even"
    }
  ],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Nine ordered source tiles A,D,B,E,C,B,A,N,C at indices 0..8 and target characters A,B,C. The smallest complete window is indices 4..6, exactly C,B,A, length 3, output CBA.",
  "modifiers": [
    {
      "name": "frequency counting",
      "where": "the flat wooden type case on the bench, identical tiles stacked in three compartments, every other compartment present and empty"
    }
  ],
  "props": [
    {
      "id": "string-type-case",
      "where": "the fixed-grid type case standing in for the [128] frequency array — every compartment present, most of them empty"
    }
  ],
  "turn": "Shrink left while still valid.",
  "oddity": "The frame locks around the three-letter CBA window as the A, B and C type-case compartments pull inward together.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash raking in past the doorway at forty-five degrees, sawdust hanging over the rail",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n + m)"
  },
  "trap": "Test every substring of s against t — the window is exactly what removes that nested loop.",
  "probe": {
    "room": "the stage-prop workshop bench with its long tile rail and flat type case",
    "who": "Ness holding a frame around three tiles CBA at indices 4..6, with Buffer near the final C",
    "impossible": "the three required type-case compartments locking the frame over CBA",
    "means": "expand right until every needed character is covered, then shrink left while the window still qualifies"
  },
  "notes": "Worked-example audit: Exact first Learn case is s=ADBECBANC, t=ABC, output CBA at indices 4..6. The old canonical art instead spelled ADOBECODEBANC and framed a different span."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`sliding-window`](../../../../assets/beacons/sliding-window/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`string-type-case`](../../../../assets/props/string-type-case/prompt.md) — a fixed-size frequency array indexed by character, vs a hash map
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_365 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] School stage-prop workshop bench, one long tile rail down its length, a flat type case lying beside it.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:sliding-window performed by NESS] a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright — Ness holds the wooden sliding frame around only index-4 C, index-5 B, and index-6 A; Buffer waits beside the last C tile.; Doubting lean-in — brows drawn hard, lips parted, head craned low toward the tugging type case, one hand still on the upright.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — laying the next letter tile at the rail's right end, tile footprints along the bench behind him; Unbothered serenity — half-lidded eyes, tiny smile, deliberate hands, chin level, weight even

[MODIFIERS] frequency counting: the flat wooden type case on the bench, identical tiles stacked in three compartments, every other compartment present and empty · string-type-case: the fixed-grid type case standing in for the [128] frequency array — every compartment present, most of them empty

[DATA] Nine ordered source tiles A,D,B,E,C,B,A,N,C at indices 0..8 and target characters A,B,C. The smallest complete window is indices 4..6, exactly C,B,A, length 3, output CBA.

[ODDITY] The frame locks around the three-letter CBA window as the A, B and C type-case compartments pull inward together.

[TONE] steady craft, medium: Warm even wash raking in past the doorway at forty-five degrees, sawdust hanging over the rail.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Test every substring of s against t — the window is exactly what removes that nested loop.)
```

## Recall probe (§15)
1. **Which room?** the stage-prop workshop bench with its long tile rail and flat type case
2. **Who is in it, doing what?** Ness holding a frame around three tiles CBA at indices 4..6, with Buffer near the final C
3. **What is impossible?** the three required type-case compartments locking the frame over CBA
4. **What does it mean?** expand right until every needed character is covered, then shrink left while the window still qualifies

## Encoder notes
Worked-example audit: Exact first Learn case is s=ADBECBANC, t=ABC, output CBA at indices 4..6. The old canonical art instead spelled ADOBECODEBANC and framed a different span.
