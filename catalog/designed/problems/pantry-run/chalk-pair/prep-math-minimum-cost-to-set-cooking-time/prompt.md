# Minimum Cost to Set Cooking Time — memory room

> Medium · Math / Math · pattern: Enumerate 2 candidates · O(1)
> Folder: `problems/pantry-run/chalk-pair/prep-math-minimum-cost-to-set-cooking-time/` · legacy plate: `memory-scenes/problems/math/cooking-time.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given the key startAt under your finger, the cost moveCost of moving to a different key, the cost pushCost of pressing a key, and targetSeconds, return the minimum cost to set a microwave to targetSeconds, where up to four typed digits are read as mm:ss (minutes and seconds each 0–99).
- **Idea:** Evaluate the only two valid minute-second encodings, m:ss and (m-1):(s+60), by simulating cursor moves and digit presses.
- **Recipe:** try m:ss and the valid (m-1):(s+60) encoding; simulate cursor moves and digit presses, then take the cheaper cost
- **Tags:** math · **Shared code:** running-best

## The turn (five words)
**one target, two digit spellings**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-minimum-cost-to-set-cooking-time",
  "setting": "pantry-run",
  "kit": "chalk-pair",
  "settingLine": "A teaching kitchen has a microwave keypad and two candidate cards.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "dex",
    "action": "A blue cursor path moves from key 1 to key 0 while the cheaper encoding glows.",
    "face": "sheepish oops: shoulders up to the ears, half-smile, eyes down at the tiles spilling into the bins, chalk stalled"
  },
  "support": [],
  "cast": [
    "dex"
  ],
  "witness": null,
  "null_marker": null,
  "data": "startAt1, moveCost2, pushCost1, targetSeconds600; minimum cost6.",
  "modifiers": [],
  "props": [],
  "turn": "one target, two digit spellings",
  "oddity": "Under his chalk the 90 tile splits in two and drops into the bins as both 1 3 0 and 9 0.",
  "tone": {
    "register": "hushed wonder",
    "intensity": "theatrical",
    "light": "cool dim pantry, the chalk lines glowing as the room's only primary source, still air, the source deep inside",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(1)"
  },
  "trap": "Price all ten thousand four-digit keypad entries when only two spellings ever reach the target.",
  "probe": {
    "room": "the teaching kitchen with two minute-second candidate cards",
    "who": "a wizard boy with chalk at a board, a 90 tile arrowed into a digit row (Dex, as cast)",
    "impossible": "one keypad cursor path proving the cheaper valid encoding",
    "means": "minutes = t//60 and seconds = t%60 spell one entry, minutes-1 with seconds+60 the other; price both digit walks, keep the cheaper"
  },
  "notes": "Published Example 1 uses targetSeconds600 and returns cost6; prior room showed unrelated 90 and 130 tiles."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [DEX](../../../../memory-language/characters/dex/dex.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(1)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_245 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A teaching kitchen has a microwave keypad and two candidate cards.

[CAST:DEX] Dex — boy wizard, wild purple hair, long rune-covered coat; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by DEX] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — A blue cursor path moves from key 1 to key 0 while the cheaper encoding glows.; sheepish oops: shoulders up to the ears, half-smile, eyes down at the tiles spilling into the bins, chalk stalled

[DATA] startAt1, moveCost2, pushCost1, targetSeconds600; minimum cost6.

[ODDITY] Under his chalk the 90 tile splits in two and drops into the bins as both 1 3 0 and 9 0.

[TONE] hushed wonder, theatrical: cool dim pantry, the chalk lines glowing as the room's only primary source, still air, the source deep inside. The single primary source sits deep in the room, not at the door (deep-source exception, named).

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a flat garden path with one step to a gate (O(1)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Price all ten thousand four-digit keypad entries when only two spellings ever reach the target.)
```

## Recall probe (§15)
1. **Which room?** the teaching kitchen with two minute-second candidate cards
2. **Who is in it, doing what?** a wizard boy with chalk at a board, a 90 tile arrowed into a digit row (Dex, as cast)
3. **What is impossible?** one keypad cursor path proving the cheaper valid encoding
4. **What does it mean?** minutes = t//60 and seconds = t%60 spell one entry, minutes-1 with seconds+60 the other; price both digit walks, keep the cheaper

## Encoder notes
Published Example 1 uses targetSeconds600 and returns cost6; prior room showed unrelated 90 and 130 tiles.
