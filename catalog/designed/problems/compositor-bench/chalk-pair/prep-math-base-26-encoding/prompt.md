# Base 26 encoding — memory room

> Easy · Math / Math · pattern: Bijective base-26 encoding · O(log n)
> Folder: `problems/compositor-bench/chalk-pair/prep-math-base-26-encoding/` · legacy plate: `memory-scenes/problems/math/base-encoding.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a positive integer n, return its Excel column title (1 → "A", 26 → "Z", 27 → "AA", 28 → "AB").
- **Idea:** Excel columns: A=1..Z=26, then AA; decrement before each mod.
- **Recipe:** while n>0: n--; out+='A'+n%26; n/=26; reverse
- **Equation:** out += 'A'+n % 26
- **Tags:** math · **Shared code:** swap, binary-search-init

## The turn (five words)
**subtract one before every remainder**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-base-26-encoding",
  "setting": "compositor-bench",
  "kit": "chalk-pair",
  "settingLine": "A ledger clerk's alcove contains a slate conversion board and a short letter-tile rail.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "tya",
    "action": "The clerk points from 28 to the two letter tiles A and B after applying the one-indexed alphabet rule.",
    "face": "Shock: round eyes, O-mouth, brows shot up, body twisted toward the chalk that is eating her own number plate."
  },
  "support": [
    {
      "owner": "buffer",
      "beacon": null,
      "performer": null,
      "doing": "laying the letter tiles A and A into the output tray, tile footprints behind him along the rail",
      "face": "Unbothered serenity: half-lidded eyes, tiny smile, deliberate hands on the next tile."
    }
  ],
  "cast": [
    "tya"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The board shows 28 → AB and the boundary examples A=1, Z=26, AA=27, AB=28.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the output tray of letter tiles turned end-for-end after the last tile is laid"
    }
  ],
  "props": [],
  "turn": "subtract one before every remainder",
  "oddity": "The chalk in her hand bites one unit off the number plate before every stroke — the plate counting down untouched, chalk dust falling upward.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "One pool of desk lamp on the slate, the type cases behind sinking into shadow; still, dusty air.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Treat it as ordinary base 26 with a zero digit — every multiple of 26 comes out one column wrong.",
  "probe": {
    "room": "the ledger clerk's alcove with a base-26 slate and letter tiles",
    "who": "a small girl chalking a transformation, a tortoise laying the letter tiles",
    "impossible": "the number plate 28 resolving into A and B letter tiles without a zero letter",
    "means": "n minus one, then 'A' plus n % 26, then n /= 26 — decrement first because there is no zero letter, and reverse"
  },
  "notes": "Published example n=28 produces AB. The boundary examples support the subtract-one rule and match the two output tiles."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Support owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_348 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A ledger clerk's alcove contains a slate conversion board and a short letter-tile rail.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by TYA] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — The clerk points from 28 to the two letter tiles A and B after applying the one-indexed alphabet rule.; Shock: round eyes, O-mouth, brows shot up, body twisted toward the chalk that is eating her own number plate.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — laying the letter tiles A and A into the output tray, tile footprints behind him along the rail; Unbothered serenity: half-lidded eyes, tiny smile, deliberate hands on the next tile.

[MODIFIERS] reversal: the output tray of letter tiles turned end-for-end after the last tile is laid

[DATA] The board shows 28 → AB and the boundary examples A=1, Z=26, AA=27, AB=28.

[ODDITY] The chalk in her hand bites one unit off the number plate before every stroke — the plate counting down untouched, chalk dust falling upward.

[TONE] quiet suspense, medium: One pool of desk lamp on the slate, the type cases behind sinking into shadow; still, dusty air. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Treat it as ordinary base 26 with a zero digit — every multiple of 26 comes out one column wrong.)
```

## Recall probe (§15)
1. **Which room?** the ledger clerk's alcove with a base-26 slate and letter tiles
2. **Who is in it, doing what?** a small girl chalking a transformation, a tortoise laying the letter tiles
3. **What is impossible?** the number plate 28 resolving into A and B letter tiles without a zero letter
4. **What does it mean?** n minus one, then 'A' plus n % 26, then n /= 26 — decrement first because there is no zero letter, and reverse

## Encoder notes
Published example n=28 produces AB. The boundary examples support the subtract-one rule and match the two output tiles.
