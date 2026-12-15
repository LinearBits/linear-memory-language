# Reverse content of file in place — memory room

> Easy · Streams & I/O / Streams & I/O · pattern: In-place byte reversal · O(file size)
> Folder: `problems/pantry-run/long-arms/prep-streams-io-reverse-content-of-file-in-place/` · legacy plate: `memory-scenes/problems/streams-io/reverse-file-in-place.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the path of a file, reverse the order of its bytes and write the result back to that same file (a file holding "hello" ends up holding "olleh"); an empty file stays empty.
- **Idea:** Read all bytes; swap ends toward the center; write back.
- **Recipe:** ReadFile; reverse slice; WriteFile
- **Tags:** design · **Shared code:** window-slide, swap, two-pointer-move

## The turn (five words)
**Swap the ends, step inward.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-streams-io-reverse-content-of-file-in-place",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "Warm pantry workbench with one physical file page showing its five bytes before and after reversal.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "tya",
    "action": "Tya swaps h with o and e with l on the single page while Bruno checks that the center l stays put.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "tya",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "Tya swaps h with o and e with l on the single page while Bruno checks that the center l stays put.",
    "face": "Attentive reaction directed toward the checked output."
  },
  "null_marker": null,
  "data": "The same file page reads hello before and olleh after swapping outer then inner byte pairs.",
  "modifiers": [],
  "props": [],
  "turn": "Swap the ends, step inward.",
  "oddity": "Blue outer and red inner crossing arrows reverse the five-letter byte row without creating a second file.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(file size)"
  },
  "trap": "Write the reversed bytes into a second file — the in-place swap never needed the copy.",
  "probe": {
    "room": "Warm pantry workbench with one physical file page showing its five bytes before and after reversal.",
    "who": "Tya swaps h with o and e with l on the single page while Bruno checks that the center l stays put.",
    "impossible": "Blue outer and red inner crossing arrows reverse the five-letter byte row without creating a second file.",
    "means": "reverse the byte slice with two converging indices, then write the reversed bytes back to the same path"
  },
  "notes": "Worked-example audit: The prior bins showed unrelated digits rather than hello. Both reviewed bitmaps show hello becoming olleh on one file page."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_326 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm pantry workbench with one physical file page showing its five bytes before and after reversal.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by TYA] arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one hand flat on each end object; torso and legs canon; span wider than the figure is tall — Tya swaps h with o and e with l on the single page while Bruno checks that the center l stays put.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — Tya swaps h with o and e with l on the single page while Bruno checks that the center l stays put.; Attentive reaction directed toward the checked output.

[DATA] The same file page reads hello before and olleh after swapping outer then inner byte pairs.

[ODDITY] Blue outer and red inner crossing arrows reverse the five-letter byte row without creating a second file.

[TONE] steady craft, medium: Warm room light with the input, active state, and output legible at thumbnail scale. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Write the reversed bytes into a second file — the in-place swap never needed the copy.)
```

## Recall probe (§15)
1. **Which room?** Warm pantry workbench with one physical file page showing its five bytes before and after reversal.
2. **Who is in it, doing what?** Tya swaps h with o and e with l on the single page while Bruno checks that the center l stays put.
3. **What is impossible?** Blue outer and red inner crossing arrows reverse the five-letter byte row without creating a second file.
4. **What does it mean?** reverse the byte slice with two converging indices, then write the reversed bytes back to the same path

## Encoder notes
Worked-example audit: The prior bins showed unrelated digits rather than hello. Both reviewed bitmaps show hello becoming olleh on one file page.
