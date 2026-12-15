# Convert Integer to Roman Numeral — memory room

> Easy · Math / Math · pattern: Greedy roman numeral · O(1)
> Folder: `problems/pantry-run/greedy-grab/prep-math-convert-integer-to-roman-numeral/` · legacy plate: `memory-scenes/problems/math/integer-to-roman.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer num between 1 and 3999, return its standard Roman numeral (symbols I, V, X, L, C, D, M, with the subtractive forms IV, IX, XL, XC, CD and CM).
- **Idea:** Greedily subtract the largest symbol value that fits.
- **Recipe:** values/symbols incl 900,400,90,40,9,4; while num>=v emit symbol
- **Tags:** math, greedy · **Shared code:** —

## The turn (five words)
**take the largest that fits**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-convert-integer-to-roman-numeral",
  "setting": "pantry-run",
  "kit": "greedy-grab",
  "settingLine": "A stonecutter's store room: a graded run of open shelves holding numeral plaques, an output tray beneath.",
  "anchor": {
    "owner": null,
    "beacon": "greedy-grab",
    "performer": "ben",
    "action": "One hand closed on the fifty plaque, a gap where it stood in the graded row, the other already reaching down the row; L and V set in the tray.",
    "face": "Decisive grab: brows high, open grin, chest out, weight on the front foot, one hand closed on the plaque."
  },
  "support": [],
  "cast": [
    "ben",
    "dex"
  ],
  "witness": {
    "human": "dex",
    "doing": "mid-depth beside the counter dial, coat sleeves pushed back, both hands open and lifted",
    "face": "Eureka wonder: eyes and mouth round, brows high, arms lifted, whole body turned to the emptying counter dial."
  },
  "null_marker": null,
  "data": "A counter dial reading 58; graded plaques 50, 10, 5, 1 along the shelves; tiles L and V in the output tray.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the plaque shelves graded largest to smallest from left to right, the run itself the order"
    }
  ],
  "props": [
    {
      "id": "skipped-lid",
      "where": "one shelf hatch shut between open ones — the plaques too large to fit, passed over without a hand"
    },
    {
      "id": "output-bench",
      "where": "the low tray under the shelves collecting the emitted symbols in the order they were taken"
    }
  ],
  "turn": "take the largest that fits",
  "oddity": "The counter dial reading 58 spins down to 8 the instant his hand closes on the 50 plaque, its lost digits pouring into the gap.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden hour through a high door, raking down the graded shelves onto the tray; stone dust hanging in it.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Handle only the seven plain symbols and 4 comes out IIII, 9 comes out VIIII.",
  "probe": {
    "room": "the stonecutter's store room, plaques graded along open shelves",
    "who": "a big kid with one hand closed on the fifty plaque, a wizard beside the dial",
    "impossible": "the counter dial spinning down by exactly the plaque's value, its digits pouring into the gap",
    "means": "walk a descending value table that already includes 900, 400, 90, 40, 9, 4; while the number is at least the value, emit and subtract"
  },
  "notes": "Greedy fires alone (paradigm rung, rule 1) and anchors as greedy-grab: one closed hand, a visible gap, no bin — the guard that keeps it off shelf-rank. No Buffer: the code appends whole stamped symbols from a table, never characters onto a rail, so the output reads as plaques, not letters, and an owner off-technique would be a false certificate. greedy-grab is a state beacon, so its face is never replaced and the reaction goes to a beacon-free witness (Dex, cast for wonder and not the star of either neighbour). Ben is cast on a one-handed beacon per casting rule 2. Sorting is the descending values table."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`greedy-grab`](../../../../assets/beacons/greedy-grab/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Witness: [DEX](../../../../memory-language/characters/dex/dex.md)
- Prop: [`skipped-lid`](../../../../assets/props/skipped-lid/prompt.md) — continue / a conditional skip inside the loop
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_398 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A stonecutter's store room: a graded run of open shelves holding numeral plaques, an output tray beneath.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:greedy-grab performed by BEN] a graded horizontal row of objects (size or front position), one item already in one closed hand, a visible gap where it stood, the rest untouched — One hand closed on the fifty plaque, a gap where it stood in the graded row, the other already reaching down the row; L and V set in the tray.; Decisive grab: brows high, open grin, chest out, weight on the front foot, one hand closed on the plaque.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions. — mid-depth beside the counter dial, coat sleeves pushed back, both hands open and lifted; Eureka wonder: eyes and mouth round, brows high, arms lifted, whole body turned to the emptying counter dial.

[MODIFIERS] sorting: the plaque shelves graded largest to smallest from left to right, the run itself the order · skipped-lid: one shelf hatch shut between open ones — the plaques too large to fit, passed over without a hand · output-bench: the low tray under the shelves collecting the emitted symbols in the order they were taken

[DATA] A counter dial reading 58; graded plaques 50, 10, 5, 1 along the shelves; tiles L and V in the output tray.

[ODDITY] The counter dial reading 58 spins down to 8 the instant his hand closes on the 50 plaque, its lost digits pouring into the gap.

[TONE] warm triumph, medium: Golden hour through a high door, raking down the graded shelves onto the tray; stone dust hanging in it. Only DEX reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Handle only the seven plain symbols and 4 comes out IIII, 9 comes out VIIII.)
```

## Recall probe (§15)
1. **Which room?** the stonecutter's store room, plaques graded along open shelves
2. **Who is in it, doing what?** a big kid with one hand closed on the fifty plaque, a wizard beside the dial
3. **What is impossible?** the counter dial spinning down by exactly the plaque's value, its digits pouring into the gap
4. **What does it mean?** walk a descending value table that already includes 900, 400, 90, 40, 9, 4; while the number is at least the value, emit and subtract

## Encoder notes
Greedy fires alone (paradigm rung, rule 1) and anchors as greedy-grab: one closed hand, a visible gap, no bin — the guard that keeps it off shelf-rank. No Buffer: the code appends whole stamped symbols from a table, never characters onto a rail, so the output reads as plaques, not letters, and an owner off-technique would be a false certificate. greedy-grab is a state beacon, so its face is never replaced and the reaction goes to a beacon-free witness (Dex, cast for wonder and not the star of either neighbour). Ben is cast on a one-handed beacon per casting rule 2. Sorting is the descending values table.
