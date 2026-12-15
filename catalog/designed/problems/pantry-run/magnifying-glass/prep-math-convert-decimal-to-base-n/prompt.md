# Convert decimal to base N — memory room

> Easy · Math / Math · pattern: Base conversion repeated divmod · O(log n)
> Folder: `problems/pantry-run/magnifying-glass/prep-math-convert-decimal-to-base-n/` · legacy plate: `memory-scenes/problems/math/convert-base.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n and a base between 2 and 16, return n written in that base using the digits 0–9 and A–F, with a leading '-' when n is negative and "0" when n is 0.
- **Idea:** Repeated divmod; collect remainders, then reverse.
- **Recipe:** out+=digits[n%base]; n/=base; reverse
- **Equation:** out += digits[n % base]
- **Tags:** math · **Shared code:** swap, binary-search-init

## The turn (five words)
**each remainder is one digit**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-convert-decimal-to-base-n",
  "setting": "pantry-run",
  "kit": "magnifying-glass",
  "settingLine": "A brick pantry workshop holds a base-conversion board, a divide-by-two wheel, and four digit tiles.",
  "anchor": {
    "owner": null,
    "beacon": "magnifying-glass",
    "performer": "prof-quest",
    "action": "Quest inspects the four output bits through a magnifier while the conversion wheel stands beside the board.",
    "face": "Scholarly fascination broken: lids wide, mouth open, goggles pushed up, head craned over the chip halving in his own hand."
  },
  "support": [],
  "cast": [
    "prof-quest"
  ],
  "witness": null,
  "null_marker": null,
  "data": "The board shows 13 (base 10) to 1101 (base 2); the digit tiles are 1, 1, 0, 1.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the finished tray of chips stands turned end-for-end on the nearer shelf, ready to be read"
    }
  ],
  "props": [],
  "turn": "each remainder is one digit",
  "oddity": "The number chip in his hand halves itself every time he looks through the lens, shedding its remainder into the next bin with no hand touching it.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "subtle",
    "light": "One cellar lamp pooled on the open bin, brick receding into dark either side; cold, still air.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Emit the remainders in the order they fall — the answer comes out backwards.",
  "probe": {
    "room": "a brick pantry workshop with one conversion board and digit tiles",
    "who": "a white-haired explorer with a lens over the newest chip",
    "impossible": "four remainder tiles turning into the reversed binary answer 1101",
    "means": "while n is non-zero take digits[n % base], divide n by base, and reverse the collected run at the end"
  },
  "notes": "Published Example 2 is n=13, base=2, output 1101. The former expanded image contained a contradictory 1011 row; both new views now show the same exact result."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`magnifying-glass`](../../../../assets/beacons/magnifying-glass/prompt.md) performed by [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_302 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A brick pantry workshop holds a base-conversion board, a divide-by-two wheel, and four digit tiles.

[CAST:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions.

[BEACON:magnifying-glass performed by PROF. QUEST] a dinner-plate-sized magnifying glass an inch from one structure detail mid-operation (a tag on its one hook, the top plate lifted), a brush in the other hand — Quest inspects the four output bits through a magnifier while the conversion wheel stands beside the board.; Scholarly fascination broken: lids wide, mouth open, goggles pushed up, head craned over the chip halving in his own hand.

[MODIFIERS] reversal: the finished tray of chips stands turned end-for-end on the nearer shelf, ready to be read

[DATA] The board shows 13 (base 10) to 1101 (base 2); the digit tiles are 1, 1, 0, 1.

[ODDITY] The number chip in his hand halves itself every time he looks through the lens, shedding its remainder into the next bin with no hand touching it.

[TONE] quiet suspense, subtle: One cellar lamp pooled on the open bin, brick receding into dark either side; cold, still air. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Emit the remainders in the order they fall — the answer comes out backwards.)
```

## Recall probe (§15)
1. **Which room?** a brick pantry workshop with one conversion board and digit tiles
2. **Who is in it, doing what?** a white-haired explorer with a lens over the newest chip
3. **What is impossible?** four remainder tiles turning into the reversed binary answer 1101
4. **What does it mean?** while n is non-zero take digits[n % base], divide n by base, and reverse the collected run at the end

## Encoder notes
Published Example 2 is n=13, base=2, output 1101. The former expanded image contained a contradictory 1011 row; both new views now show the same exact result.
