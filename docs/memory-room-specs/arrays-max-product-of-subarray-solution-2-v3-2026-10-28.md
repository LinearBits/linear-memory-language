# prep-arrays-max-product-of-subarray — 2nd solution (Brute-force subarray products)

This published room uses the [1st solution room](arrays-max-product-of-subarray-depth-v3-2026-10-27.md) as its setting and cast reference. Its method is the catalog's first valid alternate.

```yaml
room:
  problem: prep-arrays-max-product-of-subarray
  id: arrays-max-product-of-subarray-solution-2-v3-2026-10-28
  source_room_id: arrays-max-product-of-subarray-depth-v3-2026-10-27
  source_problem_id: prep-arrays-max-product-of-subarray
  source_solution_approach_id: brute-force-subarray-products
  grammar: v3.1
  asset_version: v2
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-max-product-of-subarray-solution-2-v2-2026-10-28.png
  publication_state: published
  complexity:
    time: "O(n²)"
    space: "O(1)"
    friction_model: "Every fixed start traverses an adjacent suffix across an orange start-by-end cross-grid."
  palace_wing: The Sunlit Linear Pantry & Workshop Runways
  setting: the family bakery multiplier-tile rail with one contiguous product tray and a best-ever trophy
  setting_line: the family bakery multiplier-tile rail with one contiguous product tray and a best-ever trophy
  temporal_mode: continuous-narrative
  style_mode: hybrid-lore
  learner_inference:
    problem_name_question: Which consecutive bakery-tile run yields the strongest product?
    domain_question: "Which nested contiguous-run method multiplies one new adjacent value at a time?"
    physical_evidence: The same bakery tile belongs to many start lanes, so many overlapping product runs are measured separately.
    reveal: prep-arrays-max-product-of-subarray — Brute-force subarray products
  depth_layout:
    foreground: One lane begins at each possible bakery tile.
    midground: Only the next adjacent tile multiplies the current lane.
    background: A trophy remembers the greatest product over every lane.
  implementation_sequence:
    performer: dex
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        label: Fix a start
        code_mapping: best := nums[0]; for start := 0; start < len(nums); start++ { product := 1
        visible_proof: One lane begins at each possible bakery tile.
        handoff: "Fix start index 0 with product one before extending through adjacent tiles."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        label: Extend a contiguous run
        code_mapping: for end := start; end < len(nums); end++ { product *= nums[end]
        visible_proof: Only the next adjacent tile multiplies the current lane.
        handoff: "The run 2,-5,3,-2 reaches product 60; every new end must stay adjacent."
      - zone: background
        height_ratio: 1
        width_ratio: 1
        label: Keep the best
        code_mapping: if product > best { best = product } } }; return best
        visible_proof: A trophy remembers the greatest product over every lane.
        handoff: "Store 60 as best; any run crossing zero becomes zero, so it cannot beat 60."
  causal_inference:
    visual_paradox: The same bakery tile belongs to many start lanes, so many overlapping product runs are measured separately.
    constraint_question: "Why is the zero tile excluded from the winning four-tile product tray?"
    invariant_rule: For each start, extend a running product through every later end and update the best product seen.
    code_mapping: for end := start; end < len(nums); end++ { product *= nums[end]
    counterfactual:
      scenario: Measure products only from the first tile.
      consequence: A best contiguous run beginning later in the bakery row is never compared.
  anchor:
    technique: Brute-force subarray products
    performer: dex
    action: Dex extends one fixed-start bakery product by one adjacent tile.
    apparatus: the family bakery multiplier-tile rail with one contiguous product tray and a best-ever trophy
    expression: The same bakery tile belongs to many start lanes, so many overlapping product runs are measured separately.
  witness: null
  data:
    representation: Six ordered bakery tiles, one contiguous product tray, and a separate best-ever trophy
    input_sample: nums=[2,-5,3,-2,0,4]
    solution_target: "60"
  worked_trace:
    input: nums=[2,-5,3,-2,0,4]
    three_stages:
      - "Input tiles are [2,-5,3,-2,0,4]; a run starts at 2 with product one."
      - "Extending its first four adjacent tiles gives 2×-5×3×-2=60."
      - "The zero tile kills runs crossing it; the largest product remains 60."
    expected_result: "60"
  visible_motion: Dex extends one fixed-start bakery product by one adjacent tile.
  sensory_tells:
    - The linked ribbon springs visibly quiver.
    - Flour rises from the turned dark tile.
  event_effects:
    - event: Dex extends the fixed-start run through the adjacent tile -2.
      evidence: The first four sample values multiply to 2 × -5 × 3 × -2 = 60.
      effect: The brass best-ever trophy records 60 while the later zero tile stays outside the winning run.
  trap: null
```

The plate passed full-size and gallery-size visual review against the v3.1 spec on 2026-10-30.
