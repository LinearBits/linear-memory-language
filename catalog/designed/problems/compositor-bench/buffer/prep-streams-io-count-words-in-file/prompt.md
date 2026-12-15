# Count words in file — memory room

> Easy · Streams & I/O / Streams & I/O · pattern: Scanner word tokenization · O(file size)
> Folder: `problems/compositor-bench/buffer/prep-streams-io-count-words-in-file/` · legacy plate: `memory-scenes/problems/streams-io/count-words-in-file.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the path of a text file, return the number of words in it, where a word is a maximal run of non-whitespace characters.
- **Idea:** Scanner splits the file on whitespace; count each Scan() hit.
- **Recipe:** bufio.ScanWords; ++ per Scan()
- **Tags:** design · **Shared code:** —

## The turn (five words)
**Each gap ends one word.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-streams-io-count-words-in-file",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "File-scanning compositor room with one three-word page, a token conveyor, a counter, and an EOF gate.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer separates the three words while Ness points to the token cards and the clean EOF gate.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "Buffer separates the three words while Ness points to the token cards and the clean EOF gate.",
    "face": "Attentive reaction directed toward the checked output."
  },
  "null_marker": null,
  "data": "Input page reads exactly hello world foo; three token cards read hello, world, foo; counter reads 3.",
  "modifiers": [],
  "props": [],
  "turn": "Each gap ends one word.",
  "oddity": "Each scanned word becomes one card and advances the counter; whitespace leaves no card.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(file size)"
  },
  "trap": "Read the whole file into one string before splitting — memory grows with the file the count never needed.",
  "probe": {
    "room": "File-scanning compositor room with one three-word page, a token conveyor, a counter, and an EOF gate.",
    "who": "Buffer separates the three words while Ness points to the token cards and the clean EOF gate.",
    "impossible": "Each scanned word becomes one card and advances the counter; whitespace leaves no card.",
    "means": "configure ScanWords, increment once per successful Scan(), check Err() at EOF, return 3"
  },
  "notes": "Worked-example audit: The prior generic letter scene did not display the published text or count. Both reviewed bitmaps show exactly three words and counter 3."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_268 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] File-scanning compositor room with one three-word page, a token conveyor, a counter, and an EOF gate.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer separates the three words while Ness points to the token cards and the clean EOF gate.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — Buffer separates the three words while Ness points to the token cards and the clean EOF gate.; Attentive reaction directed toward the checked output.

[DATA] Input page reads exactly hello world foo; three token cards read hello, world, foo; counter reads 3.

[ODDITY] Each scanned word becomes one card and advances the counter; whitespace leaves no card.

[TONE] steady craft, subtle: Warm room light with the input, active state, and output legible at thumbnail scale. Only NESS reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Read the whole file into one string before splitting — memory grows with the file the count never needed.)
```

## Recall probe (§15)
1. **Which room?** File-scanning compositor room with one three-word page, a token conveyor, a counter, and an EOF gate.
2. **Who is in it, doing what?** Buffer separates the three words while Ness points to the token cards and the clean EOF gate.
3. **What is impossible?** Each scanned word becomes one card and advances the counter; whitespace leaves no card.
4. **What does it mean?** configure ScanWords, increment once per successful Scan(), check Err() at EOF, return 3

## Encoder notes
Worked-example audit: The prior generic letter scene did not display the published text or count. Both reviewed bitmaps show exactly three words and counter 3.
