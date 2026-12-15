# Interval scheduling (activity selection) — memory room

> Medium · Greedy / Scheduling · pattern: Earliest-finish-time greedy selection · O(n log n)
> Folder: `problems/hotel-booking-board/greedy-grab/interval-scheduling/` · legacy plate: `memory-scenes/problems/greedy/interval-scheduling.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given a list of intervals [start, end] with start ≤ end, return a largest set of pairwise non-overlapping intervals (sharing an endpoint is allowed), sorted by end then start; if several largest sets exist, return the one whose (end, start) list is lexicographically smallest.
- **Idea:** Sort intervals by end time (ties by start), then greedily keep each interval that starts at or after the last kept end, returning a largest non-overlapping set.
- **Recipe:** sort by end, then start; accept an interval whose start reaches the last end; update the last end
- **Tags:** greedy, sorting, intervals · **Shared code:** guard-empty, sort-call

## The turn (five words)
**Earliest finish leaves most room.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "interval-scheduling",
  "setting": "hotel-booking-board",
  "kit": "greedy-grab",
  "settingLine": "Seaside hotel front desk: a wooden booking board of ledges and grooves, brass key hooks at every row's end.",
  "anchor": {
    "owner": null,
    "beacon": "greedy-grab",
    "performer": "ben",
    "action": "Ben lifts the earliest-finishing green slat [1,4], then points along the green [5,7] and [8,9] choices while Link watches.",
    "face": "Decisive grab — brows high and relaxed, eyes on the slat in his fist, open grin, chest out, weight rocked forward."
  },
  "support": [],
  "cast": [
    "ben",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "two paces in along the side wall, both hands off the board, goggles pushed up on his hair",
    "face": "Wince — one eye squeezed shut, teeth bared on one side, shoulders hunched toward the sliding slats"
  },
  "null_marker": null,
  "data": "Six input slats sorted by finish time: [1,4],[3,5],[0,6],[5,7],[3,8],[8,9]. Greedy selects exactly [1,4],[5,7],[8,9] and rejects the three overlapping alternatives.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "six booking slats stacked top-to-bottom by right endpoint 4,5,6,7,8,9"
    }
  ],
  "props": [],
  "turn": "Earliest finish leaves most room.",
  "oddity": "Exactly three compatible booking slats turn green in finish-time order while the three conflicting slats flush red on the board.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden-hour wash entering past the doorway at forty-five degrees, dust motes and long slat shadows",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Sort by start time, or by shortest duration — both keep an interval that swallows the rest of the day.",
  "probe": {
    "room": "the seaside hotel front desk and its wooden booking board",
    "who": "Ben lifting [1,4] while Link watches three green accepted and three red rejected slats",
    "impossible": "compatible slats turning green and overlapping alternatives turning red on their own",
    "means": "sort by end time; take any interval whose start reaches the last end; update the last end"
  },
  "notes": "Worked-example audit: Exact first Learn interval case contains six slats; sorting by finish time yields the shown order and earliest-finish greedy returns [[1,4],[5,7],[8,9]]. The old image showed a different four-slat example."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`hotel-booking-board`](../../../../assets/settings/hotel-booking-board/prompt.md) — Hotel booking board
- Anchor beacon: [`greedy-grab`](../../../../assets/beacons/greedy-grab/prompt.md) performed by [BEN](../../../../memory-language/characters/ben/ben.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_359 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Seaside hotel front desk: a wooden booking board of ledges and grooves, brass key hooks at every row's end.

[CAST:BEN] Ben — big kid, navy hoodie with a badge, warm grin, pink frosted donut held in one hand; broad frame; stop-motion puppet chibi proportions.

[BEACON:greedy-grab performed by BEN] a graded horizontal row of objects (size or front position), one item already in one closed hand, a visible gap where it stood, the rest untouched — Ben lifts the earliest-finishing green slat [1,4], then points along the green [5,7] and [8,9] choices while Link watches.; Decisive grab — brows high and relaxed, eyes on the slat in his fist, open grin, chest out, weight rocked forward.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — two paces in along the side wall, both hands off the board, goggles pushed up on his hair; Wince — one eye squeezed shut, teeth bared on one side, shoulders hunched toward the sliding slats

[MODIFIERS] sorting: six booking slats stacked top-to-bottom by right endpoint 4,5,6,7,8,9

[DATA] Six input slats sorted by finish time: [1,4],[3,5],[0,6],[5,7],[3,8],[8,9]. Greedy selects exactly [1,4],[5,7],[8,9] and rejects the three overlapping alternatives.

[ODDITY] Exactly three compatible booking slats turn green in finish-time order while the three conflicting slats flush red on the board.

[TONE] warm triumph, medium: Golden-hour wash entering past the doorway at forty-five degrees, dust motes and long slat shadows. Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Sort by start time, or by shortest duration — both keep an interval that swallows the rest of the day.)
```

## Recall probe (§15)
1. **Which room?** the seaside hotel front desk and its wooden booking board
2. **Who is in it, doing what?** Ben lifting [1,4] while Link watches three green accepted and three red rejected slats
3. **What is impossible?** compatible slats turning green and overlapping alternatives turning red on their own
4. **What does it mean?** sort by end time; take any interval whose start reaches the last end; update the last end

## Encoder notes
Worked-example audit: Exact first Learn interval case contains six slats; sorting by finish time yields the shown order and earliest-finish greedy returns [[1,4],[5,7],[8,9]]. The old image showed a different four-slat example.
