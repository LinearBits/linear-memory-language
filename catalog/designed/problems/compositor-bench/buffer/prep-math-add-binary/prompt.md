# Add binary — memory room

> Medium · Math / Math · pattern: Binary string addition · O(max(len))
> Folder: `problems/compositor-bench/buffer/prep-math-add-binary/` · legacy plate: `memory-scenes/problems/math/add-binary.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two binary strings a and b (only '0' and '1', no leading zeros except "0" itself), return their sum as a binary string.
- **Idea:** Add right-to-left with a carry bit (base 2).
- **Recipe:** sum=a+b+carry; bit=sum%2; carry=sum/2; reverse
- **Equation:** sum = a + b+carry
- **Tags:** math, string · **Shared code:** swap, two-pointer-move, carry-digit

## The turn (five words)
**the carry outlives both rails**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-add-binary",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "A print-shop compositor bench holds a board with two aligned binary input rows and one output row.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Two buffer tortoises work from right to left across the aligned 11 and 01 rows, passing carry markers to the next column.",
    "face": "Unbothered serenity: half-lidded eyes, tiny closed smile, deliberate hands, each shell squared to its own rail."
  },
  "support": [],
  "cast": [
    "ben"
  ],
  "witness": {
    "human": "ben",
    "doing": "one pace in on the side wall beside the output tray, donut lowered in one hand",
    "face": "Wide-eyed surprise: brows shot up, mouth open, head and chest snapped toward the tile laid in empty air."
  },
  "null_marker": null,
  "data": "The board shows a = 11, b = 01, two carries of 1, and output 100.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the finished output tray stands turned end-for-end on the bench, the tiles read back the other way"
    }
  ],
  "props": [],
  "turn": "the carry outlives both rails",
  "oddity": "Past the left end of both rails a fourth tile hangs set in empty air, holding the carry where no rail exists.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash from a high shop window, sleeves rolled, a faint ink haze lying over both rails.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(max(len))"
  },
  "trap": "Parse both strings to integers, add, print in binary — it dies the moment the input is longer than a machine word.",
  "probe": {
    "room": "a print-shop compositor bench with aligned binary rows",
    "who": "two tortoises at the right ends, a carry pebble passing between them",
    "impossible": "a carry marker crossing the left edge of the operand rows to create the new leading 1",
    "means": "add from the right: bit = sum % 2, carry = sum / 2, keep going while either rail or the carry survives, then reverse"
  },
  "notes": "Published example a=11 and b=1 gives 100. The lower operand is padded visually to 01 solely for column alignment. The image shows both carries; no integer conversion or unrelated binary data is implied."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BEN](../../../../memory-language/characters/ben/ben.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_321 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A print-shop compositor bench holds a board with two aligned binary input rows and one output row.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Two buffer tortoises work from right to left across the aligned 11 and 01 rows, passing carry markers to the next column.; Unbothered serenity: half-lidded eyes, tiny closed smile, deliberate hands, each shell squared to its own rail.

[WITNESS:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions. — one pace in on the side wall beside the output tray, donut lowered in one hand; Wide-eyed surprise: brows shot up, mouth open, head and chest snapped toward the tile laid in empty air.

[MODIFIERS] reversal: the finished output tray stands turned end-for-end on the bench, the tiles read back the other way

[DATA] The board shows a = 11, b = 01, two carries of 1, and output 100.

[ODDITY] Past the left end of both rails a fourth tile hangs set in empty air, holding the carry where no rail exists.

[TONE] steady craft, medium: Warm even wash from a high shop window, sleeves rolled, a faint ink haze lying over both rails. Only BEN reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Parse both strings to integers, add, print in binary — it dies the moment the input is longer than a machine word.)
```

## Recall probe (§15)
1. **Which room?** a print-shop compositor bench with aligned binary rows
2. **Who is in it, doing what?** two tortoises at the right ends, a carry pebble passing between them
3. **What is impossible?** a carry marker crossing the left edge of the operand rows to create the new leading 1
4. **What does it mean?** add from the right: bit = sum % 2, carry = sum / 2, keep going while either rail or the carry survives, then reverse

## Encoder notes
Published example a=11 and b=1 gives 100. The lower operand is padded visually to 01 solely for column alignment. The image shows both carries; no integer conversion or unrelated binary data is implied.
