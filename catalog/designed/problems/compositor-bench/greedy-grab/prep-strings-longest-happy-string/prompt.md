# Longest Happy String — memory room

> Medium · Strings / Strings · pattern: Greedy (pick highest count) · O(a+b+c)
> Folder: `problems/compositor-bench/greedy-grab/prep-strings-longest-happy-string/` · legacy plate: `memory-scenes/problems/strings/longest-happy-string.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given three non-negative integers a, b and c, return the longest string made of the letters 'a', 'b' and 'c' that uses at most a 'a's, b 'b's and c 'c's and never has three equal letters in a row; if several strings are longest, return any one of them.
- **Idea:** Repeatedly choose the most abundant remaining letter that would not create three equal consecutive characters.
- **Recipe:** re-sort the three piles every round; take the highest-count letter unless the tail already holds two of it, else the next one
- **Tags:** string, greedy · **Shared code:** guard-empty, dequeue, enqueue, sort-call, swap

## The turn (five words)
**Best unless it makes three**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-longest-happy-string",
  "setting": "compositor-bench",
  "kit": "greedy-grab",
  "settingLine": "Glass-roofed compositor hall with three input count cards, an eight-tile result tray, and one labeled leftover C.",
  "anchor": {
    "owner": null,
    "beacon": "greedy-grab",
    "performer": "ben",
    "action": "Ben points to the finished CCACCBCC tray after starting from a=1, b=1, c=7.",
    "face": "Decisive grab: brows high, eyes on the tile in hand not the row, open grin, chest out, weight forward, hand closed."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Buffer watches the complete eight-letter output tray.",
      "face": "Unbothered serenity: half-lidded, tiny smile, deliberate hands."
    },
    {
      "owner": null,
      "beacon": "null-doorway",
      "performer": "tya",
      "doing": "Tya recoils from the separate unused C tile because the output already ends in CC; Mr. Null marks the forbidden third C.",
      "face": "Invalidity recoil: brows up, lids wide, mouth pulled tight, head pulled back, the c tile against her chest in the withdrawn hand, weight back from the doorway."
    }
  ],
  "cast": [
    "ben",
    "tya"
  ],
  "witness": null,
  "null_marker": "row doorway: a built door frame at the far end of the output tray's straight line from the next empty slot, Mr. Null the flat static cut-out framed in it, the empty tray slots between plain bare wood, a plain pale wall behind him",
  "data": "Input counts a=1, b=1, c=7 yield \"ccaccbcc\" of length 8, using a1 b1 c6; exactly one C remains unused because another would create CCC.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the three stacks stand re-graded tallest-first each step — counts.sort by count descending, the comparator read as height"
    }
  ],
  "props": [
    {
      "id": "output-bench",
      "where": "eight output tiles C C A C C B C C in one long tray"
    }
  ],
  "turn": "Best unless it makes three",
  "oddity": "A lone C remains outside the completed eight-letter tray, clearly marked unused after the trailing CC.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden hour through the sunroom glass, dust motes over the stacks, the doorway at the far end in plain pale wall-light",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(a+b+c)"
  },
  "trap": "Lay the letters in a fixed rotation a, b, c — the most plentiful letter must be spent first or it is left over.",
  "probe": {
    "room": "the glass-roofed hall with three count cards and an eight-tile output tray",
    "who": "Ben indicating the result, Buffer beside the tray, Tya recoiling from the unused C, and Mr. Null at the doorway",
    "impossible": "the final C stopping itself before it could make three Cs in a row",
    "means": "each step sort counts descending; take the most plentiful letter unless the last two tiles are it, then take the next; stop when none can go"
  },
  "notes": "Published example: a=1 b=1 c=7 produces \"ccaccbcc\" length 8, leaving one C unused. Both images show the exact counts, all eight output tiles, and labeled remainder."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`greedy-grab`](../../../../assets/beacons/greedy-grab/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Support beacon: [`null-doorway`](../../../../assets/beacons/null-doorway/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Marker: [MR. NULL](../../../../memory-language/characters/mr-null/mr-null.md)
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_544 words after the style block, budget 565. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Glass-roofed compositor hall with three input count cards, an eight-tile result tray, and one labeled leftover C.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:greedy-grab performed by BEN] a graded horizontal row of objects (size or front position), one item already in one closed hand, a visible gap where it stood, the rest untouched — Ben points to the finished CCACCBCC tray after starting from a=1, b=1, c=7.; Decisive grab: brows high, eyes on the tile in hand not the row, open grin, chest out, weight forward, hand closed.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer watches the complete eight-letter output tray.; Unbothered serenity: half-lidded, tiny smile, deliberate hands.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:null-doorway performed by TYA] an open door frame standing on one straight line of drained, patternless tiles from the candidate tile; Mr. Null (block (a)) filling it; no other static anywhere — Tya recoils from the separate unused C tile because the output already ends in CC; Mr. Null marks the forbidden third C.; Invalidity recoil: brows up, lids wide, mouth pulled tight, head pulled back, the c tile against her chest in the withdrawn hand, weight back from the doorway.

[NULL] Mr. Null — a child-sized, child-shaped flat cut-out silhouette standing upright, hard-edged, zero shading, filled edge to edge with coarse high-contrast black-and-white TV static; two small blank white square eyes; no mouth, no hand detail, no shadow of his own; a plain pale wall behind him. — row doorway: a built door frame at the far end of the output tray's straight line from the next empty slot, Mr. Null the flat static cut-out framed in it, the empty tray slots between plain bare wood, a plain pale wall behind him

[MODIFIERS] sorting: the three stacks stand re-graded tallest-first each step — counts.sort by count descending, the comparator read as height · output-bench: eight output tiles C C A C C B C C in one long tray

[DATA] Input counts a=1, b=1, c=7 yield "ccaccbcc" of length 8, using a1 b1 c6; exactly one C remains unused because another would create CCC.

[ODDITY] A lone C remains outside the completed eight-letter tray, clearly marked unused after the trailing CC.

[TONE] warm triumph, medium: golden hour through the sunroom glass, dust motes over the stacks, the doorway at the far end in plain pale wall-light.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Lay the letters in a fixed rotation a, b, c — the most plentiful letter must be spent first or it is left over.)
```

## Recall probe (§15)
1. **Which room?** the glass-roofed hall with three count cards and an eight-tile output tray
2. **Who is in it, doing what?** Ben indicating the result, Buffer beside the tray, Tya recoiling from the unused C, and Mr. Null at the doorway
3. **What is impossible?** the final C stopping itself before it could make three Cs in a row
4. **What does it mean?** each step sort counts descending; take the most plentiful letter unless the last two tiles are it, then take the next; stop when none can go

## Encoder notes
Published example: a=1 b=1 c=7 produces "ccaccbcc" length 8, leaving one C unused. Both images show the exact counts, all eight output tiles, and labeled remainder.
