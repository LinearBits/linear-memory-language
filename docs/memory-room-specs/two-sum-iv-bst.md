# Memory Room — Two Sum IV: Input Is a BST (`two-sum-iv-bst`)

Encoded per [memory-room-grammar.md](../memory-room-grammar.md) v2.19.

**Encoder inputs:** slug `two-sum-iv-bst` · difficulty **Medium** · reference = dual-iterator BST two pointers / tree traversal (*traverse the binary search tree using dual pointers: in-order from lowest node and reverse in-order from highest node, converging toward target; or check `target - node.val` via BST binary search*) · example `root = [5, 3, 6, 2, 4, null, 7], target = 9 → true (2 + 7 = 9)`.

**Cast resolution (§4):** Zero algorithmic owners fire. Tree invariant structure sets the room as `stairwell-landing` (§5). Depth-scale rule (§5) requires an adult-frame human as the unit of measure: **H** stands full-height on the central landing. Boy wizard **Dex** is cast as the junior explorer performing the discovery. 2 characters, under the 3-character cap.

---

## Room Spec

```yaml
room:
  problem: two-sum-iv-bst
  id: two-sum-iv-bst
  grammar: v2.19
  publication_state: archived
  reference: BST two-pointer convergence / in-tree complement search
  setting: stairwell-landing
  settingLine: >
    A grand Victorian split stairwell spiraling around a central open well,
    with flights branching left (smaller) and right (larger) at every landing;
    stone wall niches hold numbered tiles.
  anchor:
    beacon: split-staircase
    performer: h
    variant: landing-niche-split
    action: >
      H stands full-height on the central landing as the depth-scale measure,
      facing the landing niche holding root 5, looking down at tile 2 in the lower
      left flight niche while Dex points up at tile 7 in the upper right flight niche.
    face: >
      appraisal squint: chin tucked, brows knit, mouth firm, one boot on the lower
      left landing step, arm indicating the converging landings
  support: []
  witness:
    human: dex
    doing: >
      one pace in on the central landing beside H, staff grounded,
      gaze and shoulders tilted up toward the levitating bridge
    face: >
      wonder: mouth open in a grin, brows high, eyes wide behind purple bangs,
      leaning forward onto his staff
  cast:
    - h
    - dex
  modifiers: []
  props:
    - id: landing-niche-value
      where: >
        stone wall niches on each landing hold carved numeral tiles: niche 2 on the
        lower left flight, niche 7 on the upper right flight; root 5 on the center niche
  data:
    - group: >
        Binary Search Tree nodes [5, 3, 6, 2, 4, 7] placed in their respective
        landing niches: left descending flights hold values < 5, right ascending
        flights hold values > 5; target medallion 9 hangs from the central landing arch.
  event_effects:
    - event: lower bound 2 meets upper bound 7 to make target 9
      evidence: landing 2 sits at lowest left leaf, landing 7 at highest right leaf
      effect: flights converge and lock into a straight horizontal walkway
  oddity: >
    a wooden staircase flight detaches from the wall, swings out over the open
    central chasm of the stairwell, and locks into a horizontal bridge connecting
    landing 2 directly to landing 7
  tone:
    register: hushed-wonder
    intensity: theatrical
    light: >
      golden-hour sunlight streaming from a high arched window, dust motes in the beam,
      the floating stair bridge catching the primary warmth
    deepSource: true
  rug:
    material: neutral-wool
    stripes: 2
  danger:
    complexity: O(n)
    bound: unconditional
    assumptions: bst-dual-pointer-walk
    signature: continuous-green-growth-route
  locus: trees/bst/3
  route:
    from: trees/bst/2
    to: trees/bst/4
  distinct_from:
    - locus: trees/bst/2
      axes: [anchor, human, oddity]
    - locus: trees/bst/4
      axes: [setting, oddity, tone]
  trap: >
    one boarded doorway on a side landing stands ajar; tiny horned Destiny peeks out,
    holding a scroll offering to flatten the entire tree into an array before searching,
    wasting O(n) auxiliary space
  probe:
    room: the spiraling split stairwell with wall niches and a central well
    who: H stands full-height at the landing while Dex points across the well
    impossible: a staircase flight swings across the chasm to bridge landing 2 directly to landing 7
    means: >
      two pointers on a BST: traverse in-order from lowest node and reverse in-order
      from highest node; when the sum matches target, the pair is found; O(h) memory
```

---

## Render Prompt (§12)

```
[STYLE] Handcrafted 1:12 miniature diorama stop-motion still — soft rounded forms, expressive faces, cinematic
one primary key light placed according to [TONE] and §3b, deep focus
(near rug to far wall sharp, no bokeh) — chibi "Big O City" character canon, realistic
human-scale interior, single primary light source (temperature set by [TONE]), eye-level
camera from the doorway, 16:9; traversable foreground, middle ground, and far-room depth.
No captions, signage, or readable text except numerals,
single letter tiles, arithmetic symbols, small arrowheads, and canonical costume text.

[SETTING] A grand Victorian split stairwell spiraling around a central open well, with flights branching left and right at every floor; stone wall niches hold carved numeral tiles.

[CAST:H] H — the tallest human in the cast, tall dad build, navy shirt, gold star badge on a chain, short dark hair; stop-motion puppet chibi proportions, taller than every other human.

[BEACON:split-staircase performed by H] H stands full-height on the landing as the unit of measure, one boot on the lower left flight, palm on the rail, appraisal squint tell: chin tucked, brows knit, mouth firm, gazing across the open well.

[WITNESS:DEX] Dex — boy wizard, wild purple hair, long dark rune-pattern coat; stop-motion puppet chibi proportions. Leaning on his wooden staff on the landing, head tipped up toward the bridge, mouth open in wonder.

[MODIFIERS] landing-niche-value: stone wall niches on the landings hold carved numeral tiles; root 5 on center landing, tile 2 in lower left niche, tile 7 in upper right niche.

[DATA] Binary search tree layout: left flights descend to smaller values, right flights ascend to larger values. A single brass medallion hanging from the center arch reads 9.

[EFFECTS] Values 2 and 7 add to 9; their landings connect across the chasm.

[ODDITY] A wooden staircase flight has detached from the wall and levitates horizontally across the open central chasm of the stairwell, forming a direct bridge connecting landing 2 to landing 7.

[TEXTURE] Detailed wood grain on the balusters; small green moss patches along the stone baseboards; fine dust motes illuminated in the light beam.

[TONE] hushed wonder, theatrical: warm golden-hour light streaming through a tall arched window down the center of the well, long cinematic shadows. Dex takes the wonder reaction; H holds steady appraisal.

[RUG] Neutral undyed wool rug with 2 countable border stripes for Medium, underfoot on the landing floor.

[DANGER] O(n): subtle continuous green growth tracing the stone steps from the ground floor to the upper landing.

[TRAP] At a side landing, a cobwebbed boarded door ajar; tiny horned Destiny peeks out, offering a parchment array flattening trap.
```
