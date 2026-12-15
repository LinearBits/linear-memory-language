# Valid Number — memory room

> Medium · Strings / Strings · pattern: Single Pass Flags · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-valid-number/` · legacy plate: `memory-scenes/problems/strings/valid-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s, return true if it is a valid number — an optionally signed integer or decimal (such as "7", "7.", ".5" or "-3.25"), optionally followed by 'e' or 'E' and an optionally signed integer — and false otherwise; no spaces or other characters are allowed.
- **Idea:** Scan once with digit, decimal-point, and exponent flags; signs are legal only initially or after an exponent, which must have digits on both sides.
- **Recipe:** scan digits with decimal and exponent flags; allow signs only at the start or just after e, with digits around the exponent
- **Tags:** string · **Shared code:** guard-empty

## The turn (five words)
**After e, digits start over**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-valid-number",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Customs-booth compositor bench with a frosted window and one four-character tile rail.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer presents the 2, e, minus, 3 tiles in order and confirms the exponent ends in a digit.",
    "face": "Unbothered serenity: half-lidded eyes, tiny smile, head level over the rail, the e tile set straight by deliberate hands, weight even"
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "one pace inside on the side wall, a ledger of tile trays under one arm, chest turned to the flipping flag",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the flag tile flipping itself"
  },
  "null_marker": null,
  "data": "The exact input string is 2e-3. The e follows digit 2, the minus sign is immediately after e, and exponent digit 3 makes the whole number valid; result true.",
  "modifiers": [
    {
      "name": "visited or seen",
      "where": "the three flag tiles on the rim, each flipped face-up once a digit, a dot or an e has been passed — seen_digit, seen_dot, seen_exp"
    }
  ],
  "props": [],
  "turn": "After e, digits start over",
  "oddity": "The four-character row settles into a valid exponent pattern, lighting a green TRUE plaque.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One desk lamp pooled on the rail and rim as the only source, the booth falling to shadow, held breath",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Wrap float(s) in a try/except — it waves through inf, nan and underscores.",
  "probe": {
    "room": "the customs-booth bench with the 2e-3 rail",
    "who": "Buffer presenting the exponent tiles while Bruno checks the green TRUE result",
    "impossible": "the tiles arranging themselves into a valid exponent with its sign in the only permitted position",
    "means": "three seen-flags; a sign only at the start or right after e; e needs a digit before it and resets the digit flag; end on a digit"
  },
  "notes": "Published example: 2e-3 is valid and returns true. The image has exactly one 2,e,-,3 row and a TRUE result; no stray exponent tile or conflicting flag."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_341 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Customs-booth compositor bench with a frosted window and one four-character tile rail.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer presents the 2, e, minus, 3 tiles in order and confirms the exponent ends in a digit.; Unbothered serenity: half-lidded eyes, tiny smile, head level over the rail, the e tile set straight by deliberate hands, weight even

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — one pace inside on the side wall, a ledger of tile trays under one arm, chest turned to the flipping flag; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the flag tile flipping itself

[MODIFIERS] visited or seen: the three flag tiles on the rim, each flipped face-up once a digit, a dot or an e has been passed — seen_digit, seen_dot, seen_exp

[DATA] The exact input string is 2e-3. The e follows digit 2, the minus sign is immediately after e, and exponent digit 3 makes the whole number valid; result true.

[ODDITY] The four-character row settles into a valid exponent pattern, lighting a green TRUE plaque.

[TONE] quiet suspense, medium: One desk lamp pooled on the rail and rim as the only source, the booth falling to shadow, held breath. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Wrap float(s) in a try/except — it waves through inf, nan and underscores.)
```

## Recall probe (§15)
1. **Which room?** the customs-booth bench with the 2e-3 rail
2. **Who is in it, doing what?** Buffer presenting the exponent tiles while Bruno checks the green TRUE result
3. **What is impossible?** the tiles arranging themselves into a valid exponent with its sign in the only permitted position
4. **What does it mean?** three seen-flags; a sign only at the start or right after e; e needs a digit before it and resets the digit flag; end on a digit

## Encoder notes
Published example: 2e-3 is valid and returns true. The image has exactly one 2,e,-,3 row and a TRUE result; no stray exponent tile or conflicting flag.
