# 3Sum — memory room

> Medium · Sorting / Foundation · pattern: Sort + Two Pointers · O(n²)
> Folder: `problems/pantry-run/long-arms/three-sum-core/` · legacy plate: `memory-scenes/problems/sorting/three-sum-core.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an integer array nums, return every distinct triplet [a, b, c] of values taken from three different positions with a + b + c = 0, in any order (an empty list when there is none).
- **Idea:** Sort, then fix `nums[i]`, use two pointers `l=i+1, r=n-1` for the remaining pair.
- **Recipe:** Sort, fix each distinct `nums[i]`, and move two pointers toward the target; record each zero-sum triplet and skip duplicate values.
- **Equation:** l = i + 1
- **Tags:** sorting · **Shared code:** —

## The turn (five words)
**Sorted, two hands converge inward.**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "three-sum-core",
  "setting": "pantry-run",
  "kit": "long-arms",
  "settingLine": "Greenhouse potting room: one long run of shallow bins along the glass wall, a scrubbed stone bench.",
  "anchor": {
    "owner": null,
    "beacon": "long-arms",
    "performer": "ness",
    "action": "Ness fixes the -1 at index 1, holds pointers on the -1 at index 2 and 2 at index 5, and records both distinct zero-sum triplets.",
    "face": "Stretched concentration — brows raised, lips pressed, head turned to the hand about to move, the other hand anchored, weight square."
  },
  "support": [],
  "cast": [
    "ness",
    "bruno"
  ],
  "witness": {
    "human": "bruno",
    "doing": "planted one pace inside the room at the bench's end, a seed tray held level in both hands",
    "face": "Protective frown — brows down, mouth pressed tight, stance widened, weight dropped, chest turned to the scale hanging in the air"
  },
  "null_marker": null,
  "data": "Sorted working array [-4,-1,-1,0,1,2] with target 0. Fix the first -1, then pointers at the second -1 and 2 form [-1,-1,2]; the other unique result is [-1,0,1].",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the stones lying in the bins graded smallest to largest along the whole run, no hand on the order"
    },
    {
      "name": "duplicate detection",
      "where": "the two unmistakably identical twin stones sitting side by side in the run"
    }
  ],
  "props": [
    {
      "id": "skipped-lid",
      "where": "one bin's lid left down as her hand steps past the twin stone — the same stone is never fixed twice"
    },
    {
      "id": "output-bench",
      "where": "the scrubbed stone bench where each balanced triple is laid out together"
    }
  ],
  "turn": "Sorted, two hands converge inward.",
  "oddity": "A pan scale hangs in the air between her stretched hands and swings itself level the instant the third stone joins the pair.",
  "tone": {
    "register": "steady craft",
    "intensity": "medium",
    "light": "Even warm daylight through the glasshouse wall, sleeves rolled, dust settling along the bin run.",
    "deepSource": false
  },
  "climb": {
    "complexity": "O(n^2)"
  },
  "trap": "Three nested loops over every triple — the O(n³) scan the sort makes unnecessary.",
  "probe": {
    "room": "the greenhouse potting run of graded stones with a stone bench beside it",
    "who": "a teen reaching from the second-bin -1 stone to the far-right 2 stone while the other -1 stays fixed",
    "impossible": "a pan scale hanging in the air between her hands, swinging level by itself",
    "means": "sort, fix one stone, then walk two hands inward from the ends, skipping twins"
  },
  "notes": "Reference approach: sort, fix nums[i], converge two pointers over the remaining run. Converging pointers on one sequence select long-arms (§3.2 selector, not two-windows, and no string is involved so no Buffer). Sorting and the duplicate skip ride as modifiers with the skipped-lid prop. long-arms is not a state beacon, but the scale hangs between her hands rather than against them, so the reaction goes to a cast witness (§8a rule 2); Ness is cast for her lean frame and stars no neighbour, Bruno for a defensive reaction family distinct from the previous room's. Catalog gives no complexity, so the climb is the reference's own worst case. Element count 5."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor beacon: [`long-arms`](../../../../assets/beacons/long-arms/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [BRUNO](../../../../memory-language/characters/bruno/bruno.md)
- Prop: [`skipped-lid`](../../../../assets/props/skipped-lid/prompt.md) — continue / a conditional skip inside the loop
- Prop: [`output-bench`](../../../../assets/props/output-bench/prompt.md) — a result collection built up, vs in-place editing
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(n²)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_403 words after the style block, budget 415 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE], deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Greenhouse potting room: one long run of shallow bins along the glass wall, a scrubbed stone bench.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:long-arms performed by NESS] arms at least three times canon length, elbows locked, horizontal at shoulder height, sleeves stretched to match, one hand flat on each end object; torso and legs canon; span wider than the figure is tall — Ness fixes the -1 at index 1, holds pointers on the -1 at index 2 and 2 at index 5, and records both distinct zero-sum triplets.; Stretched concentration — brows raised, lips pressed.

[WITNESS:BRUNO] Bruno — bald muscular man, full beard, black tee printed "UNO"; the biggest frame; stop-motion puppet chibi proportions. — planted one pace inside the room at the bench's end, a seed tray held level in both hands; Protective frown — brows down, mouth pressed tight.

[MODIFIERS] sorting: the stones lying in the bins graded smallest to largest along the whole run, no hand on the order · duplicate detection: the two unmistakably identical twin stones sitting side by side in the run · skipped-lid: one bin's lid left down as her hand steps past the twin stone — the same stone is never fixed twice · output-bench: the scrubbed stone bench where each balanced triple is laid out together

[DATA] Sorted working array [-4,-1,-1,0,1,2] with target 0. Fix the first -1, then pointers at the second -1 and 2 form [-1,-1,2]; the other unique result is [-1,0,1].

[ODDITY] A pan scale hangs in the air between her stretched hands and swings itself level the instant the third stone joins the pair.

[TONE] steady craft, medium: Even warm daylight through the glasshouse wall, sleeves rolled, dust settling along the bin run. Only BRUNO reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of a square spiral of flights, each side as long as the first flight (O(n²)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Three nested loops over every triple — the O(n³) scan the sort makes unnecessary.)
```

## Recall probe (§15)
1. **Which room?** the greenhouse potting run of graded stones with a stone bench beside it
2. **Who is in it, doing what?** a teen reaching from the second-bin -1 stone to the far-right 2 stone while the other -1 stays fixed
3. **What is impossible?** a pan scale hanging in the air between her hands, swinging level by itself
4. **What does it mean?** sort, fix one stone, then walk two hands inward from the ends, skipping twins

## Encoder notes
Reference approach: sort, fix nums[i], converge two pointers over the remaining run. Converging pointers on one sequence select long-arms (§3.2 selector, not two-windows, and no string is involved so no Buffer). Sorting and the duplicate skip ride as modifiers with the skipped-lid prop. long-arms is not a state beacon, but the scale hangs between her hands rather than against them, so the reaction goes to a cast witness (§8a rule 2); Ness is cast for her lean frame and stars no neighbour, Bruno for a defensive reaction family distinct from the previous room's. Catalog gives no complexity, so the climb is the reference's own worst case. Element count 5.
