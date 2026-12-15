# Combination Sum II — memory room

> Medium · Backtracking / Reference problems · pattern: Combination sum without reuse, skip duplicates · O(n * 2^n)
> Folder: `problems/pantry-run/badger/imp-29-combination-sum-ii/` · legacy plate: `memory-scenes/problems/backtracking/combination-sum-ii.webp` (v1.x render — reference only, regenerate to this spec)
> Drop renders here: `room.png` (hero plate), `room-thumb.png`, `variants/*.png`.

## The problem, in one breath
- **Ask:** Given an array candidates of positive integers (values may repeat) and a positive integer target, return every distinct combination of candidates that sums to target, using each array element at most once and listing each combination once, in any order.
- **Idea:** Sort; pick distinct items left-to-right; prune when target < a[i].
- **Recipe:** Combination sum without reuse, skip duplicates; Sort; pick distinct items left-to-right; prune when target < a[i]
- **Tags:** backtracking, array · **Shared code:** dequeue, sort-call, path-snapshot

## The turn (five words)
**sorted, skip twins, stop early**

## Room spec (grammar legacy; historical channels — review before a current render)
```json
{
  "id": "imp-29-combination-sum-ii",
  "setting": "pantry-run",
  "kit": "badger",
  "settingLine": "Pantry: a sloping cellar shelf of graded bins, a wall scale at its end, a fork-riddled tunnel below.",
  "anchor": {
    "owner": "badger",
    "beacon": null,
    "performer": null,
    "action": "Tunneling past the second bin's fork, pickaxe mid-swing into the next, the tunnel ahead open, baskets of jars unheld at finished ends.",
    "face": "determination: brows down and in, lids narrowed, lower lip over set jaw, head low, shoulders forward, weight on the front paw"
  },
  "support": [
    {
      "owner": null,
      "beacon": "barrier",
      "performer": "ness",
      "doing": "lowering a striped sawhorse across a duplicate fork beside the second one-pebble jar; an open unique fork remains",
      "face": "firm refusal: brows level, mouth closed and firm, chin down, one hand lowering the bar, body already turning away"
    }
  ],
  "cast": [
    "ness",
    "link"
  ],
  "witness": {
    "human": "link",
    "doing": "one pace in on the side wall at the plate's near edge, flinching back from the fork sealing itself shut",
    "face": "wince: shoulders up, teeth showing, head turned to the sealing fork, flinching lean-back, weight off the front foot"
  },
  "null_marker": null,
  "data": "Seven candidate jars in input order 10,1,2,7,6,1,5; target 8. Unique answers [1,1,6], [1,2,5], [1,7], [2,6]. The two 1 jars are distinct inputs, while duplicate result branches are skipped.",
  "modifiers": [
    {
      "name": "sorting",
      "where": "the bins already stand graded by pebble count along the sloping shelf — the order is handed over, nobody sorts"
    },
    {
      "name": "duplicate detection",
      "where": "the two identical one-pebble jars standing side by side in the graded run"
    }
  ],
  "props": [
    {
      "id": "open-lids-behind",
      "where": "bins behind Badger's current fork have their lids flipped up — indices already spent"
    },
    {
      "id": "skipped-lid",
      "where": "exactly one bin left lidded between the opened ones: the second twin, skipped so the same combination is not built twice"
    }
  ],
  "turn": "sorted, skip twins, stop early",
  "oddity": "The jars in the bins ahead swell as Badger's tunnel advances; the first jar too heavy for the scale seals its own fork shut.",
  "tone": {
    "register": "quiet suspense",
    "intensity": "medium",
    "light": "one pool of lamplight over the wall scale, the graded shelf in long shadow, held-breath air, no draught",
    "deepSource": true
  },
  "climb": {
    "complexity": "O(m * 2^n)"
  },
  "trap": "Building every subset and filtering those that sum to the target — sorting first lets the row be cut and the duplicate branches skipped.",
  "probe": {
    "room": "the cellar pantry with graded bins and a wall scale",
    "who": "a miner badger tunneling under the bins, a teen detective lowering a striped bar across one fork, a goggled boy wincing",
    "impossible": "jars swelling as the dig advances until one too heavy for the scale seals its own fork",
    "means": "sort, walk the bins from the current index while the value still fits the remaining target, skip a value equal to its predecessor at the same depth, recurse with target minus the value"
  },
  "notes": "Rules fired: Badger (DFS drives the enumeration loop) and barrier (the while-guard cuts the row before descending). Loop-beats-prep fired: pruning outranks nothing, so Badger anchors and the barrier is support even though barrier sits on the paradigm rung. The duplicate skip is the skipped-lid prop plus the duplicate-detection modifier; sorting rides as the graded run. target<0 is unreachable under the guard, so no sad return. Ness keeps the barrier's state face and therefore cannot witness; Link is the beacon-free witness. Element count 6."
}
```

## Assets this room uses (unified — quote them, never redesign them)
- Setting: [`pantry-run`](../../../../assets/settings/pantry-run/prompt.md) — Pantry / locker wall / shoe-cubby wall
- Anchor owner: [BADGER](../../../../memory-language/characters/badger/badger.md)
- Support beacon: [`barrier`](../../../../assets/beacons/barrier/prompt.md) performed by [NESS](../../../../memory-language/characters/ness/ness.md)
- Witness: [LINK](../../../../memory-language/characters/link/link.md)
- Prop: [`open-lids-behind`](../../../../assets/props/open-lids-behind/prompt.md) — the processed prefix of the array
- Prop: [`skipped-lid`](../../../../assets/props/skipped-lid/prompt.md) — continue / a conditional skip inside the loop
- Rug: [`difficulty-rug`](../../../../assets/channels/difficulty-rug/prompt.md) — warm amber, 2 stripes
- Historical climb: [`climb-picture`](../../../../assets/channels/climb-picture/prompt.md) — O(2ⁿ)
- Trap door: [`trap-door`](../../../../assets/channels/trap-door/prompt.md)
- Trap inhabitant: [DESTINY](../../../../memory-language/characters/destiny/destiny.md)

## Render prompt — paste-ready (§12 order)

_489 words after the style block, budget 490 · faces compressed to their tell. The untrimmed wording is in the room spec above._

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9. No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] Pantry: a sloping cellar shelf of graded bins, a wall scale at its end, a fork-riddled tunnel below.

[OWNER:BADGER] Badger the miner — stocky badger, black-and-white striped face, yellow hard hat with a round headlamp, brown canvas overalls over grey fur, short pickaxe, small paws, big flat feet; stop-motion puppet chibi proportions; no other light on him. — Tunneling past the second bin's fork, pickaxe mid-swing into the next, the tunnel ahead open, baskets of jars unheld at finished ends.; determination: brows down and in.

[CAST:NESS] Ness — teen detective, long dark curls, black jacket, gold badge on the lapel; lean frame; stop-motion puppet chibi proportions.

[BEACON:barrier performed by NESS] a striped bar or sawhorse across one branch mouth at floor level at a fork, an open sibling branch beside it, dark unmarked ground beyond — lowering a striped sawhorse across a duplicate fork beside the second one-pebble jar; an open unique fork remains; firm refusal: brows level.

[WITNESS:LINK] Link — boy with goggles up on his hair, green jacket, short lengths of chain clipped at his belt (in both hands only in linked-list rooms); stop-motion puppet chibi proportions. — one pace in on the side wall at the plate's near edge, flinching back from the fork sealing itself shut; wince: shoulders up.

[MODIFIERS] sorting: the bins already stand graded by pebble count along the sloping shelf — the order is handed over, nobody sorts · duplicate detection: the two identical one-pebble jars standing side by side in the graded run · open-lids-behind: bins behind Badger's current fork have their lids flipped up — indices already spent · skipped-lid: exactly one bin left lidded between the opened ones: the second twin, skipped so the same combination is not built twice

[DATA] Seven candidate jars in input order 10,1,2,7,6,1,5; target 8. Unique answers [1,1,6], [1,2,5], [1,7], [2,6]. The two 1 jars are distinct inputs, while duplicate result branches are skipped.

[ODDITY] The jars in the bins ahead swell as Badger's tunnel advances; the first jar too heavy for the scale seals its own fork shut.

[TONE] quiet suspense, medium: one pool of lamplight over the wall scale, the graded shelf in long shadow, held-breath air, no draught. The single primary source sits deep in the room, not at the door (deep-source exception, named). Only LINK reacts; every other character holds their calm working expression.

[RUG] warm amber rug with 2 border stripes, in neutral fill or shadow, underfoot, partly under furniture, understated.

[CLIMB] On a side wall, modest, plain-framed, unlit: a small landscape picture of outdoor flights forking two-by-two three levels deep across a hillside (O(2ⁿ)). Hallway-art scale; nothing in the room refers to it; it must not read as a window.

[TRAP] At flank, boarded door ajar; Destiny peeks behind leaf; recess physically stages the wrong action. (Building every subset and filtering those that sum to the target — sorting first lets the row be cut and the duplicate branches skipped.)
```

## Recall probe (§15)
1. **Which room?** the cellar pantry with graded bins and a wall scale
2. **Who is in it, doing what?** a miner badger tunneling under the bins, a teen detective lowering a striped bar across one fork, a goggled boy wincing
3. **What is impossible?** jars swelling as the dig advances until one too heavy for the scale seals its own fork
4. **What does it mean?** sort, walk the bins from the current index while the value still fits the remaining target, skip a value equal to its predecessor at the same depth, recurse with target minus the value

## Encoder notes
Rules fired: Badger (DFS drives the enumeration loop) and barrier (the while-guard cuts the row before descending). Loop-beats-prep fired: pruning outranks nothing, so Badger anchors and the barrier is support even though barrier sits on the paradigm rung. The duplicate skip is the skipped-lid prop plus the duplicate-detection modifier; sorting rides as the graded run. target<0 is unreachable under the guard, so no sad return. Ness keeps the barrier's state face and therefore cannot witness; Link is the beacon-free witness. Element count 6.
