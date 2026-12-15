# Missing Number — memory room

> Easy · Binary Search / Reference problems · pattern: Gauss sum difference · O(n)
> Folder: `problems/pantry-run/chalk-pair/imp-52-missing-number/` · legacy plate: `memory-scenes/problems/binary-search/imp-52-missing-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array nums of n distinct numbers taken from the range 0 to n, return the only number in that range that is missing from the array.
- **Idea:** Subtract every observed value from the complete 0-to-n total.
- **Recipe:** Gauss sum difference; Subtract every observed value from the complete 0-to-n total
- **Tags:** binary-search · **Shared code:** xor-fold

## The turn (five words)
**Whole total minus the parts.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-52-missing-number",
  "setting": "pantry-run",
  "kit": "chalk-pair",
  "settingLine": "A pantry run of bins with a chalkboard slate propped at chest height across its middle, a graduated tank on the ledge.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "dex",
    "action": "Dex points chalk at 6 - 4 = 2 beside the three input bins while H witnesses the missing 2.",
    "face": "Transformation wonder: eyes and mouth round, brows high, both arms lifted, chalk stopped in mid-air, weight up on his toes."
  },
  "support": [],
  "cast": [
    "dex",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "one pace inside on the side wall, a tally slate lowered in one hand, body turned to the board",
    "face": "Skeptical alarm: brows up, both eyes wide, mouth pulled tight to one side, chin lifted at the emptying triangle, weight back."
  },
  "null_marker": null,
  "data": "Exactly three input bins contain 3, 0, 1. The expected 0..3 range has a blank position 2; complete sum 6 minus observed sum 4 leaves 2.",
  "modifiers": [
    {
      "name": "running total",
      "where": "a graduated tank on the run's ledge filled to the complete total, its level dropping one notch per bin subtracted"
    }
  ],
  "props": [
    {
      "id": "cross-empty-slot",
      "where": "the bare fourth seat mid-run, lit like its neighbours, nothing taken from it and no hand near it"
    }
  ],
  "turn": "Whole total minus the parts.",
  "oddity": "The chalk arrow he drew keeps sucking pebbles off the board into the tank, so the second triangle empties itself as fast as he draws it.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden-hour wash raking in from beside the doorway, chalk dust glittering, the bare seat catching the same light.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Sort the bins or scan them twice looking for the hole — the complete total already knows what is missing.",
  "probe": {
    "room": "the pantry run with a chalkboard slate propped across its middle",
    "who": "a boy wizard with chalk lifted, a triangle of pebbles, an arrow, and a shorter triangle",
    "impossible": "the chalk arrow sucking pebbles off the board into the tank as he draws",
    "means": "take the complete 0-to-n total, subtract every value you actually see, and what is left is the missing one"
  },
  "notes": "No search, no traversal, no structure technique — a closed-form Gauss total minus the observed values, so chalk-pair fires alone (rule 1, substrate rung); the subtraction loop is the running-total modifier's vessel, not a second focal action. Setting = array's pantry run. chalk-pair is not a state beacon, but the oddity is caused rather than held, so H carries the single reaction (rule 2). Dex cast for transformation wonder and variety after Leo/Ben. 2 humans, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Prop: [`cross-empty-slot`](../../../../assets/props/cross-empty-slot/prompt.md) — None / a missing value — the slot exists but holds nothing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_398 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A pantry run of bins with a chalkboard slate propped at chest height across its middle, a graduated tank on the ledge.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by DEX] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — Dex points chalk at 6 - 4 = 2 beside the three input bins while H witnesses the missing 2.; Transformation wonder: eyes and mouth round, brows high, both arms lifted, chalk stopped in mid-air, weight up on his toes.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — one pace inside on the side wall, a tally slate lowered in one hand, body turned to the board; Skeptical alarm: brows up, both eyes wide, mouth pulled tight to one side, chin lifted at the emptying triangle, weight back.

[MODIFIERS] running total: a graduated tank on the run's ledge filled to the complete total, its level dropping one notch per bin subtracted · cross-empty-slot: the bare fourth seat mid-run, lit like its neighbours, nothing taken from it and no hand near it

[DATA] Exactly three input bins contain 3, 0, 1. The expected 0..3 range has a blank position 2; complete sum 6 minus observed sum 4 leaves 2.

[ODDITY] The chalk arrow he drew keeps sucking pebbles off the board into the tank, so the second triangle empties itself as fast as he draws it.

[TONE] warm triumph, medium: Golden-hour wash raking in from beside the doorway, chalk dust glittering, the bare seat catching the same light. Only H reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sort the bins or scan them twice looking for the hole — the complete total already knows what is missing.)
```

## Recall probe (§15)
1. **Which room?** the pantry run with a chalkboard slate propped across its middle
2. **Who is in it, doing what?** a boy wizard with chalk lifted, a triangle of pebbles, an arrow, and a shorter triangle
3. **What is impossible?** the chalk arrow sucking pebbles off the board into the tank as he draws
4. **What does it mean?** take the complete 0-to-n total, subtract every value you actually see, and what is left is the missing one

## Encoder notes
No search, no traversal, no structure technique — a closed-form Gauss total minus the observed values, so chalk-pair fires alone (rule 1, substrate rung); the subtraction loop is the running-total modifier's vessel, not a second focal action. Setting = array's pantry run. chalk-pair is not a state beacon, but the oddity is caused rather than held, so H carries the single reaction (rule 2). Dex cast for transformation wonder and variety after Leo/Ben. 2 humans, 1 DATA group.
