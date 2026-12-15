# Multiply Strings — memory room

> Medium · Math / Math · pattern: Grade-school multiplication · O(m·n)
> Folder: `problems/compositor-bench/buffer/prep-math-multiply-strings/` · legacy plate: `memory-scenes/problems/math/multiply-strings.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two non-negative integers num1 and num2 as decimal strings (no leading zeros except "0" itself), return their product as a decimal string without converting the whole inputs to built-in integers.
- **Idea:** Every digit pair adds its product into a length m+n place-value array; propagate carries left and omit leading zeros.
- **Recipe:** multiply every digit pair into positions i+j and i+j+1 of an m+n array, propagate carries, then trim leading zeros
- **Tags:** math · **Shared code:** swap, prefix-sum, carry-digit

## The turn (five words)
**carries ripple left, digits stay**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-multiply-strings",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "A compositor bench has two input trays, a result tray and one vertical multiplication board.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "A child points from the input trays to the four result tiles.",
    "face": "unbothered serenity: lids half-closed, tiny smile, both hands steady, the carried tile set perfectly straight"
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "half a pace in beside the tray, chains clipped at his belt, hands off the work, body turned to the tray",
    "face": "wince: shoulders up, teeth showing, head turned to the leaping carry, flinching lean-back, hands frozen off the work"
  },
  "null_marker": null,
  "data": "123×45=5535; partials 615+4920.",
  "modifiers": [],
  "props": [],
  "turn": "carries ripple left, digits stay",
  "oddity": "The carry he sets down grows a second self that leaps one slot left and knocks that tile up a number, all down the tray.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "hard midday shaft through the tall windows, dust kicked up over the tray, the rest flat and even",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Convert both strings to numbers and multiply — the value overflows long before the digits run out.",
  "probe": {
    "room": "the compositor bench with three digit trays",
    "who": "a tortoise sliding a carried digit into the tray while a goggled boy winces (Buffer; Link watching)",
    "impossible": "partial products filling the precise four-digit result tray",
    "means": "sum each digit product into result[i+j+1], push the tens into [i+j], then drop the leading zero"
  },
  "notes": "Published Example 2 uses 123×45 and returns 5535; previous room displayed 99 without the actual case."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_289 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A compositor bench has two input trays, a result tray and one vertical multiplication board.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — A child points from the input trays to the four result tiles.; unbothered serenity: lids half-closed, tiny smile, both hands steady, the carried tile set perfectly straight

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — half a pace in beside the tray, chains clipped at his belt, hands off the work, body turned to the tray; wince: shoulders up, teeth showing, head turned to the leaping carry, flinching lean-back, hands frozen off the work

[DATA] 123×45=5535; partials 615+4920.

[ODDITY] The carry he sets down grows a second self that leaps one slot left and knocks that tile up a number, all down the tray.

[TONE] comic chaos, theatrical: hard midday shaft through the tall windows, dust kicked up over the tray, the rest flat and even. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Convert both strings to numbers and multiply — the value overflows long before the digits run out.)
```

## Recall probe (§15)
1. **Which room?** the compositor bench with three digit trays
2. **Who is in it, doing what?** a tortoise sliding a carried digit into the tray while a goggled boy winces (Buffer; Link watching)
3. **What is impossible?** partial products filling the precise four-digit result tray
4. **What does it mean?** sum each digit product into result[i+j+1], push the tens into [i+j], then drop the leading zero

## Encoder notes
Published Example 2 uses 123×45 and returns 5535; previous room displayed 99 without the actual case.
