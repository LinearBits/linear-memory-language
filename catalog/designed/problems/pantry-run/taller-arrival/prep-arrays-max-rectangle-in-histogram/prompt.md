# Max rectangle in histogram — memory room

> Historical `taller-arrival` draft. The current [`shorter-arrival` room](../../shorter-arrival/prep-arrays-max-rectangle-in-histogram/prompt.md) corrects the pop direction and contains the local review image. Keep this file only as provenance for the earlier render.

> Hard · Arrays / Arrays · pattern: Monotonic stack · O(n)
> Folder: `problems/pantry-run/taller-arrival/prep-arrays-max-rectangle-in-histogram/` · legacy plate: `memory-scenes/problems/arrays/max-rectangle-in-histogram.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array heights of non-negative bar heights, each bar 1 unit wide, return the area of the largest rectangle that fits inside the histogram.
- **Idea:** Increasing stack of bars; a shorter bar pops and settles rectangles.
- **Recipe:** push indices; on drop pop top, width=i-stack.top-1
- **Equation:** width = i - stack.top - 1
- **Tags:** array, stack · **Shared code:** dequeue, enqueue, running-best, window-slide, mono-stack

## The turn (five words)
**each pop settles its rectangle**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-arrays-max-rectangle-in-histogram",
  "setting": "pantry-run",
  "kit": "taller-arrival",
  "settingLine": "Long bakery pantry, bin run along the wall, a height lineup of grey figures receding toward the oven light.",
  "anchor": {
    "owner": null,
    "beacon": "taller-arrival",
    "performer": "ness",
    "action": "A monotonic stack exposes the neighboring bars of heights 5 and 6; the height-5 rectangle spans both for area 10.",
    "face": "Arrival: brows up, mouth closed with corners up, chin up, chest forward, mid-stride; the yielding figures lids down, mouth flat, half-turn away."
  },
  "support": [],
  "cast": [
    "ness",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "at the bin run's far end, a flour sack on his shoulder",
    "face": "wince: shoulders up, teeth showing, head turned to the slabs rising from the floor, flinching lean-back"
  },
  "null_marker": null,
  "data": "Six histogram heights [2,1,5,6,2,3]. Bars at indices 2 and 3 support height 5 over width 2, producing maximum area 10.",
  "modifiers": [],
  "props": [
    {
      "id": "high-water-peg",
      "where": "the sliding peg on the wall post beside the run, at the height of the largest slab settled so far"
    }
  ],
  "turn": "each pop settles its rectangle",
  "oddity": "Behind each figure stepping aside the floor rises into a solid slab exactly its height, reaching back to the last standing figure, setting like plaster.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Hard warm oven light from the deep end, long shadows of the yielding figures, flour dust in the air, slabs mid-rise.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n)"
  },
  "trap": "For every bar expand left and right to find its width: the quadratic sweep.",
  "probe": {
    "room": "the bakery pantry with a row of grey figures by height",
    "who": "a teen detective striding in shorter than the near figures, taller ones stepping aside (Ness, as cast)",
    "impossible": "solid slabs rising from the floor behind each figure that steps aside, each exactly that figure's height",
    "means": "increasing stack of indices; when a shorter bar arrives pop while taller; width = i - stack.top - 1 (or i if empty); best = max(best, height*width)"
  },
  "notes": "Monotonic stack: taller-arrival fires alone and anchors, staged on the height lineup in the pantry. Variant flagged: the stack is increasing, so the arriving bar is shorter and the taller figures at the exposed end yield, the mirror of the next-greater staging; the beacon's meaning (pop until order is restored) is unchanged. Ness cast so the lineup's near figures out-top her. The sentinel height 0 at the end is not drawn (no sentinel at a run's end). State beacon keeps its face; the yielding figures carry posture only; Link witnesses. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`taller-arrival`](../../../../assets/beacons/taller-arrival/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — deep red, 3 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_376 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Long bakery pantry, bin run along the wall, a height lineup of grey figures receding toward the oven light.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:taller-arrival performed by NESS] canonical Tya, Dex and Ness in a receding height-ordered row, exact face, hair, costume and palette; canonical H strides in at the near end while shorter lineup members step a half-pace aside; no generic figure or repeated identity — A monotonic stack exposes the neighboring bars of heights 5 and 6; the height-5 rectangle spans both for area 10.; Arrival: brows up, mouth closed with corners up, chin up, chest forward, mid-stride; the yielding figures lids down, mouth flat, half-turn away.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — at the bin run's far end, a flour sack on his shoulder; wince: shoulders up, teeth showing, head turned to the slabs rising from the floor, flinching lean-back

[MODIFIERS] high-water-peg: the sliding peg on the wall post beside the run, at the height of the largest slab settled so far

[DATA] Six histogram heights [2,1,5,6,2,3]. Bars at indices 2 and 3 support height 5 over width 2, producing maximum area 10.

[ODDITY] Behind each figure stepping aside the floor rises into a solid slab exactly its height, reaching back to the last standing figure, setting like plaster.

[TONE] comic chaos, theatrical: Hard warm oven light from the deep end, long shadows of the yielding figures, flour dust in the air, slabs mid-rise. Only LINK reacts; every other character holds their calm working expression.

[RUG] deep red rug with 3 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (For every bar expand left and right to find its width: the quadratic sweep.)
```

## Recall probe (§15)
1. **Which room?** the bakery pantry with a row of grey figures by height
2. **Who is in it, doing what?** a teen detective striding in shorter than the near figures, taller ones stepping aside (Ness, as cast)
3. **What is impossible?** solid slabs rising from the floor behind each figure that steps aside, each exactly that figure's height
4. **What does it mean?** increasing stack of indices; when a shorter bar arrives pop while taller; width = i - stack.top - 1 (or i if empty); best = max(best, height*width)

## Encoder notes
Monotonic stack: taller-arrival fires alone and anchors, staged on the height lineup in the pantry. Variant flagged: the stack is increasing, so the arriving bar is shorter and the taller figures at the exposed end yield, the mirror of the next-greater staging; the beacon's meaning (pop until order is restored) is unchanged. Ness cast so the lineup's near figures out-top her. The sentinel height 0 at the end is not drawn (no sentinel at a run's end). State beacon keeps its face; the yielding figures carry posture only; Link witnesses. Element count 6.
