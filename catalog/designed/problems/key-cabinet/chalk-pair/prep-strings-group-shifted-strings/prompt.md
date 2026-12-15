# Group Shifted Strings — memory room

> Medium · Strings / Strings · pattern: Hash Map (diff key) · O(n·L)
> Folder: `problems/key-cabinet/chalk-pair/prep-strings-group-shifted-strings/` · legacy plate: `memory-scenes/problems/strings/group-shifted-strings.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array of non-empty lowercase words strings, group the words that are shifts of one another (every letter moved forward by the same number of steps, with z wrapping around to a) and return the groups in any order.
- **Idea:** Normalize every string by its modulo-26 differences between adjacent letters; equal difference signatures belong to the same shift group.
- **Recipe:** key=(s[i]-s[i-1]+26)%26 for i>=1; map key->list
- **Equation:** key = (s[i] - s[i - 1] + 26) % 26
- **Tags:** string, hash-map · **Shared code:** guard-empty

## The turn (five words)
**Same letter gaps, wrapped round**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-group-shifted-strings",
  "setting": "key-cabinet",
  "kit": "chalk-pair",
  "settingLine": "Warm wooden key-cabinet room with two framed groups of word tags and a chalkboard.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "ness",
    "action": "Ness chalks ABC → BCD beside the cabinet where ABC, BCD, and XYZ share one frame and AZ occupies another.",
    "face": "Doubting lean: chin tucked, one eye slitted, mouth pulled to one side, head turned to the re-entering arrow, weight on the far hip."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "Buffer gestures toward the separately framed AZ tag without adding another word strip.",
      "face": "Unbothered serenity: half-lidded, tiny smile, deliberate hands."
    }
  ],
  "cast": [
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Input [\"abc\",\"bcd\",\"xyz\",\"az\"] groups into [\"abc\",\"bcd\",\"xyz\"] and [\"az\"] by wrapped adjacent-letter gaps.",
  "modifiers": [],
  "props": [
    {
      "id": "map-bare-tag-vs-keyed-tag",
      "where": "one cabinet frame per shift-pattern key, with exactly the four published word tags"
    }
  ],
  "turn": "Same letter gaps, wrapped round",
  "oddity": "Her chalk arrow runs off the board's right edge and comes back in from the left edge as one continuous stroke, wrapping behind the wall.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden late light across the chalkboard, dust motes in the beam, the pegboard warm-lit",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n·L)"
  },
  "trap": "Try all 26 shifts of each word against every other word — instead of one shift-pattern key per word.",
  "probe": {
    "room": "the warm key-cabinet room with two framed groups and chalkboard",
    "who": "Ness showing ABC → BCD while Buffer points to the isolated AZ tag",
    "impossible": "the chalk arrow leaving the board's right edge and re-entering from the left",
    "means": "key each word by its letter-to-letter differences mod 26; words with the same key share one group"
  },
  "notes": "Published example has exactly four input words. Both views show the complete grouping without extra tags."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Prop: [`map-bare-tag-vs-keyed-tag`](../../../../assets/props/map-bare-tag-vs-keyed-tag/prompt.md) — set vs map vs counter — which structure to declare
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_306 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm wooden key-cabinet room with two framed groups of word tags and a chalkboard.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by NESS] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — Ness chalks ABC → BCD beside the cabinet where ABC, BCD, and XYZ share one frame and AZ occupies another.; Doubting lean: chin tucked, one eye slitted, mouth pulled to one side, head turned to the re-entering arrow, weight on the far hip.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer gestures toward the separately framed AZ tag without adding another word strip.; Unbothered serenity: half-lidded, tiny smile, deliberate hands.

[MODIFIERS] map-bare-tag-vs-keyed-tag: one cabinet frame per shift-pattern key, with exactly the four published word tags

[DATA] Input ["abc","bcd","xyz","az"] groups into ["abc","bcd","xyz"] and ["az"] by wrapped adjacent-letter gaps.

[ODDITY] Her chalk arrow runs off the board's right edge and comes back in from the left edge as one continuous stroke, wrapping behind the wall.

[TONE] warm triumph, medium: golden late light across the chalkboard, dust motes in the beam, the pegboard warm-lit.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Try all 26 shifts of each word against every other word — instead of one shift-pattern key per word.)
```

## Recall probe (§15)
1. **Which room?** the warm key-cabinet room with two framed groups and chalkboard
2. **Who is in it, doing what?** Ness showing ABC → BCD while Buffer points to the isolated AZ tag
3. **What is impossible?** the chalk arrow leaving the board's right edge and re-entering from the left
4. **What does it mean?** key each word by its letter-to-letter differences mod 26; words with the same key share one group

## Encoder notes
Published example has exactly four input words. Both views show the complete grouping without extra tags.
