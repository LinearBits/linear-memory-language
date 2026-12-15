# Floyd City of Blinding Lights — memory room

> Medium · Graphs / Reference problems · pattern: Floyd-Warshall all-pairs shortest paths · O(n³)
> Folder: `problems/tiled-floor/big-head/imp-4-floyd-city-of-blinding-lights/` · legacy plate: `memory-scenes/problems/graphs/imp-4-floyd-city-of-blinding-lights.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given n cities numbered 0 to n − 1, a list of one-way roads [u, v, w] with w ≥ 1, and a list of queries [x, y], return for each query the length of the shortest route from x to y, or −1 if y cannot be reached from x. A city is 0 away from itself, and when a pair has several roads the cheapest one counts.
- **Idea:** dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) for all k.
- **Recipe:** Floyd-Warshall all-pairs shortest paths; dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) for all k
- **Equation:** dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j])
- **Tags:** graph, dynamic-programming, floyd-warshall · **Shared code:** visited-mark

## The turn (five words)
**One middleman shortens every pair**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-4-floyd-city-of-blinding-lights",
  "setting": "tiled-floor",
  "kit": "big-head",
  "settingLine": "Map-hall with a tiled road ledger, a high clerestory window and plain skirting.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": "tya",
    "action": "Pointing to the highlighted road ledger entries 0→1, 1→2, and 2→3 that combine into the shortest 0→3 query.",
    "face": "Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted toward the earlier piles, finger resting on one."
  },
  "support": [],
  "cast": [
    "tya",
    "h"
  ],
  "witness": {
    "human": "h",
    "doing": "one pace in on the side wall at the plate's near edge, a rolled city map under his arm",
    "face": "Measured double-take — brows up, mouth closed, head and chest turned to the glowing route sum, weight back on the heels"
  },
  "null_marker": null,
  "data": "Published four-city example: six directed roads 0→1:3, 1→2:2, 2→3:4, 0→2:8, 1→3:12, and 3→0:5. Highlight 0→1→2→3; 3+2+4=9, so dist[0][3]=9.",
  "modifiers": [],
  "props": [
    {
      "id": "checker-chip-state",
      "where": "each road ledger tile carries one directed city pair and its weight"
    }
  ],
  "turn": "One middleman shortens every pair",
  "oddity": "Only the three ledger entries on the shortest route glow, and their weights assemble into the 0→3 result tile.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash from the clerestory, sleeves rolled, the checker floor evenly lit, faint chalk dust.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n³)"
  },
  "trap": "Run a fresh shortest-path search from every city in turn, when one triple loop over an intermediate already answers every pair.",
  "probe": {
    "room": "the checker-floored map hall with a six-entry road ledger",
    "who": "a small girl pointing to three glowing road entries",
    "impossible": "the highlighted road weights assemble into the 0→3 result tile",
    "means": "dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) — every pair rebuilt from earlier answers, one intermediate at a time"
  },
  "notes": "Exactly one anchor-grade rule fires: dynamic programming over the distance matrix, so big-head anchors (§3.2's own guard — a tile whose new value is built from earlier answered tiles is the big head on the tiled floor, not tile-march). Lamp-carrier does NOT fire: no priority queue, no settle-nearest. Tya cast because a big head reads fastest on the smallest frame; H witnesses on his appraisal reaction. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`tiled-floor`](../../../../assets/settings/tiled-floor/prompt.md) — Tiled floor room
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [H](../../../../memory-language/characters/h/h.md)
- Prop: [`checker-chip-state`](../../../../assets/props/checker-chip-state/prompt.md) — a grid position stored as a value
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_365 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Map-hall with a tiled road ledger, a high clerestory window and plain skirting.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:big-head performed by TYA] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Pointing to the highlighted road ledger entries 0→1, 1→2, and 2→3 that combine into the shortest 0→3 query.; Calm already-know-it: brows level, lids half-lowered, small closed smile, head tilted toward the earlier piles, finger resting on one.

[WITNESS:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human. — one pace in on the side wall at the plate's near edge, a rolled city map under his arm; Measured double-take — brows up, mouth closed, head and chest turned to the glowing route sum, weight back on the heels

[MODIFIERS] checker-chip-state: each road ledger tile carries one directed city pair and its weight

[DATA] Published four-city example: six directed roads 0→1:3, 1→2:2, 2→3:4, 0→2:8, 1→3:12, and 3→0:5. Highlight 0→1→2→3; 3+2+4=9, so dist[0][3]=9.

[ODDITY] Only the three ledger entries on the shortest route glow, and their weights assemble into the 0→3 result tile.

[TONE] steady craft, medium: Warm even wash from the clerestory, sleeves rolled, the checker floor evenly lit, faint chalk dust. Only H reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Run a fresh shortest-path search from every city in turn, when one triple loop over an intermediate already answers every pair.)
```

## Recall probe (§15)
1. **Which room?** the checker-floored map hall with a six-entry road ledger
2. **Who is in it, doing what?** a small girl pointing to three glowing road entries
3. **What is impossible?** the highlighted road weights assemble into the 0→3 result tile
4. **What does it mean?** dist[i][j] = min(dist[i][j], dist[i][k] + dist[k][j]) — every pair rebuilt from earlier answers, one intermediate at a time

## Encoder notes
Exactly one anchor-grade rule fires: dynamic programming over the distance matrix, so big-head anchors (§3.2's own guard — a tile whose new value is built from earlier answered tiles is the big head on the tiled floor, not tile-march). Lamp-carrier does NOT fire: no priority queue, no settle-nearest. Tya cast because a big head reads fastest on the smallest frame; H witnesses on his appraisal reaction. Element count 6.
