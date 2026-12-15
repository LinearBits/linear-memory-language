# Leftmost Column with at Least a One — memory room

> Medium · Binary Search / Reference problems · pattern: Top-right corner walk · O(m+n)
> Folder: `problems/tiled-floor/tile-march/imp-55-leftmost-column-with-at-least-a-one/` · legacy plate: `memory-scenes/problems/binary-search/imp-55-leftmost-column-with-at-least-a-one.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a binary matrix whose rows are each sorted in non-decreasing order (all 0s before 1s), read through BinaryMatrix.get(row, col) and dimensions(), return the index of the leftmost column that contains a 1, or −1 if the matrix has no 1.
- **Idea:** Start at (0, cols-1); move left on 1, down on 0.
- **Recipe:** Top-right corner walk; Start at (0, cols-1); move left on 1, down on 0
- **Tags:** binary-search, grid · **Shared code:** running-best, binary-search-mid

## The turn (five words)
**Left on ones, down otherwise.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-55-leftmost-column-with-at-least-a-one",
  "setting": "tiled-floor",
  "kit": "tile-march",
  "settingLine": "A tiled floor room, bold checkerboard out to a wooden skirting strip, entered from the far right corner.",
  "anchor": {
    "owner": null,
    "beacon": "tile-march",
    "performer": "bruno",
    "action": "Bruno traces the top-right staircase left on 1 and down on 0 until column 1 is the leftmost marked column; Leo watches.",
    "face": "Metronome determination: brows level, jaw set, mouth closed, eyes on the next tile only, arms swinging evenly, weight mid-stride."
  },
  "support": [],
  "cast": [
    "bruno",
    "leo"
  ],
  "witness": {
    "human": "leo",
    "doing": "mid-depth at the floor's left edge, glasses pushed up, one boot against the skirting, gaze on the folding columns",
    "face": "Shy wonder cracked open: brows high, eyes wide behind the glasses, mouth parted, head tipped back at the rising columns, hands frozen low."
  },
  "null_marker": null,
  "data": "A 3-by-4 matrix has exact rows [0,0,0,1], [0,0,1,1], [0,1,1,1]. The leftmost marked column is index 1.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "each row's marked tiles are packed to that row's right end, the rows handed over already in order"
    }
  ],
  "props": [
    {
      "id": "skirting-bounds",
      "where": "the plain wooden skirting strip a hand's width from every wall — the walk stops the moment it reaches it"
    },
    {
      "id": "high-water-peg",
      "where": "a sliding peg on the wall post level with the leftmost marked column he has reached so far"
    }
  ],
  "turn": "Left on ones, down otherwise.",
  "oddity": "Every column he steps left of folds up out of the floor and stands away like a turned page, so the room narrows behind his heel.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash raking in from beside the doorway, dust lifting where the columns rose, shadows short and readable.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m+n)"
  },
  "trap": "Search every cell of the grid — one staircase walk from the top-right corner never revisits a row or a column.",
  "probe": {
    "room": "the checkerboard tiled floor with its wooden skirting strip",
    "who": "a big bald man mid-stride, flipped dark tiles behind his heel, stepping left",
    "impossible": "each column he leaves folding up out of the floor and standing away like a page",
    "means": "start top-right; step left on a marked tile and record the column, step down on an unmarked one"
  },
  "notes": "The exact Learn example is three rows and four columns, not a 4-by-4 floor. The staircase eliminates a row or column at each step. Bruno acts and Leo witnesses. 2 humans, 1 DATA group."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`tile-march`](../../../../assets/beacons/tile-march/prompt.md) performed by [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Witness: [LEO](../../../../memory-language/characters/leo/leo.md)
- Prop: [`skirting-bounds`](../../../../assets/props/skirting-bounds/prompt.md) — bounds check
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_402 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A tiled floor room, bold checkerboard out to a wooden skirting strip, entered from the far right corner.

[CAST:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions.

[BEACON:tile-march performed by BRUNO] a bold checkerboard floor; tiles behind the walker flipped to the opposite shade with a crisp boundary at the trailing heel, tiles ahead untouched; mid-stride — Bruno traces the top-right staircase left on 1 and down on 0 until column 1 is the leftmost marked column; Leo watches.; Metronome determination: brows level, jaw set, mouth closed, eyes on the next tile only, arms swinging evenly, weight mid-stride.

[WITNESS:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions. — mid-depth at the floor's left edge, glasses pushed up, one boot against the skirting, gaze on the folding columns; Shy wonder cracked open: brows high, eyes wide behind the glasses, mouth parted, head tipped back at the rising columns, hands frozen low.

[MODIFIERS] sorting: each row's marked tiles are packed to that row's right end, the rows handed over already in order · skirting-bounds: the plain wooden skirting strip a hand's width from every wall — the walk stops the moment it reaches it · high-water-peg: a sliding peg on the wall post level with the leftmost marked column he has reached so far

[DATA] A 3-by-4 matrix has exact rows [0,0,0,1], [0,0,1,1], [0,1,1,1]. The leftmost marked column is index 1.

[ODDITY] Every column he steps left of folds up out of the floor and stands away like a turned page, so the room narrows behind his heel.

[TONE] steady craft, medium: Warm even wash raking in from beside the doorway, dust lifting where the columns rose, shadows short and readable. Only LEO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Search every cell of the grid — one staircase walk from the top-right corner never revisits a row or a column.)
```

## Recall probe (§15)
1. **Which room?** the checkerboard tiled floor with its wooden skirting strip
2. **Who is in it, doing what?** a big bald man mid-stride, flipped dark tiles behind his heel, stepping left
3. **What is impossible?** each column he leaves folding up out of the floor and standing away like a page
4. **What does it mean?** start top-right; step left on a marked tile and record the column, step down on an unmarked one

## Encoder notes
The exact Learn example is three rows and four columns, not a 4-by-4 floor. The staircase eliminates a row or column at each step. Bruno acts and Leo witnesses. 2 humans, 1 DATA group.
