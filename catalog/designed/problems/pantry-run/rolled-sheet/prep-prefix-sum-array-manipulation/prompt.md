# Array Manipulation — memory room

> Medium · Prefix Sum / Prefix sum · pattern: Difference Array + Prefix Sum · O(n+m)
> Folder: `problems/pantry-run/rolled-sheet/prep-prefix-sum-array-manipulation/` · legacy plate: `memory-scenes/problems/prefix-sum/array-manipulation.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given n (an array of n zeros, indexed 1..n) and m queries [a, b, k] that each add k to every position from a to b inclusive, return the largest value in the array after all queries are applied.
- **Idea:** Use a **difference array**: for each query `[a,b,k]`, do `diff[a] += k` and `diff[b+1] -= k`.
- **Recipe:** Use a **difference array**: for each query `[a,b,k]`, do `diff[a] += k` and `diff[b+1] -= k`; Prefix sum of the difference array reconstructs the actual values
- **Tags:** prefix-sum, array · **Shared code:** sort-call, running-best

## The turn (five words)
**Mark the ends, sweep once.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "prep-prefix-sum-array-manipulation",
  "setting": "pantry-run",
  "kit": "rolled-sheet",
  "settingLine": "School cloakroom: one long run of identical lidded bins along a tiled wall, a wall post at its far end.",
  "anchor": {
    "owner": null,
    "beacon": "rolled-sheet",
    "performer": "link",
    "action": "Bottom-up Link with a small upper body and three-times-taller lower body holds the rolled clipboard by the three query spans; Bruno watches as Link identifies the 200 peak.",
    "face": "Calm already-know-it — brows level, lids half-lowered, small closed smile, head tilted to the clipboard, never turning toward the bin."
  },
  "support": [],
  "cast": [
    "link",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "standing at the far end of the five-bin run, watching the hovering range cords",
    "face": "Protective frown — brows down, mouth pressed tight, gaze fixed on the newly raised middle bins"
  },
  "null_marker": null,
  "data": "Five 1-indexed bins. Queries [1,2,100], [2,5,100], [3,4,100] span the exact indicated cells; the reconstructed values are [100,200,200,200,100] and max=200.",
  "modifiers": [
    {
      "name": "running total or prefix accumulation",
      "where": "the values 100,200,200,200,100 below five consecutive bins"
    }
  ],
  "props": [
    {
      "id": "high-water-peg",
      "where": "the max=200 plaque below the middle bins"
    }
  ],
  "turn": "Mark the ends, sweep once.",
  "oddity": "Three colored range cords hover unsupported over the bins and deposit 100 at every cell in their exact inclusive span, making the three middle values rise to 200.",
  "tone": {
    "register": "comic chaos",
    "intensity": "theatrical",
    "light": "Bright amber wash on five open bins and the three unsupported colored range cords",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n + m)"
  },
  "trap": "Add k to every index of every query range — the difference array is what collapses that inner loop.",
  "probe": {
    "room": "the school cloakroom's long run of lidded bins",
    "who": "bottom-up Link with very long legs, small head and chest, and a clipboard; Bruno watching",
    "impossible": "three unsupported colored range cords depositing 100 across their exact inclusive spans",
    "means": "add k at the range start and subtract it just past the end, then sweep once, keeping only the running sum and its max"
  },
  "notes": "Worked-example audit: The first public judge case has n=5 and queries [1,2,100], [2,5,100], [3,4,100], output 200. Their exact final values are [100,200,200,200,100]. The earlier four-bin +3 scene and rejected cue were wrong; the new cue shows bottom-up Link at roughly 3:1 lower-to-upper height."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`rolled-sheet`](../../../../assets/beacons/rolled-sheet/prompt.md) performed by [LINK](../../../../memory-language/characters/link/link.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`high-water-peg`](../../../../assets/props/high-water-peg/prompt.md) — best-so-far / running max or min, updated inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_368 words after the style block, budget 415. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] School cloakroom: one long run of identical lidded bins along a tiled wall, a wall post at its far end.

[CAST:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions.

[BEACON:rolled-sheet performed by LINK] bottom-up face/chest at 50% scale, waist-to-sole 3× waist-to-crown; compact-upper-sized clipboard with one sheet/two marks; torn blank pages at the boot; no retained table — Bottom-up Link with a small upper body and three-times-taller lower body holds the rolled clipboard by the three query spans; Bruno watches as Link identifies the 200 peak.; Calm already-know-it — brows level, lids half-lowered, small closed smile, head tilted to the clipboard, never turning toward the bin.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — standing at the far end of the five-bin run, watching the hovering range cords; Protective frown — brows down, mouth pressed tight, gaze fixed on the newly raised middle bins

[MODIFIERS] running total or prefix accumulation: the values 100,200,200,200,100 below five consecutive bins · high-water-peg: the max=200 plaque below the middle bins

[DATA] Five 1-indexed bins. Queries [1,2,100], [2,5,100], [3,4,100] span the exact indicated cells; the reconstructed values are [100,200,200,200,100] and max=200.

[ODDITY] Three colored range cords hover unsupported over the bins and deposit 100 at every cell in their exact inclusive span, making the three middle values rise to 200.

[TONE] comic chaos, theatrical: Bright amber wash on five open bins and the three unsupported colored range cords. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of one straight diagonal run of evenly spaced garden steps (O(n)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Add k to every index of every query range — the difference array is what collapses that inner loop.)
```

## Recall probe (§15)
1. **Which room?** the school cloakroom's long run of lidded bins
2. **Who is in it, doing what?** bottom-up Link with very long legs, small head and chest, and a clipboard; Bruno watching
3. **What is impossible?** three unsupported colored range cords depositing 100 across their exact inclusive spans
4. **What does it mean?** add k at the range start and subtract it just past the end, then sweep once, keeping only the running sum and its max

## Encoder notes
Worked-example audit: The first public judge case has n=5 and queries [1,2,100], [2,5,100], [3,4,100], output 200. Their exact final values are [100,200,200,200,100]. The earlier four-bin +3 scene and rejected cue were wrong; the new cue shows bottom-up Link at roughly 3:1 lower-to-upper height.
