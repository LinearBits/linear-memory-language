# Find X to Make Array Sum to K — a physical invariant in the Sunlit Linear Pantry

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-hash-maps-find-x-to-make-array-sum-to-k
  id: hash-maps-cap-sum-x-depth-v3-2026-10-27
  source_room_id: prep-hash-maps-find-x-to-make-array-sum-to-k
  source_problem_id: prep-hash-maps-find-x-to-make-array-sum-to-k
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/hash-maps-cap-sum-x-depth-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n log n + n log M)
    space: O(1)
    friction_model: Sorting sets the minimum and maximum cap bounds; each binary
      search trial scans all bars for its capped sum.
  setting: sunlit-linear-pantry
  setting_line: the Sunlit Linear Pantry height bars, sliding cap ruler, and four bead trays
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is Ness solving with the Sunlit Linear
      Pantry height bars, sliding cap ruler, and four bead trays?
    domain_question: Why can one horizontal rail reduce only the tall bars and still
      reach exactly nine?
    physical_evidence: Tall bars lose height while the shorter 1 and 2 bars are
      untouched, yet the total lands exactly on nine.
    reveal: Find X to Make Array Sum to K — binary search a monotone cap
  depth_layout:
    foreground: Four wooden bars have heights 1, 2, 5, and 8; the required total is 9.
    midground: The x=3 rail leaves 1 and 2 intact and clips 5 and 8 to 3, giving
      1+2+3+3=9.
    background: The four output trays hold 1, 2, 3, and 3 beads; the total plaque reads 9.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "sort.Ints(a); lo, hi := a[0], a[len(a)-1]"
        visible_proof: Four wooden bars have heights 1, 2, 5, and 8; the required total is 9.
        handoff: "Full verified input: nums=[1,2,5,8], k=9. Target cap: x=3."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for lo < hi { mid := lo + (hi-lo)/2; if cappedSum(a, mid) >= target { hi = mid } else { lo = mid + 1 } }"
        visible_proof: The x=3 rail leaves 1 and 2 intact and clips 5 and 8 to 3, giving
          1+2+3+3=9.
        handoff: A lower rail x=2 gives only 1+2+2+2=7; capped sum never decreases as x
          rises.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return lo"
        visible_proof: The four output trays hold 1, 2, 3, and 3 beads; the total plaque
          reads 9.
        handoff: Return the smallest cap whose capped sum reaches k; the sample
          happens to reach exactly 9 at x=3.
  causal_inference:
    visual_paradox: Tall bars lose height while the shorter 1 and 2 bars are
      untouched, yet the total lands exactly on nine.
    constraint_question: Why can one horizontal rail reduce only the tall bars and
      still reach exactly nine?
    invariant_rule: Each bar contributes min(height,x); the capped total is monotone
      as x increases.
    code_mapping: "sort.Ints(a); lo, hi := a[0], a[len(a)-1]; for lo < hi { mid := lo + (hi-lo)/2; if cappedSum(a, mid) >= target { hi = mid } else { lo = mid + 1 } }; return lo"
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness lowers every bar to x, the short bars are incorrectly
        enlarged or altered and the total is invalid.
  anchor:
    technique: binary search a monotone cap
    performer: ness
    action: Ness slides the brass cap ruler down to height three.
    apparatus: the Sunlit Linear Pantry height bars, sliding cap ruler, and four
      bead trays
    expression: Tall bars lose height while the shorter 1 and 2 bars are untouched,
      yet the total lands exactly on nine.
  witness: null
  data:
    representation: the Sunlit Linear Pantry height bars, sliding cap ruler, and
      four bead trays
    input_sample: "Full verified input: nums=[1,2,5,8], k=9. Target cap: x=3."
    solution_target: Return the smallest cap whose capped sum reaches k; the
      sample happens to reach exactly 9 at x=3.
  visible_motion: Ness slides the brass cap ruler down to height three.
  sensory_tells:
    - "A tiny Destiny hatch opens beside the successful X=3, total9 card."
    - The brass cap rail slides against the upright ruler.
    - Nine beads settle with a light clatter.
  event_effects:
    - event: Ness lowers the brass cap rail to X=3 across the 1, 2, 5, and 8 bars.
      evidence: The first two bars remain 1 and 2 while the taller pair stop at 3; the four bead trays read 1, 2, 3, 3.
      effect: The total plaque reaches 9, whereas the lower X=2 trial visible below totals only 7.
  difficulty_rug: One neutral jute rug under the workbench has two countable dark border stripes for Medium.
  subordinate_texture_details:
    - Brass ruler ticks
    - Split wooden bar ends
    - Stone bead trays
    - Frayed linen ruler edge
    - Cedar counter grain
    - Sunlit dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
