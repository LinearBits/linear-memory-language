# Text Justification — memory room

> Hard · Strings / Strings · pattern: Greedy Line Packing · O(n)
> Folder: `problems/compositor-bench/greedy-grab/prep-strings-text-justification/` · legacy plate: `memory-scenes/problems/strings/text-justification.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of words and a width maxWidth, return the text as lines of exactly maxWidth characters: put as many words on each line as fit with at least one space between them, spread each line's spaces as evenly as possible with the extra spaces in the leftmost gaps, and left-justify the last line and any one-word line by padding spaces on the right.
- **Idea:** Greedily pack each line, distribute spaces evenly with extra spaces assigned from the left, and left-align the last or single-word line.
- **Recipe:** greedily pack each line, divide spaces across its gaps with left-biased extras, and left-align the last line
- **Tags:** string, greedy · **Shared code:** window-slide

## The turn (five words)
**Pack greedily, spread slack leftmost**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-text-justification",
  "setting": "compositor-bench",
  "kit": "greedy-grab",
  "settingLine": "Newspaper composing room with four input word cards and two completed ten-cell output trays.",
  "anchor": {
    "owner": null,
    "beacon": "greedy-grab",
    "performer": "ben",
    "action": "Ben presents the four word cards WHAT, MUST, BE, DONE while Buffer lays blank space cells into two output rows.",
    "face": "Decisive grab: brows high, open grin, eyes on the rail in hand, chest out, weight on the front foot, donut hand already reaching on"
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Buffer places two blank cells between WHAT and MUST, then one between BE and DONE plus three trailing blanks.",
      "face": "Unbothered serenity: half-lidded eyes, tiny smile, head bent to the gap, one blank tile in deliberate hands, weight even"
    }
  ],
  "cast": [
    "ben",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "mid-depth beside the line tray, a box of blank tiles held out, body twisted toward the widening gaps",
    "face": "Shock: O-mouth, round eyes, brows high, whole body twisted toward the self-multiplying blank tiles"
  },
  "null_marker": null,
  "data": "Words [\"What\",\"must\",\"be\",\"done\"] with width 10 produce exactly two lines: \"What  must\" (4+2+4) and \"be done   \" (2+1+4+3).",
  "modifiers": [],
  "props": [
    {
      "id": "spacer-blanks",
      "where": "two empty cells in row one and one internal plus three trailing empty cells in row two"
    },
    {
      "id": "output-bench",
      "where": "two completed ten-cell trays beside the four input word cards"
    }
  ],
  "turn": "Pack greedily, spread slack leftmost",
  "oddity": "The blank cells settle into the precise two-space gap and three-cell final padding needed for width ten.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden late light through high windows, dust motes over the trays, lifted chins",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": null,
  "probe": {
    "room": "the composing room with four input cards and two ten-cell line trays",
    "who": "a big kid grabbing the next word rail from the row, a tortoise laying blank tiles into the gaps, a small girl in shock",
    "impossible": "blank cells arranging themselves into the exact ten-cell line widths",
    "means": "take words while they fit; spread the leftover spaces evenly, extras to the left gaps; last line left-justified"
  },
  "notes": "Published example: WHAT MUST BE DONE at width 10. Both views visibly encode \"What  must\" and \"be done   \" using empty cells, with a dot-means-space legend."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`greedy-grab`](../../../../assets/beacons/greedy-grab/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Prop: [`spacer-blanks`](../../../../assets/props/spacer-blanks/prompt.md) — delimiters
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)

## Render prompt — paste-ready (§12 order)

_386 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Newspaper composing room with four input word cards and two completed ten-cell output trays.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:greedy-grab performed by BEN] a graded horizontal row of objects (size or front position), one item already in one closed hand, a visible gap where it stood, the rest untouched — Ben presents the four word cards WHAT, MUST, BE, DONE while Buffer lays blank space cells into two output rows.; Decisive grab: brows high, open grin, eyes on the rail in hand, chest out, weight on the front foot, donut hand already reaching on

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer places two blank cells between WHAT and MUST, then one between BE and DONE plus three trailing blanks.; Unbothered serenity: half-lidded eyes, tiny smile, head bent to the gap, one blank tile in deliberate hands, weight even

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — mid-depth beside the line tray, a box of blank tiles held out, body twisted toward the widening gaps; Shock: O-mouth, round eyes, brows high, whole body twisted toward the self-multiplying blank tiles

[MODIFIERS] spacer-blanks: two empty cells in row one and one internal plus three trailing empty cells in row two · output-bench: two completed ten-cell trays beside the four input word cards

[DATA] Words ["What","must","be","done"] with width 10 produce exactly two lines: "What must" (4+2+4) and "be done " (2+1+4+3).

[ODDITY] The blank cells settle into the precise two-space gap and three-cell final padding needed for width ten.

[TONE] warm triumph, medium: Golden late light through high windows, dust motes over the trays, lifted chins. Only TYA reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.
```

## Recall probe (§15)
1. **Which room?** the composing room with four input cards and two ten-cell line trays
2. **Who is in it, doing what?** a big kid grabbing the next word rail from the row, a tortoise laying blank tiles into the gaps, a small girl in shock
3. **What is impossible?** blank cells arranging themselves into the exact ten-cell line widths
4. **What does it mean?** take words while they fit; spread the leftover spaces evenly, extras to the left gaps; last line left-justified

## Encoder notes
Published example: WHAT MUST BE DONE at width 10. Both views visibly encode "What  must" and "be done   " using empty cells, with a dot-means-space legend.
