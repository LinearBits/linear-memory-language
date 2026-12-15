# Maximum Number of Visible Points — memory room

> Medium · Math / Math · pattern: Sort + Sliding Window (atan2) · O(n log n)
> Folder: `problems/pantry-run/sliding-window/prep-math-maximum-number-of-visible-points/` · legacy plate: `memory-scenes/problems/math/visible-points.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given integer points, an integer angle (0 ≤ angle < 360) and your location, return the maximum number of points you can see at once through a field of view angle degrees wide that you may turn to face any direction; points on its edges count, and points at your location are always visible.
- **Idea:** Separate coincident points, sort polar angles, duplicate them at +360 degrees, and slide a viewing window capped at the n original directions.
- **Recipe:** separate coincident points; sort atan2 angles, duplicate at +360°, then slide a window capped at n original angles
- **Tags:** math, sorting · **Shared code:** sort-call, running-best

## The turn (five words)
**Duplicate the circle, slide once.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-math-maximum-number-of-visible-points",
  "setting": "pantry-run",
  "kit": "sliding-window",
  "settingLine": "A map-observation room has one coordinate grid and a brass rotating viewing frame.",
  "anchor": {
    "owner": null,
    "beacon": "sliding-window",
    "performer": "tya",
    "action": "A girl turns the viewing frame over a 90-degree wedge containing all three red points.",
    "face": "Leading-edge focus: brows level, eyes locked on the frame's leading edge, small closed-mouth smile, leaning in, a hand on each upright.",
    "beacon_note": null
  },
  "support": [],
  "cast": [
    "tya",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "mid-depth beside the run, one hand flat on the brass post, chest turned to the seam under the frame",
    "face": "Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, head turned to the run closing into a ring"
  },
  "null_marker": null,
  "data": "Location (1,1), angle 90°, input points (2,1),(2,2),(3,3), visible=3.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the angle-cards already graded by lean along the curved run, handed over in order"
    }
  ],
  "props": [],
  "turn": "Duplicate the circle, slide once.",
  "oddity": "The run closes into a ring beneath her frame: the last card's lean continues into the first, and the frame crosses the seam unbroken.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Warm even wash raking from beside the doorway across the curved run, sky-dust motes above the post.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n log n)"
  },
  "trap": "Comparing every pair of points against every other bearing — one sort and one window pass already finds the widest arc.",
  "probe": {
    "room": "the observation room with a coordinate grid and viewing frame",
    "who": "a small girl with both hands on a window frame spanning four bins",
    "impossible": "one rotating field-of-view wedge catching all three separate points",
    "means": "sort the bearings, append each plus 360, slide a window of the view angle, keep the widest count and add the points at the location"
  },
  "notes": "Published Example 1 returns 3 for location (1,1), angle 90°, and the three exact listed points. The prior scene had no checkable coordinates."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`sliding-window`](../../../../assets/beacons/sliding-window/prompt.md) performed by [TYA](../../../../memory-language/characters/tya/tya.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n log n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_351 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A map-observation room has one coordinate grid and a brass rotating viewing frame.

[CAST:TYA] Tya — small girl, high ponytail, pink hoodie open over a tee printed with a single letter T; round face, big dark eyes; the smallest frame; stop-motion puppet chibi proportions.

[BEACON:sliding-window performed by TYA] a glassless rectangular wooden frame as tall as a letter tile, spanning three to five tiles, standing upright on the tile rail; one hand flat on each upright — A girl turns the viewing frame over a 90-degree wedge containing all three red points.; Leading-edge focus: brows level, eyes locked on the frame's leading edge, small closed-mouth smile, leaning in, a hand on each upright.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — mid-depth beside the run, one hand flat on the brass post, chest turned to the seam under the frame; Protective frown: brows down, mouth pressed tight, stance widened, weight dropped, head turned to the run closing into a ring

[MODIFIERS] sorting: the angle-cards already graded by lean along the curved run, handed over in order

[DATA] Location (1,1), angle 90°, input points (2,1),(2,2),(3,3), visible=3.

[ODDITY] The run closes into a ring beneath her frame: the last card's lean continues into the first, and the frame crosses the seam unbroken.

[TONE] steady craft, medium: Warm even wash raking from beside the doorway across the curved run, sky-dust motes above the post. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one long diagonal run with a short switchback at each landing (O(n log n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Comparing every pair of points against every other bearing — one sort and one window pass already finds the widest arc.)
```

## Recall probe (§15)
1. **Which room?** the observation room with a coordinate grid and viewing frame
2. **Who is in it, doing what?** a small girl with both hands on a window frame spanning four bins
3. **What is impossible?** one rotating field-of-view wedge catching all three separate points
4. **What does it mean?** sort the bearings, append each plus 360, slide a window of the view angle, keep the widest count and add the points at the location

## Encoder notes
Published Example 1 returns 3 for location (1,1), angle 90°, and the three exact listed points. The prior scene had no checkable coordinates.
