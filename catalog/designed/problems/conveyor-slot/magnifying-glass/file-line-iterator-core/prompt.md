# File line iterator — memory room

> Easy · Streams & I/O / Foundation · pattern: Buffered line iterator · O(file size)
> Folder: `problems/conveyor-slot/magnifying-glass/file-line-iterator-core/` · legacy plate: `memory-scenes/problems/streams-io/file-line-iterator.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the path of a text file, build an iterator over its lines: hasNext() reports whether another line remains (asking twice must not skip one) and next() returns that line without its newline. Draining it returns every line in file order.
- **Idea:** Buffered scanner parks one line per hasNext() and hands it over on next().
- **Recipe:** hasNext: if nothing is parked, parked=scanner.Scan(); next: clear parked, return scanner.Text()
- **Tags:** design · **Shared code:** —

## The turn (five words)
**Each Next serves one line.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "file-line-iterator-core",
  "setting": "conveyor-slot",
  "kit": "magnifying-glass",
  "settingLine": "Warm file-reading conveyor room with one page, a parked-line buffer, and a returned-line tray.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "leo",
    "action": "Leo inspects one parked alpha card; two hasNext() questions point to that same card before next() returns it to Ness.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "leo",
    "ness"
  ],
  "witness": {
    "human": "ness",
    "doing": "Leo inspects one parked alpha card; two hasNext() questions point to that same card before next() returns it to Ness.",
    "face": "Attentive reaction directed toward the checked output."
  },
  "null_marker": null,
  "data": "The input page contains exactly alpha, beta, gamma on three successive lines; the final tray holds [alpha,beta,gamma] in that order.",
  "modifiers": [],
  "props": [],
  "turn": "Each Next serves one line.",
  "oddity": "Both hasNext() arrows converge on one transparent alpha buffer while beta and gamma wait on the conveyor.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1) per line"
  },
  "trap": "Read every line into a list first — the whole file must then fit in memory before the first is served.",
  "probe": {
    "room": "Warm file-reading conveyor room with one page, a parked-line buffer, and a returned-line tray.",
    "who": "Leo inspects one parked alpha card; two hasNext() questions point to that same card before next() returns it to Ness.",
    "impossible": "Both hasNext() arrows converge on one transparent alpha buffer while beta and gamma wait on the conveyor.",
    "means": "scan only when no line is parked; repeated hasNext() leaves the parked line intact; next() returns and clears it, yielding alpha, beta, gamma once each"
  },
  "notes": "Worked-example audit: The prior generic parcel scene did not show the published three-line input or the repeatable hasNext() contract. Both reviewed bitmaps show the same parked alpha and final alpha,beta,gamma order."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`conveyor-slot`](../../../../assets/settings/conveyor-slot/prompt.md) — Conveyor — the parcel slot
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Witness: [NESS](../../../../memory-language/characters/ness/ness.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_310 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm file-reading conveyor room with one page, a parked-line buffer, and a returned-line tray.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by LEO] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Leo inspects one parked alpha card; two hasNext() questions point to that same card before next() returns it to Ness.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[WITNESS:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions. — Leo inspects one parked alpha card; two hasNext() questions point to that same card before next() returns it to Ness.; Attentive reaction directed toward the checked output.

[DATA] The input page contains exactly alpha, beta, gamma on three successive lines; the final tray holds [alpha,beta,gamma] in that order.

[ODDITY] Both hasNext() arrows converge on one transparent alpha buffer while beta and gamma wait on the conveyor.

[TONE] hushed wonder, theatrical: Warm room light with the input, active state, and output legible at thumbnail scale. Only NESS reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Read every line into a list first — the whole file must then fit in memory before the first is served.)
```

## Recall probe (§15)
1. **Which room?** Warm file-reading conveyor room with one page, a parked-line buffer, and a returned-line tray.
2. **Who is in it, doing what?** Leo inspects one parked alpha card; two hasNext() questions point to that same card before next() returns it to Ness.
3. **What is impossible?** Both hasNext() arrows converge on one transparent alpha buffer while beta and gamma wait on the conveyor.
4. **What does it mean?** scan only when no line is parked; repeated hasNext() leaves the parked line intact; next() returns and clears it, yielding alpha, beta, gamma once each

## Encoder notes
Worked-example audit: The prior generic parcel scene did not show the published three-line input or the repeatable hasNext() contract. Both reviewed bitmaps show the same parked alpha and final alpha,beta,gamma order.
