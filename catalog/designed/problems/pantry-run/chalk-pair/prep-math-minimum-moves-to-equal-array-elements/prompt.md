# Minimum Moves to Equal Array Elements — memory room

> Easy · Math / Math · pattern: Math (sum - n*min) · O(n)
> Folder: `problems/pantry-run/chalk-pair/prep-math-minimum-moves-to-equal-array-elements/` · legacy plate: `memory-scenes/problems/math/minimum-moves.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums of length n, return the minimum number of moves needed to make all elements equal, where one move adds 1 to n − 1 of the elements.
- **Idea:** Incrementing n-1 values is equivalent to decrementing one value, so every element descends to the minimum and the answer is sum(nums) - n*min(nums).
- **Recipe:** take the minimum value; incrementing n-1 elements equals decrementing one, so answer sum(nums) - n*min(nums)
- **Tags:** math · **Shared code:** sort-call, prefix-sum

## The turn (five words)
**everyone drops to the shortest**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-minimum-moves-to-equal-array-elements",
  "setting": "pantry-run",
  "kit": "chalk-pair",
  "settingLine": "Cellar store-room: a long run of identical bins, a chalkboard propped against the end wall, low ceiling.",
  "anchor": {
    "owner": null,
    "beacon": "chalk-pair",
    "performer": "bruno",
    "action": "Chalk raised: three uneven bars, arrow, three bars level at the lowest — his free palm laid flat on the shortest figure's head",
    "face": "protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the sinking lineup"
  },
  "support": [],
  "cast": [
    "bruno"
  ],
  "witness": null,
  "null_marker": null,
  "data": "A lineup of three grey data-figures along the run, heads at three heights — 1, 2, 3 — shortest nearest the light.",
  "modifiers": [
    {
      "name": "running total",
      "where": "a graduated jug standing on the bin ledge, filled to the three heights added together"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "the sliding peg on the wall post dropped to the shortest figure's head — the running minimum, no hand on it"
    }
  ],
  "turn": "everyone drops to the shortest",
  "oddity": "The two taller figures sink smoothly under his flat palm until all three heads are level, the floor stealing their height.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "golden-hour wash down the bin run, dust motes over the chalkboard, warm even fill",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "Simulate the moves — add one to n-1 elements over and over until the row finally levels.",
  "probe": {
    "room": "the cellar store-room with a chalkboard at the end of the bin run",
    "who": "a big bald man chalking uneven bars into level ones, palm on the shortest figure's head (Bruno, as cast)",
    "impossible": "the two taller figures sinking until every head is level under his palm",
    "means": "one pass for the sum and the minimum; answer = sum - n * min, because raising n-1 is lowering one"
  },
  "notes": "Reference is one pass for sum and min plus the closed form sum - n*min: chalk-pair is the only rule that fires and anchors (rule 1). Values are compared, so the data stages as the height-lineup data cue in the pantry run (one DATA group, three figures, posture state only). Running total is the jug; the running min is the high-water peg. Bruno cast for the big frame and for variety against the neighbouring Dex room; register moves hushed wonder → warm triumph. Direct contact (the lineup sinks onto his palm) so Bruno takes the reaction; solo cast. Element count 5."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`chalk-pair`](../../../../assets/beacons/chalk-pair/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — soft green, 1 stripe
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_296 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Cellar store-room: a long run of identical bins, a chalkboard propped against the end wall, low ceiling.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:chalk-pair performed by BRUNO] a chest-high board: object A, a chalk arrow, the visibly transformed A′, spanning a table top; chalk in a raised hand — Chalk raised: three uneven bars, arrow, three bars level at the lowest — his free palm laid flat on the shortest figure's head; protective frown: brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the sinking lineup

[MODIFIERS] running total: a graduated jug standing on the bin ledge, filled to the three heights added together · high-water-peg: the sliding peg on the wall post dropped to the shortest figure's head — the running minimum, no hand on it

[DATA] A lineup of three grey data-figures along the run, heads at three heights — 1, 2, 3 — shortest nearest the light.

[ODDITY] The two taller figures sink smoothly under his flat palm until all three heads are level, the floor stealing their height.

[TONE] warm triumph, medium: golden-hour wash down the bin run, dust motes over the chalkboard, warm even fill.

[RUG] soft green rug with 1 border stripe, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Simulate the moves — add one to n-1 elements over and over until the row finally levels.)
```

## Recall probe (§15)
1. **Which room?** the cellar store-room with a chalkboard at the end of the bin run
2. **Who is in it, doing what?** a big bald man chalking uneven bars into level ones, palm on the shortest figure's head (Bruno, as cast)
3. **What is impossible?** the two taller figures sinking until every head is level under his palm
4. **What does it mean?** one pass for the sum and the minimum; answer = sum - n * min, because raising n-1 is lowering one

## Encoder notes
Reference is one pass for sum and min plus the closed form sum - n*min: chalk-pair is the only rule that fires and anchors (rule 1). Values are compared, so the data stages as the height-lineup data cue in the pantry run (one DATA group, three figures, posture state only). Running total is the jug; the running min is the high-water peg. Bruno cast for the big frame and for variety against the neighbouring Dex room; register moves hushed wonder → warm triumph. Direct contact (the lineup sinks onto his palm) so Bruno takes the reaction; solo cast. Element count 5.
