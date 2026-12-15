# Longest Increasing Path in a Matrix — memory room

> Hard · Matrices / Matrices · pattern: DFS + Memoization · O(m·n)
> Folder: `problems/partition-maze/big-head/prep-matrices-longest-increasing-path-in-a-matrix/` · legacy plate: `memory-scenes/problems/matrices/longest-increasing-path-in-a-matrix.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an m × n integer matrix, return the length of the longest strictly increasing path in it, where each step moves to an adjacent cell up, down, left or right (diagonal moves and wrapping around the border are not allowed).
- **Idea:** Treat larger neighboring cells as outgoing edges; memoized DFS labels each cell with the longest increasing path beginning there.
- **Recipe:** run memoized DFS from every cell, following only strictly larger neighbors; take the largest cached path length
- **Tags:** grid, dfs · **Shared code:** guard-empty, dequeue, enqueue, grid-dims, in-bounds, grid-dirs

## The turn (five words)
**Known answers stop the walk.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-matrices-longest-increasing-path-in-a-matrix",
  "setting": "partition-maze",
  "kit": "big-head",
  "settingLine": "Partition maze with the same length-four path shown from a second spatial angle.",
  "anchor": {
    "owner": null,
    "beacon": "big-head",
    "performer": null,
    "action": "Follow increasing neighbors only and cache a solved cell length.",
    "face": "Focused on the active worked-example state, with hands and gaze directed toward the next verified step."
  },
  "support": [],
  "cast": [
    "leo",
    "ness"
  ],
  "witness": null,
  "null_marker": null,
  "data": "Rows are 9 9 4 / 6 6 8 / 2 1 1. The increasing route is 1(2,1),2(2,0),6(1,0),9(0,0).",
  "modifiers": [],
  "props": [],
  "turn": "Known answers stop the walk.",
  "oddity": "The final route and length stay fixed as the room framing expands.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Warm room light with the input, active state, and output legible at thumbnail scale.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(m·n)"
  },
  "trap": "Start a fresh walk from every cell and re-derive each path — exponential work for answers already notched on the plates.",
  "probe": {
    "room": "Partition maze with the same length-four path shown from a second spatial angle.",
    "who": "Follow increasing neighbors only and cache a solved cell length.",
    "impossible": "The final route and length stay fixed as the room framing expands.",
    "means": "compute each cell’s longest increasing suffix once, then take the maximum"
  },
  "notes": "Worked-example audit: Two earlier drafts with wrong memo labels or a reversed arrow were rejected. The approved views show 1 to 2 to 6 to 9."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`partition-maze`](../../../../assets/settings/partition-maze/prompt.md) — Partition maze
- Anchor beacon: [`big-head`](../../../../assets/beacons/big-head/prompt.md) (furniture)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_219 words after the style block, budget 340. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Partition maze with the same length-four path shown from a second spatial angle.

[BEACON:big-head] choose one: top-down — head 3× chin-to-sole body over a 50%-reduced pencil-thin body; bottom-up — face/chest 50% scale and waist-to-sole 3× waist-to-crown; never combine; canon identity, hands and feet — Follow increasing neighbors only and cache a solved cell length.; Focused on the active worked-example state, with hands and gaze directed toward the next verified step.

[DATA] Rows are 9 9 4 / 6 6 8 / 2 1 1. The increasing route is 1(2,1),2(2,0),6(1,0),9(0,0).

[ODDITY] The final route and length stay fixed as the room framing expands.

[TONE] warm triumph, medium: Warm room light with the input, active state, and output legible at thumbnail scale.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Start a fresh walk from every cell and re-derive each path — exponential work for answers already notched on the plates.)
```

## Recall probe (§15)
1. **Which room?** Partition maze with the same length-four path shown from a second spatial angle.
2. **Who is in it, doing what?** Follow increasing neighbors only and cache a solved cell length.
3. **What is impossible?** The final route and length stay fixed as the room framing expands.
4. **What does it mean?** compute each cell’s longest increasing suffix once, then take the maximum

## Encoder notes
Worked-example audit: Two earlier drafts with wrong memo labels or a reversed arrow were rejected. The approved views show 1 to 2 to 6 to 9.
