# Multiply string numbers — memory room

> Medium · Math / Math · pattern: Grade-school multiplication · O(m*n)
> Folder: `problems/compositor-bench/buffer/prep-math-multiply-string-numbers/` · legacy plate: `memory-scenes/problems/math/multiply-string-numbers.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two non-negative integers num1 and num2 as decimal strings (no leading zeros except "0" itself), return their product as a decimal string without converting the whole inputs to built-in integers.
- **Idea:** Each digit product a[i]*b[j] lands at result[i+j+1].
- **Recipe:** result[i+j+1]+=mul; carry to [i+j]; strip leading zeros
- **Equation:** result[i + j+1] += mul
- **Tags:** math · **Shared code:** guard-empty, dequeue, running-best, window-slide

## The turn (five words)
**each product knows its slot**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-multiply-string-numbers",
  "setting": "compositor-bench",
  "kit": "buffer",
  "settingLine": "A compositor bench has digit tiles and a large multiplication board.",
  "anchor": {
    "owner": "buffer",
    "beacon": null,
    "performer": null,
    "action": "A child places one digit tile while a turtle checks the partial rows.",
    "face": "unbothered serenity: lids half-closed, tiny smile, deliberate hands laying the tile perfectly straight"
  },
  "support": [],
  "cast": [
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "one pace in on the side wall, a spare digit tile forgotten in his hand, body turned to the output tray",
    "face": "caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the sliding tiles, weight rocked back"
  },
  "null_marker": null,
  "data": "12×34=408, partial rows 48 and 360.",
  "modifiers": [],
  "props": [],
  "turn": "each product knows its slot",
  "oddity": "Every tile he lays walks itself two slots along the tray and settles, the whole result row shuffling untouched.",
  "tone": {
    "register": "steady craft",
    "intensity": "subtle",
    "light": "warm even wash across the bench, ink dust in the air, sleeves rolled, no pools",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m*n)"
  },
  "trap": "Parse both strings into integers and multiply — the product outgrows every fixed-width integer.",
  "probe": {
    "room": "the compositor bench with partial products",
    "who": "a tortoise laying digit tiles into the tray, a short rail held under the long one (Buffer; Leo watching)",
    "impossible": "two digit products combining into a four-hundred-eight result",
    "means": "digit i times digit j lands at result[i+j+1], the carry goes to [i+j], then strip the leading zero"
  },
  "notes": "Published example 12×34 returns 408; the old room's loose digits did not show that case."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`compositor-bench`](../../../../assets/settings/compositor-bench/prompt.md) — Compositor's bench
- Anchor owner: [BUFFER](../../../../memory-language/characters/buffer/buffer.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_264 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A compositor bench has digit tiles and a large multiplication board.

[OWNER:BUFFER] Buffer — green tortoise, round glasses, grey cap reading "BUFFERING…", patterned shell, deliberate hands; stop-motion puppet chibi proportions. — A child places one digit tile while a turtle checks the partial rows.; unbothered serenity: lids half-closed, tiny smile, deliberate hands laying the tile perfectly straight

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — one pace in on the side wall, a spare digit tile forgotten in his hand, body turned to the output tray; caught thinking: brows up, mouth flattened, finger to chin, head and shoulders tipped toward the sliding tiles, weight rocked back

[DATA] 12×34=408, partial rows 48 and 360.

[ODDITY] Every tile he lays walks itself two slots along the tray and settles, the whole result row shuffling untouched.

[TONE] steady craft, subtle: warm even wash across the bench, ink dust in the air, sleeves rolled, no pools. Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Parse both strings into integers and multiply — the product outgrows every fixed-width integer.)
```

## Recall probe (§15)
1. **Which room?** the compositor bench with partial products
2. **Who is in it, doing what?** a tortoise laying digit tiles into the tray, a short rail held under the long one (Buffer; Leo watching)
3. **What is impossible?** two digit products combining into a four-hundred-eight result
4. **What does it mean?** digit i times digit j lands at result[i+j+1], the carry goes to [i+j], then strip the leading zero

## Encoder notes
Published example 12×34 returns 408; the old room's loose digits did not show that case.
