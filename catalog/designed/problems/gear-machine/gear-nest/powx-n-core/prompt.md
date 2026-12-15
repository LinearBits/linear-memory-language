# Pow(x, n) — memory room

> Easy · Math / Foundation · pattern: Binary Exponentiation · O(log n)
> Folder: `problems/gear-machine/gear-nest/powx-n-core/` · legacy plate: `memory-scenes/problems/math/pow-x-n.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a real number x and an integer n (−2³¹ ≤ n ≤ 2³¹−1, possibly negative), return x raised to the power n.
- **Idea:** Read exponent bits from least significant upward: multiply on set bits, square the base each step, halve the exponent, and invert the base for a negative power.
- **Recipe:** invert for a negative exponent; multiply on set bits; square the base; halve the exponent
- **Tags:** math · **Shared code:** —

## The turn (five words)
**square the half, halve exponent**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "powx-n-core",
  "setting": "gear-machine",
  "kit": "gear-nest",
  "settingLine": "A clock-tower works room: stone walls, the open movement panel, a brass delivery tray beneath the great wheel.",
  "anchor": {
    "owner": null,
    "beacon": "gear-nest",
    "performer": "dex",
    "action": "Standing clear of the untouched works, hands at his sides, head craned at the smallest gear stamped 1; each wheel drives one gear half its size.",
    "face": "Hushed wonder: brows high, lids wide, mouth parted, hands still at his sides, head craned toward the smallest gear."
  },
  "support": [],
  "cast": [
    "dex",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "one pace inside the door on the side wall, a coil of drive rope over his shoulder",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the smallest gear driving upward."
  },
  "null_marker": null,
  "data": "A brass plate on the housing reads 2 and 10; the delivery tray below holds one weight stamped 1024.",
  "modifiers": [],
  "props": [],
  "turn": "square the half, halve exponent",
  "oddity": "The smallest gear, stamped 1, is driving the whole tower upward — each wheel doubling the one beneath it, the great wheel turning last.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "Cool dim stone; the only source is the glow off the turning brass, throwing spoke shadows up the walls; still air.",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Multiply x by itself n times — the linear loop nobody needed.",
  "probe": {
    "room": "the clock-tower works room with the open movement",
    "who": "a boy wizard standing clear of the gears, head craned at the smallest wheel",
    "impossible": "the gear stamped 1 driving the whole tower, each wheel double the one beneath it",
    "means": "halve the exponent, square the half, fold the odd one in — log n multiplications"
  },
  "notes": "Catalog carries no python; reference taken as recursive halving (binary exponentiation), so recursion fires gear-nest alone — rule 1, no tiebreak. One recursive call per frame, so each wheel drives exactly one smaller wheel. Gear-nest is unmanned: Dex is the watcher, never the drive, cast for wonder and to open the batch on a human not reused next door. Oddity is caused, not touched, so the reaction falls to a beacon-free witness (Bruno). No modifiers or implementation props: the solution holds no guard, flag, or temporary worth furniture."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`gear-machine`](../../../../assets/settings/gear-machine/prompt.md) — Gears inside a real functioning machine
- Anchor beacon: [`gear-nest`](../../../../assets/beacons/gear-nest/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_357 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A clock-tower works room: stone walls, the open movement panel, a brass delivery tray beneath the great wheel.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:gear-nest performed by DEX] inside a real working clock, lift, or press with its panel off: meshed exposed gears, each driving one or two visibly smaller identical ones, the smallest solid and stamped 1; untouched, not on a bench — Standing clear of the untouched works, hands at his sides, head craned at the smallest gear stamped 1; each wheel drives one gear half its size.; Hushed wonder: brows high, lids wide, mouth parted, hands still at his sides, head craned toward the smallest gear.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — one pace inside the door on the side wall, a coil of drive rope over his shoulder; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the smallest gear driving upward.

[DATA] A brass plate on the housing reads 2 and 10; the delivery tray below holds one weight stamped 1024.

[ODDITY] The smallest gear, stamped 1, is driving the whole tower upward — each wheel doubling the one beneath it, the great wheel turning last.

[TONE] hushed wonder, theatrical: Cool dim stone; the only source is the glow off the turning brass, throwing spoke shadows up the walls; still air. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only BRUNO reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Multiply x by itself n times — the linear loop nobody needed.)
```

## Recall probe (§15)
1. **Which room?** the clock-tower works room with the open movement
2. **Who is in it, doing what?** a boy wizard standing clear of the gears, head craned at the smallest wheel
3. **What is impossible?** the gear stamped 1 driving the whole tower, each wheel double the one beneath it
4. **What does it mean?** halve the exponent, square the half, fold the odd one in — log n multiplications

## Encoder notes
Catalog carries no python; reference taken as recursive halving (binary exponentiation), so recursion fires gear-nest alone — rule 1, no tiebreak. One recursive call per frame, so each wheel drives exactly one smaller wheel. Gear-nest is unmanned: Dex is the watcher, never the drive, cast for wonder and to open the batch on a human not reused next door. Oddity is caused, not touched, so the reaction falls to a beacon-free witness (Bruno). No modifiers or implementation props: the solution holds no guard, flag, or temporary worth furniture.
