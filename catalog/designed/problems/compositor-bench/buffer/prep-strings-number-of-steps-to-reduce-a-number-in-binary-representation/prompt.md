# Number of Steps to Reduce a Number in Binary to One — memory room

> Easy · Strings / Strings · pattern: Right-to-Left with Carry · O(n)
> Folder: `problems/compositor-bench/buffer/prep-strings-number-of-steps-to-reduce-a-number-in-binary-representation/` · legacy plate: `memory-scenes/problems/strings/reduce-binary-to-one.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the binary representation s of a positive integer (no leading zeros), return the number of steps needed to reduce it to 1, where each step halves the number if it is even and adds 1 to it if it is odd.
- **Idea:** Scan the binary string right to left with a carry; an odd effective bit costs an increment and a division, while an even bit costs one division.
- **Recipe:** right-to-left with carry; odd effective bit: steps+=2, carry=1; even: steps++; add final carry
- **Equation:** steps += 2
- **Tags:** string · **Shared code:** dequeue, carry-digit

## The turn (five words)
**odd bit costs two, carry rides**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-strings-number-of-steps-to-reduce-a-number-in-binary-representation",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "Warm print workshop with a large seven-state binary transition board.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Buffer checks the complete six-step path from 1101 to 1 on the board.",
    "face": "Unbothered serenity: lids half-lowered, tiny closed smile, head level over the tile, deliberate hands, weight even."
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "one pace in on the side wall, a crate of blank tiles on his shoulder, chest turned to the floating carry tile",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the carry tile."
  },
  "null_marker": null,
  "data": "Input s=\"1101\". Six operations: 1101→1110→111→1000→100→10→1. Answer 6.",
  "modifiers": [
    {
      "name": "running total",
      "where": "six arrows on the board count each operation"
    }
  ],
  "props": [],
  "turn": "odd bit costs two, carry rides",
  "oddity": "The sequence of binary states appears on the oversized board as Buffer follows each arrow.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "hard bench-lamp light, tiles mid-flip, one startled witness, the tortoise heads-down mid-work",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "parse the string to an integer and simulate — the string may be hundreds of bits; walk it from the right with a carry",
  "probe": {
    "room": "the workshop with an oversized seven-state binary board",
    "who": "Buffer checking the six-step transition while Bruno watches",
    "impossible": "a full binary path appearing state by state on the board",
    "means": "from the right: bit plus carry odd adds two steps and sets carry; even adds one; finish with steps plus carry"
  },
  "notes": "Published example s=1101 requires exactly six steps to reach 1. Both views show every intermediate state and the answer."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_276 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Warm print workshop with a large seven-state binary transition board.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Buffer checks the complete six-step path from 1101 to 1 on the board.; Unbothered serenity: lids half-lowered, tiny closed smile, head level over the tile, deliberate hands, weight even.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — one pace in on the side wall, a crate of blank tiles on his shoulder, chest turned to the floating carry tile; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the carry tile.

[MODIFIERS] running total: six arrows on the board count each operation

[DATA] Input s="1101". Six operations: 1101→1110→111→1000→100→10→1. Answer 6.

[ODDITY] The sequence of binary states appears on the oversized board as Buffer follows each arrow.

[TONE] comic chaos, theatrical: hard bench-lamp light, tiles mid-flip, one startled witness, the tortoise heads-down mid-work. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (parse the string to an integer and simulate — the string may be hundreds of bits; walk it from the right with a carry)
```

## Recall probe (§15)
1. **Which room?** the workshop with an oversized seven-state binary board
2. **Who is in it, doing what?** Buffer checking the six-step transition while Bruno watches
3. **What is impossible?** a full binary path appearing state by state on the board
4. **What does it mean?** from the right: bit plus carry odd adds two steps and sets carry; even adds one; finish with steps plus carry

## Encoder notes
Published example s=1101 requires exactly six steps to reach 1. Both views show every intermediate state and the answer.
