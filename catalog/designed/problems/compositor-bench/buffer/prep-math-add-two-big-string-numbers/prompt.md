# Add two big string numbers — memory room

> Medium · Math / Math · pattern: Big integer string addition · O(max(len))
> Folder: `problems/compositor-bench/buffer/prep-math-add-two-big-string-numbers/` · legacy plate: `memory-scenes/problems/math/add-big-strings.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two non-negative integers a and b as decimal digit strings (no leading zeros except "0" itself), return their sum as a decimal string without converting the whole strings to built-in integers.
- **Idea:** Same as binary add, but base 10.
- **Recipe:** sum=a+b+carry; digit=sum%10; carry=sum/10; reverse
- **Equation:** sum = a + b+carry
- **Tags:** math, string · **Shared code:** running-best, window-slide, swap, binary-search-init, prefix-sum, two-pointer-move, carry-digit

## The turn (five words)
**nines cascade into fresh place**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-add-two-big-string-numbers",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "A ledger-house compositor bench holds a board with two aligned decimal input rows and one result row.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "Two buffer tortoises step left through 456 and 077, passing a one-unit carry across two columns.",
    "face": "Unbothered serenity: lids half closed, tiny smile, hands steady on the tiles, neither tortoise looking up."
  },
  "support": [],
  "cast": [
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "mid-depth beside the counting tray, chains clipped at his belt, both hands lifted clear of the bench",
    "face": "Wince: brows up and drawn, teeth bared to one side, shoulders hunched, hands raised, body turned to the flipping nines."
  },
  "null_marker": null,
  "data": "The board shows 456 + 077 = 533 with the two carries of 1.",
  "modifiers": [
    {
      "name": "reversal",
      "where": "the counting tray of set tiles has been spun about on the bench so the digits face the right way"
    }
  ],
  "props": [],
  "turn": "nines cascade into fresh place",
  "oddity": "A wave of nine tiles is flipping itself to zero, running left up the rail ahead of both tortoises' hands, each flip pushing the next.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Hard midday light through tall shutters, banded across the rails; dust kicked up around the toppling tiles.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(max(len))"
  },
  "trap": "Convert both strings to a 64-bit integer and add — the whole point is that the numbers do not fit.",
  "probe": {
    "room": "the ledger-house bench with aligned decimal rails",
    "who": "two tortoises stepping left in step, one holding a nine",
    "impossible": "one carried unit crossing each of two columns as the answer changes to 533",
    "means": "add from the right: digit = sum % 10, carry = sum / 10, run while either rail or the carry survives, then reverse"
  },
  "notes": "Published example 456 + 77 = 533. A leading zero pads 77 on the visual board only; no extra input digit is claimed."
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

_325 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A ledger-house compositor bench holds a board with two aligned decimal input rows and one result row.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — Two buffer tortoises step left through 456 and 077, passing a one-unit carry across two columns.; Unbothered serenity: lids half closed, tiny smile, hands steady on the tiles, neither tortoise looking up.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — mid-depth beside the counting tray, chains clipped at his belt, both hands lifted clear of the bench; Wince: brows up and drawn, teeth bared to one side, shoulders hunched, hands raised, body turned to the flipping nines.

[MODIFIERS] reversal: the counting tray of set tiles has been spun about on the bench so the digits face the right way

[DATA] The board shows 456 + 077 = 533 with the two carries of 1.

[ODDITY] A wave of nine tiles is flipping itself to zero, running left up the rail ahead of both tortoises' hands, each flip pushing the next.

[TONE] comic chaos, theatrical: Hard midday light through tall shutters, banded across the rails; dust kicked up around the toppling tiles. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Convert both strings to a 64-bit integer and add — the whole point is that the numbers do not fit.)
```

## Recall probe (§15)
1. **Which room?** the ledger-house bench with aligned decimal rails
2. **Who is in it, doing what?** two tortoises stepping left in step, one holding a nine
3. **What is impossible?** one carried unit crossing each of two columns as the answer changes to 533
4. **What does it mean?** add from the right: digit = sum % 10, carry = sum / 10, run while either rail or the carry survives, then reverse

## Encoder notes
Published example 456 + 77 = 533. A leading zero pads 77 on the visual board only; no extra input digit is claimed.
