# Maximum Swap — memory room

> Medium · Math / Math · pattern: Greedy (last occurrence) · O(log n)
> Folder: `problems/pantry-run/greedy-grab/prep-math-maximum-swap/` · legacy plate: `memory-scenes/problems/math/maximum-swap.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a non-negative integer num, return the largest number you can get by swapping two of its digits at most once.
- **Idea:** Annotate each digit with its last index, then highlight the first digit that can trade places with a larger digit farthest to its right.
- **Recipe:** Record each digit's last position; scan left to right and swap the first improvable digit with the rightmost occurrence of the largest larger digit.
- **Tags:** math, greedy · **Shared code:** running-best, window-slide, swap

## The turn (five words)
**Swap the last-largest digit forward.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-maximum-swap",
  "setting": "pantry-run",
  "kit": "greedy-grab",
  "settingLine": "A digit workshop has two four-tile rows and one single-swap board.",
  "anchor": {
    "owner": null,
    "beacon": "greedy-grab",
    "performer": "dex",
    "action": "A child points from top-row 2736 to bottom-row 7236 across one arrow joining 2 and 7.",
    "face": "Decisive grab: brows high, eyes on the tile in hand, open grin, chest out, weight forward, gap left in the run."
  },
  "support": [],
  "cast": [
    "dex",
    "prof-quest"
  ],
  "witness": {
    "human": "prof-quest",
    "doing": "one pace in on the side wall, backpack on, both hands half-raised toward the front locker",
    "face": "Flustered scramble: brows up, lids wide, mouth open, knees bent, arms juggling, goggles turned to the digit printing itself into the front locker"
  },
  "null_marker": null,
  "data": "Input 2736, swap 2↔7, output 7236; top tiles 2,7,3,6 and bottom tiles 7,2,3,6.",
  "modifiers": [],
  "props": [],
  "turn": "Swap the last-largest digit forward.",
  "oddity": "The seven he lifted has already printed itself into the front locker, and the two under his arm is fading out of everywhere it stood.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Hard raking wash from beside the doorway, a stack of empty trays toppling behind him, dust kicked up.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(log n)"
  },
  "trap": "Swapping in the first larger digit you meet instead of the last place that digit occurs — the later copy buys the bigger number.",
  "probe": {
    "room": "the digit workshop with two four-tile rows",
    "who": "a wizard boy with a digit tile closed in one hand, another tucked under his arm",
    "impossible": "the leading 2 and later 7 trading positions while 3 and 6 remain fixed",
    "means": "record each digit's last position, then swap the earliest digit for the largest bigger digit that occurs later"
  },
  "notes": "Published Example 1 uses num=2736 and returns 7236. The prior asset did not make the input/output digit order checkable."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`greedy-grab`](../../../../assets/beacons/greedy-grab/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Witness: [PROF. QUEST](../../../../memory-language/characters/prof-quest/prof-quest.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_332 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A digit workshop has two four-tile rows and one single-swap board.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:greedy-grab performed by DEX] a graded horizontal row of objects (size or front position), one item already in one closed hand, a visible gap where it stood, the rest untouched — A child points from top-row 2736 to bottom-row 7236 across one arrow joining 2 and 7.; Decisive grab: brows high, eyes on the tile in hand, open grin, chest out, weight forward, gap left in the run.

[WITNESS:PROF. QUEST] Prof. Quest — white-haired explorer, goggles on the forehead, giant backpack, khaki expedition jacket, sturdy boots; round face, lined eyes; stop-motion puppet chibi proportions. — one pace in on the side wall, backpack on, both hands half-raised toward the front locker; Flustered scramble: brows up, lids wide, mouth open, knees bent, arms juggling, goggles turned to the digit printing itself into the front locker

[DATA] Input 2736, swap 2↔7, output 7236; top tiles 2,7,3,6 and bottom tiles 7,2,3,6.

[ODDITY] The seven he lifted has already printed itself into the front locker, and the two under his arm is fading out of everywhere it stood.

[TONE] comic chaos, theatrical: Hard raking wash from beside the doorway, a stack of empty trays toppling behind him, dust kicked up. Only PROF. QUEST reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of four shrinking switchback flights with 4, 3, 2, 1 treads (O(log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Swapping in the first larger digit you meet instead of the last place that digit occurs — the later copy buys the bigger number.)
```

## Recall probe (§15)
1. **Which room?** the digit workshop with two four-tile rows
2. **Who is in it, doing what?** a wizard boy with a digit tile closed in one hand, another tucked under his arm
3. **What is impossible?** the leading 2 and later 7 trading positions while 3 and 6 remain fixed
4. **What does it mean?** record each digit's last position, then swap the earliest digit for the largest bigger digit that occurs later

## Encoder notes
Published Example 1 uses num=2736 and returns 7236. The prior asset did not make the input/output digit order checkable.
