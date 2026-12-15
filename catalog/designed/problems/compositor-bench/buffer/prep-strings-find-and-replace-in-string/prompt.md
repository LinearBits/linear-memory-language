# Find and Replace in String — memory room

> Medium · Strings / Strings · pattern: Index Map · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-find-and-replace-in-string/` · legacy plate: `memory-scenes/problems/strings/find-and-replace-in-string.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s and k operations (indices[i], sources[i], targets[i]), replace sources[i] with targets[i] wherever sources[i] occurs in the original s starting at indices[i], applying all such replacements simultaneously, and return the resulting string; indices may be unsorted or repeated, and the replacements that apply never overlap.
- **Idea:** Index valid replacements by start position and rebuild the string in one left-to-right pass without overlap.
- **Recipe:** validate sources at their indices, map valid replacements, then scan left to right emitting a target or the original character
- **Tags:** string · **Shared code:** sort-call

## The turn (five words)
**Rebuild anew; indices never shift**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-find-and-replace-in-string",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Brick-cellar bench with an ORIGINAL ABCD row, two replacement cards, and a completed eight-tile output.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer points from original ABCD to the two non-interfering replacements and final E E E B F F F F row.",
    "face": "Static gag: eyes fully closed mid-blink while the hands keep the strip perfectly level — still serene."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side wall, a crate of blank tiles at his knee, flinching back from the tray's end",
    "face": "Wince: shoulders up, teeth showing, head turned to the tray's far end, flinching lean-back from the bulging wall."
  },
  "null_marker": null,
  "data": "Original s=\"abcd\"; at 0 replace \"a\" with \"eee\" and at 2 replace \"cd\" with \"ffff\". Copy b unchanged. Result \"eeebffff\".",
  "modifiers": [],
  "props": [
    {
      "id": "output-bench",
      "where": "completed eight-letter E E E B F F F F output row"
    }
  ],
  "turn": "Rebuild anew; indices never shift",
  "oddity": "The output grows from four original letters to eight finished letters without changing the original checks.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "one hard bare bulb over the bench, the tray's end throwing a long shadow up the bulging wall, brick dust in the air",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Replace in the original string left to right — each replacement shifts every later index and the next source no longer lines up.",
  "probe": {
    "room": "the brick cellar with original input, two operation cards, and completed output",
    "who": "Buffer pointing at the original-index checks while Link watches",
    "impossible": "the longer output assembling itself from two simultaneous checks on the unchanged source",
    "means": "map each index to its (source, target); walk i left to right: if the source matches at i, emit the target and skip its length, else copy one tile"
  },
  "notes": "Published example: ABCD with operations 0:A→EEE and 2:CD→FFFF yields EEEBFFFF. Both images show original-index semantics and the full result."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_345 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Brick-cellar bench with an ORIGINAL ABCD row, two replacement cards, and a completed eight-tile output.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer points from original ABCD to the two non-interfering replacements and final E E E B F F F F row.; Static gag: eyes fully closed mid-blink while the hands keep the strip perfectly level — still serene.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side wall, a crate of blank tiles at his knee, flinching back from the tray's end; Wince: shoulders up, teeth showing, head turned to the tray's far end, flinching lean-back from the bulging wall.

[MODIFIERS] output-bench: completed eight-letter E E E B F F F F output row

[DATA] Original s="abcd"; at 0 replace "a" with "eee" and at 2 replace "cd" with "ffff". Copy b unchanged. Result "eeebffff".

[ODDITY] The output grows from four original letters to eight finished letters without changing the original checks.

[TONE] comic chaos, theatrical: one hard bare bulb over the bench, the tray's end throwing a long shadow up the bulging wall, brick dust in the air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Replace in the original string left to right — each replacement shifts every later index and the next source no longer lines up.)
```

## Recall probe (§15)
1. **Which room?** the brick cellar with original input, two operation cards, and completed output
2. **Who is in it, doing what?** Buffer pointing at the original-index checks while Link watches
3. **What is impossible?** the longer output assembling itself from two simultaneous checks on the unchanged source
4. **What does it mean?** map each index to its (source, target); walk i left to right: if the source matches at i, emit the target and skip its length, else copy one tile

## Encoder notes
Published example: ABCD with operations 0:A→EEE and 2:CD→FFFF yields EEEBFFFF. Both images show original-index semantics and the full result.
