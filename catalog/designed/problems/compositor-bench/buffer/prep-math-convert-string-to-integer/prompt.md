# Convert string to integer — memory room

> Medium · Math / Math · pattern: atoi parse with overflow guard · O(n)
> Folder: `problems/compositor-bench/buffer/prep-math-convert-string-to-integer/` · legacy plate: `memory-scenes/problems/math/string-to-integer.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a string s, return the 32-bit signed integer it begins with: skip leading spaces, read at most one '+' or '-', read digits up to the first non-digit, and clamp the value to [−2³¹, 2³¹ − 1]; return 0 if no digit is read.
- **Idea:** Skip spaces, read sign, consume digits, clamp on overflow.
- **Recipe:** guard result>(max-digit)/10 -> clamp; result=result*10+digit
- **Equation:** result = result * 10 + digit
- **Tags:** math · **Shared code:** —

## The turn (five words)
**stop one digit before overflowing**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-convert-string-to-integer",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "A telegraph workshop bench holds one input tile rail and a separate signed-result board.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "A buffer tortoise points along three blank cells and the -042 digits toward the -42 result board.",
    "face": "Unbothered serenity: half-lidded eyes, tiny smile, hands laying the next digit tile at the vessel's brim."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side wall beside the vessel, one hand raised toward the brim, chains at his belt",
    "face": "Wince: brows up and drawn, teeth bared, shoulders hunched, one hand raised, body turned to the digits stopped in air."
  },
  "null_marker": null,
  "data": "Input tiles are blank, blank, blank, -, 0, 4, 2; the output board reads -42.",
  "modifiers": [
    {
      "name": "running total",
      "where": "the graduated brass vessel at the rail's end, its level stepping up with each digit tile laid"
    }
  ],
  "props": [],
  "turn": "stop one digit before overflowing",
  "oddity": "The vessel's brim rises to meet every digit Buffer lays, and the digits that would have spilled hang stopped in the air above it.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Hard flat overhead light, wire shadows striping the rail; the air jumping around the stopped digits.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Multiply first and check afterwards — by the time the value is wrong the evidence is gone.",
  "probe": {
    "room": "the telegraph workshop bench with one input rail",
    "who": "a tortoise laying digit tiles at the vessel's brim",
    "impossible": "three empty tiles and a leading zero disappearing from the value while the sign survives",
    "means": "skip blanks, read one sign, then per digit test the limit before multiplying: result greater than (max - digit) / 10 means clamp"
  },
  "notes": "Published Example 1 uses three leading spaces followed by -042 and returns -42. Every input tile and the output board match exactly. The image illustrates parsing; overflow clamping remains in the problem explanation."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_320 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A telegraph workshop bench holds one input tile rail and a separate signed-result board.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — A buffer tortoise points along three blank cells and the -042 digits toward the -42 result board.; Unbothered serenity: half-lidded eyes, tiny smile, hands laying the next digit tile at the vessel's brim.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side wall beside the vessel, one hand raised toward the brim, chains at his belt; Wince: brows up and drawn, teeth bared, shoulders hunched, one hand raised, body turned to the digits stopped in air.

[MODIFIERS] running total: the graduated brass vessel at the rail's end, its level stepping up with each digit tile laid

[DATA] Input tiles are blank, blank, blank, -, 0, 4, 2; the output board reads -42.

[ODDITY] The vessel's brim rises to meet every digit Buffer lays, and the digits that would have spilled hang stopped in the air above it.

[TONE] comic chaos, theatrical: Hard flat overhead light, wire shadows striping the rail; the air jumping around the stopped digits. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Multiply first and check afterwards — by the time the value is wrong the evidence is gone.)
```

## Recall probe (§15)
1. **Which room?** the telegraph workshop bench with one input rail
2. **Who is in it, doing what?** a tortoise laying digit tiles at the vessel's brim
3. **What is impossible?** three empty tiles and a leading zero disappearing from the value while the sign survives
4. **What does it mean?** skip blanks, read one sign, then per digit test the limit before multiplying: result greater than (max - digit) / 10 means clamp

## Encoder notes
Published Example 1 uses three leading spaces followed by -042 and returns -42. Every input tile and the output board match exactly. The image illustrates parsing; overflow clamping remains in the problem explanation.
