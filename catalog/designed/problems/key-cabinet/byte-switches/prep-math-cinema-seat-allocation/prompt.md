# Cinema Seat Allocation — memory room

> Medium · Math / Math · pattern: Bitmask per Row · O(reservations)
> Folder: `problems/key-cabinet/byte-switches/prep-math-cinema-seat-allocation/` · legacy plate: `memory-scenes/problems/math/cinema-seat-allocation.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** A cinema has n rows of ten seats numbered 1–10, with aisles after seats 3 and 7. Given n and the reserved seats as [row, seat] pairs, return the maximum number of four-person families that can be seated in four free adjacent seats of one row, where an aisle may only split a family two and two (so the usable blocks are 2–5, 4–7 and 6–9).
- **Idea:** Represent each reserved row as a seat bitmask; test the left, middle, and right four-seat blocks, starting from two families per untouched row.
- **Recipe:** start with two families per untouched row; for each reserved-row bitmask, count free left and right blocks, or the middle block if neither outer block fits
- **Tags:** math, bitmask · **Shared code:** —

## The turn (five words)
**left and right free: two**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-cinema-seat-allocation",
  "setting": "key-cabinet",
  "kit": "byte-switches",
  "settingLine": "A cinema planning desk holds three row decision cards before theater seating.",
  "anchor": {
    "owner": null,
    "beacon": "byte-switches",
    "performer": "ness",
    "action": "A child points to the first reserved-row card while the family counts add to four.",
    "face": "Startled recoil: brows up, mouth open, head pulled back, free hand splayed, eyes on the tickets curling into her palm."
  },
  "support": [
    {
      "owner": null,
      "beacon": "null-doorway",
      "performer": "leo",
      "doing": "standing at the middle four-seat block, a family's ticket withdrawn and held against his chest",
      "face": "Invalidity recoil: brows up, lids wide, mouth pulled tight, head pulled back, weight back off the doorway line."
    }
  ],
  "cast": [
    "ness",
    "leo"
  ],
  "witness": null,
  "null_marker": "Mr. Null fills a free-standing open doorway at the row's far end, on the straight line of drained seat tiles running back from the blocked middle block.",
  "data": "n=3; reserved seats by row [2,3,8], [6], [1,10]; families 1+1+2=4.",
  "modifiers": [],
  "props": [],
  "turn": "left and right free: two",
  "oddity": "Her finger clears the left four levers and the right four snap up untouched, two paper tickets curling out of the board's seam into her palm.",
  "tone": {
    "register": "warm triumph",
    "intensity": "medium",
    "light": "Golden late-afternoon light through a projection port, dust motes crossing the lever board, chins lifted.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(reservations)"
  },
  "trap": "Build all n rows of ten seats and scan them — n runs to a billion and the reservations are a handful.",
  "probe": {
    "room": "the cinema planning desk with three row cards",
    "who": "a teen detective with her finger on one seat lever, a boy backing off a blocked block",
    "impossible": "each reserved-row card converting exactly into the allowed family count",
    "means": "keep only reserved rows in a map, one bit per seat; every untouched row is two families; per reserved row test left, middle, right blocks"
  },
  "notes": "The generated learner brief previously hid exact reserved pairs. The source label and brief now show all six pairs, matching these row cards."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`key-cabinet`](../../../../assets/settings/key-cabinet/prompt.md) — Entry-hall key cabinet
- Anchor beacon: [`byte-switches`](../../../../assets/beacons/byte-switches/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Support beacon: [`null-doorway`](../../../../assets/beacons/null-doorway/prompt.md) performed by [LEO](../../../../memory-language/characters/leo/leo.md)
- Marker: [MR. NULL](../../../../memory-language/characters/mr-null/mr-null.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_407 words after the style block, budget 490. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A cinema planning desk holds three row decision cards before theater seating.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:byte-switches performed by NESS] exactly eight identical hand-sized toggle levers in one horizontal row at shoulder height on a plain wall, some up, some down; one finger on one — A child points to the first reserved-row card while the family counts add to four.; Startled recoil: brows up, mouth open, head pulled back, free hand splayed, eyes on the tickets curling into her palm.

[CAST:LEO] Leo — eight-year-old boy, huge round glasses, olive jacket, oversized boots; small frame; stop-motion puppet chibi proportions.

[BEACON:null-doorway performed by LEO] an open door frame standing on one straight line of drained, patternless tiles from the candidate tile; Mr. Null (block (a)) filling it; no other static anywhere — standing at the middle four-seat block, a family's ticket withdrawn and held against his chest; Invalidity recoil: brows up, lids wide, mouth pulled tight, head pulled back, weight back off the doorway line.

[NULL] Mr. Null — a child-sized, child-shaped flat cut-out silhouette standing upright, hard-edged, zero shading, filled edge to edge with coarse high-contrast black-and-white TV static; two small blank white square eyes; no mouth, no hand detail, no shadow of his own; a plain pale wall behind him. — Mr. Null fills a free-standing open doorway at the row's far end, on the straight line of drained seat tiles running back from the blocked middle block.

[DATA] n=3; reserved seats by row [2,3,8], [6], [1,10]; families 1+1+2=4.

[ODDITY] Her finger clears the left four levers and the right four snap up untouched, two paper tickets curling out of the board's seam into her palm.

[TONE] warm triumph, medium: Golden late-afternoon light through a projection port, dust motes crossing the lever board, chins lifted.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Build all n rows of ten seats and scan them — n runs to a billion and the reservations are a handful.)
```

## Recall probe (§15)
1. **Which room?** the cinema planning desk with three row cards
2. **Who is in it, doing what?** a teen detective with her finger on one seat lever, a boy backing off a blocked block
3. **What is impossible?** each reserved-row card converting exactly into the allowed family count
4. **What does it mean?** keep only reserved rows in a map, one bit per seat; every untouched row is two families; per reserved row test left, middle, right blocks

## Encoder notes
The generated learner brief previously hid exact reserved pairs. The source label and brief now show all six pairs, matching these row cards.
