# Reverse number — memory room

> Easy · Math / Math · pattern: Digit reversal · O(log n)
> Folder: `problems/pantry-run/chalk-pair/prep-math-reverse-number/` · legacy plate: `memory-scenes/problems/math/reverse-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer n, return the integer formed by writing the decimal digits of |n| in reverse order with n's sign kept (leading zeros of the reversal disappear, so 1200 → 21 and −507 → −705).
- **Idea:** Pop the last digit and push it onto the reversed value.
- **Recipe:** rev=rev*10+n%10; n/=10
- **Equation:** rev = rev * 10 + n%10
- **Tags:** math · **Shared code:** swap, binary-search-init

## The turn (five words)
**last digit becomes first digit**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-reverse-number",
  "setting": "pantry-run",
  "kit": "chalk-pair",
  "settingLine": "A wooden digit workshop has one input tray and one output tray.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "link",
    "action": "A child moves the 7 to the front of the signed output tray.",
    "face": "wince: shoulders up, teeth showing, head turned to the tiles climbing his jug, flinching lean-back"
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Input -507, output -705.",
  "modifiers": [
    {
      "name": "running total",
      "where": "the graduated jug in his free hand, its fill carrying everything already stripped off the number"
    },
    {
      "name": "reversal",
      "where": "the tile row in the bins turned about, every tile facing back the way it came, standing still"
    }
  ],
  "props": [],
  "turn": "last digit becomes first digit",
  "oddity": "Each tile that drops into his jug shoves the fill a whole mark higher, the level climbing a place for every digit swallowed.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even wash down the bin run, one shelf lamp, quiet dust, no pools",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Turn the number into text, reverse the characters and parse it back — a string round-trip for pure arithmetic.",
  "probe": {
    "room": "the digit workshop with two signed trays",
    "who": "a goggled boy chalking a digit row into its reverse, a graduated jug at his hip (Link, as cast)",
    "impossible": "the outer digits swapping while the minus sign remains at the front",
    "means": "rev = rev * 10 + n % 10, then n //= 10 — pop the last digit, push it onto the reversed value"
  },
  "notes": "Published Example 2 is -507→-705; former room showed 123→321 instead."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_277 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A wooden digit workshop has one input tray and one output tray.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by LINK] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — A child moves the 7 to the front of the signed output tray.; wince: shoulders up, teeth showing, head turned to the tiles climbing his jug, flinching lean-back

[MODIFIERS] running total: the graduated jug in his free hand, its fill carrying everything already stripped off the number · reversal: the tile row in the bins turned about, every tile facing back the way it came, standing still

[DATA] Input -507, output -705.

[ODDITY] Each tile that drops into his jug shoves the fill a whole mark higher, the level climbing a place for every digit swallowed.

[TONE] steady craft, subtle: warm even wash down the bin run, one shelf lamp, quiet dust, no pools.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Turn the number into text, reverse the characters and parse it back — a string round-trip for pure arithmetic.)
```

## Recall probe (§15)
1. **Which room?** the digit workshop with two signed trays
2. **Who is in it, doing what?** a goggled boy chalking a digit row into its reverse, a graduated jug at his hip (Link, as cast)
3. **What is impossible?** the outer digits swapping while the minus sign remains at the front
4. **What does it mean?** rev = rev * 10 + n % 10, then n //= 10 — pop the last digit, push it onto the reversed value

## Encoder notes
Published Example 2 is -507→-705; former room showed 123→321 instead.
