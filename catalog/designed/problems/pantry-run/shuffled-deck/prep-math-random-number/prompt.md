# Random number — memory room

> Easy · Math / Math · pattern: Uniform random in range · O(1)
> Folder: `problems/pantry-run/shuffled-deck/prep-math-random-number/` · legacy plate: `memory-scenes/problems/math/random-number.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given two integers minVal and maxVal (in either order) and an integer seed, return an integer chosen uniformly at random from the inclusive range between them, using a random generator seeded with seed so the same inputs always give the same result.
- **Idea:** Uniform pick within [min,max] inclusive.
- **Recipe:** min + rng.Intn(max-min+1)
- **Tags:** math · **Shared code:** xor-fold

## The turn (five words)
**every slot equally within reach**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-random-number",
  "setting": "pantry-run",
  "kit": "shuffled-deck",
  "settingLine": "A wooden draw room has six equally sized candidate cards and one result board.",
  "anchor": {
    "owner": null,
    "beacon": "shuffled-deck",
    "performer": "dex",
    "action": "A hand lifts the selected 5 card from the inclusive deck.",
    "face": "blind draw: head turned fully from the deck, eyes shut, brows high, mouth a small round o, weight back"
  },
  "support": [],
  "cast": [
    "dex",
    "tya"
  ],
  "witness": {
    "human": "tya",
    "doing": "one pace in at the side wall, both hands on the bin ledge, body and gaze turned to the sliding bins",
    "face": "shock: o-mouth, round eyes, whole body twisted toward the bins levelling themselves under the raised card"
  },
  "null_marker": null,
  "data": "minVal3, maxVal8, seed7, pick5.",
  "modifiers": [],
  "props": [],
  "turn": "every slot equally within reach",
  "oddity": "The four bins slide themselves to exactly equal widths beneath his raised card until no bin is easier to hit.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden low sun through a high vent, dust motes over the bin run, warm even fill",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Take the raw draw modulo the maximum — the low bound is lost and the top value never comes up.",
  "probe": {
    "room": "the draw room with a six-card inclusive range",
    "who": "a wizard boy drawing blind, card held high over the bins, a small girl staring (Dex and Tya)",
    "impossible": "the same seed lifting the same numbered card each time",
    "means": "min + rng.Intn(max - min + 1) — the offset restores the low end, the +1 includes the high one"
  },
  "notes": "Published Example 1 draws 5 from [3,8] with seed7; previous scene showed a different range."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`shuffled-deck`](../../../../assets/beacons/shuffled-deck/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Witness: [TYA](../../../../memory-language/characters/tya/tya.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_316 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A wooden draw room has six equally sized candidate cards and one result board.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:shuffled-deck performed by DEX] a face-down deck as big as a loaf of bread, fanned in an arc so every back shows, in one hand; one card held high at full arm's length, head turned fully away — A hand lifts the selected 5 card from the inclusive deck.; blind draw: head turned fully from the deck, eyes shut, brows high, mouth a small round o, weight back

[WITNESS:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions. — one pace in at the side wall, both hands on the bin ledge, body and gaze turned to the sliding bins; shock: o-mouth, round eyes, whole body twisted toward the bins levelling themselves under the raised card

[DATA] minVal3, maxVal8, seed7, pick5.

[ODDITY] The four bins slide themselves to exactly equal widths beneath his raised card until no bin is easier to hit.

[TONE] warm triumph, medium: golden low sun through a high vent, dust motes over the bin run, warm even fill. Only TYA reacts; every other character holds their calm working expression.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Take the raw draw modulo the maximum — the low bound is lost and the top value never comes up.)
```

## Recall probe (§15)
1. **Which room?** the draw room with a six-card inclusive range
2. **Who is in it, doing what?** a wizard boy drawing blind, card held high over the bins, a small girl staring (Dex and Tya)
3. **What is impossible?** the same seed lifting the same numbered card each time
4. **What does it mean?** min + rng.Intn(max - min + 1) — the offset restores the low end, the +1 includes the high one

## Encoder notes
Published Example 1 draws 5 from [3,8] with seed7; previous scene showed a different range.
