# Run length encoding — memory room

> Medium · Strings / Strings · pattern: Run-length · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-run-length-encoding/` · legacy plate: `memory-scenes/problems/strings/run-length-encoding.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s, return its run-length encoding: each maximal run of equal adjacent characters becomes that character followed by the run's length in decimal ("aaabbc" → "a3b2c1"); an empty s returns "".
- **Idea:** Squash each equal run into char+count.
- **Recipe:** same -> run++; else flush char,run and reset
- **Tags:** string · **Shared code:** guard-empty, window-slide, prefix-sum

## The turn (five words)
**Same run grows, change flushes**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-run-length-encoding",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Narrow galley compositor bench with porthole, complete six-letter input and six-character encoding.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer points to the three run counts a×3, b×2, c×1 above the fully written A3B2C1 output.",
    "face": "Unbothered serenity: half-lidded eyes, tiny closed smile, head tilted to the mismatched pair, deliberate hands flat on both tiles, weight even"
  },
  "support": [],
  "cast": [
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "mid-depth beside the output tray, an empty tile box in his hands, head tipped toward the fused tiles",
    "face": "Caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the fused tiles, weight rocked back"
  },
  "null_marker": null,
  "data": "Input aaabbc consists of aaa, bb, c. Encode all three consecutive runs to output a3b2c1.",
  "modifiers": [],
  "props": [
    {
      "id": "output-bench",
      "where": "the complete six-character A3B2C1 output plaque"
    }
  ],
  "turn": "Same run grows, change flushes",
  "oddity": "The three input runs settle into count cards before becoming the complete encoded output.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm even wash from the porthole across the oak, sleeves-rolled calm, still air",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "the galley bench with a porthole and complete input/output plaques",
    "who": "Buffer pointing at the three run counts while Leo checks the encoding",
    "impossible": "the runs counting themselves and joining the finished output",
    "means": "same as the run: run++; different: flush letter and count, reset"
  },
  "notes": "Published example: AAABBC becomes A3B2C1. Both views show every input character, all three run counts, and the final C1 flush."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_249 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Narrow galley compositor bench with porthole, complete six-letter input and six-character encoding.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer points to the three run counts a×3, b×2, c×1 above the fully written A3B2C1 output.; Unbothered serenity: half-lidded eyes, tiny closed smile, head tilted to the mismatched pair, deliberate hands flat on both tiles, weight even

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — mid-depth beside the output tray, an empty tile box in his hands, head tipped toward the fused tiles; Caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the fused tiles, weight rocked back

[MODIFIERS] output-bench: the complete six-character A3B2C1 output plaque

[DATA] Input aaabbc consists of aaa, bb, c. Encode all three consecutive runs to output a3b2c1.

[ODDITY] The three input runs settle into count cards before becoming the complete encoded output.

[TONE] steady craft, subtle: Warm even wash from the porthole across the oak, sleeves-rolled calm, still air. Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the galley bench with a porthole and complete input/output plaques
2. **Who is in it, doing what?** Buffer pointing at the three run counts while Leo checks the encoding
3. **What is impossible?** the runs counting themselves and joining the finished output
4. **What does it mean?** same as the run: run++; different: flush letter and count, reset

## Encoder notes
Published example: AAABBC becomes A3B2C1. Both views show every input character, all three run counts, and the final C1 flush.
