# Sort Integers by the Power Value — a physical invariant in the High-Stakes Trading Floor

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.
Bruno and Tya form a small grounded lineup on the rear-right shelf, taller Bruno at screen-left and shorter Tya at screen-right, subordinate to Ness's Collatz sorter.

```yaml
room:
  problem: prep-sorting-sort-integers-by-the-power-value
  id: sorting-collatz-power-depth-v3-2026-10-27
  source_room_id: prep-sorting-sort-integers-by-the-power-value
  source_problem_id: prep-sorting-sort-integers-by-the-power-value
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/sorting-collatz-power-depth-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(r log r + memoized Collatz steps)
    space: O(r + memoized states)
    friction_model: Memoize repeated Collatz suffixes for the r values, sort by
      cached step count and then value.
  setting: high-stakes-trading-floor
  setting_line: the High-Stakes Trading Floor Collatz gear sorter with four velvet
    ticket slots
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is ness solving with the High-Stakes Trading
      Floor Collatz gear sorter with four velvet ticket slots?
    domain_question: Why does 12 precede 13 when both tickets need nine transformations?
    physical_evidence: 12 and 13 need the same number of transformations, yet the
      rack still has a definite order.
    reveal: Sort Integers by the Power Value — memoize power, sort by power then number
  depth_layout:
    foreground: The ticket range is 12,13,14,15, and the requested 1-based position is k=2.
    midground: 12 and 13 each take 9 steps to reach 1; 14 and 15 each take 17.
    background: The sorted rack is 12,13,14,15; its second ticket is 13.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "memo := map[int]int{}; var power func(n int) int; power = func(n int) int { if n == 1 { return 0 }; if v, ok := memo[n]; ok { return v }"
        visible_proof: The ticket range is 12,13,14,15, and the requested 1-based
          position is k=2.
        handoff: "Full verified input: lo=12, hi=15, k=2. Target: 13."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "var res int; if n%2 == 0 { res = 1 + power(n/2) } else { res = 1 + power(3*n+1) }; memo[n] = res; return res }"
        visible_proof: 12 and 13 each take 9 steps to reach 1; 14 and 15 each take 17.
        handoff: For an even x use x/2; for an odd x use 3x+1. Cache repeated paths,
          then break equal-power ties by smaller integer.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "nums := make([]int, hi-lo+1); for i := lo; i <= hi; i++ { nums[i-lo] = i }; sort.Slice(nums, func(i, j int) bool { pi, pj := power(nums[i]), power(nums[j]); if pi == pj { return nums[i] < nums[j] }; return pi < pj }); return nums[k-1]"
        visible_proof: The sorted rack is 12,13,14,15; its second ticket is 13.
        handoff: Because k is 1-based, return values[k-1]=13; the tie between 12 and 13
          is broken numerically.
  causal_inference:
    visual_paradox: 12 and 13 need the same number of transformations, yet the rack
      still has a definite order.
    constraint_question: Why does 12 precede 13 when both tickets need nine transformations?
    invariant_rule: Order by Collatz power ascending, then by the integer itself
      ascending; k is 1-based.
    code_mapping: "memo := map[int]int{}; var power func(n int) int; power = func(n int) int { if n == 1 { return 0 }; if v, ok := memo[n]; ok { return v }; var res int; if n%2 == 0 { res = 1 + power(n/2) } else { res = 1 + power(3*n+1) }; memo[n] = res; return res }; nums := make([]int, hi-lo+1); for i := lo; i <= hi; i++ { nums[i-lo] = i }; sort.Slice(nums, func(i, j int) bool { pi, pj := power(nums[i]), power(nums[j]); if pi == pj { return nums[i] < nums[j] }; return pi < pj }); return nums[k-1]"
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness ignores the value tie break, 13 may appear before 12 and
        the kth result becomes unstable.
  anchor:
    technique: memoize power, sort by power then number
    performer: ness
    action: Ness lowers the 13 ticket into the k=2 slot.
    apparatus: the High-Stakes Trading Floor Collatz gear sorter with four velvet
      ticket slots
    expression: 12 and 13 need the same number of transformations, yet the rack
      still has a definite order.
  witness: null
  data:
    representation: the High-Stakes Trading Floor Collatz gear sorter with four
      velvet ticket slots
    input_sample: "Full verified input: lo=12, hi=15, k=2. Target: 13."
    solution_target: Because k is 1-based, return values[k-1]=13; the tie between 12
      and 13 is broken numerically.
  visible_motion: Ness lowers the 13 ticket into the k=2 slot.
  sensory_tells:
    - Collatz marbles roll softly along the odd and even tracks.
    - The 13 ticket slides into its velvet slot.
  event_effects:
    - event: Ness lifts the 13 card from the nine-step pair.
      evidence: The four cards show 12 and 13 at nine steps, followed by 14 and 15 at seventeen steps; the arrow marks k=2.
      effect: The result drawer shows 13 after sorting by power value, then number.
  difficulty_rug: One neutral jute rug in the foreground has two complete dark border stripes for Medium.
  subordinate_texture_details:
    - Gear-tooth scuffs
    - Worn ticket corners
    - Brass slot screws
    - Velvet rack fibers
    - Walnut drawer grain
    - Golden dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
