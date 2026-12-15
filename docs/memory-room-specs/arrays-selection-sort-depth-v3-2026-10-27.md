# Selection Sort — a physical invariant in the Arrays wing

The learner first sees ness act in the household vegetable bench with a fixed sorted-prefix fence, then infers the problem and domain before revealing the Go implementation. The miniature shows the sample values and the physical code cues at card size.

```yaml
room:
  problem: "selection-sort"
  id: "arrays-selection-sort-depth-v3-2026-10-27"
  source_room_id: "selection-sort"
  grammar: "v3.1"
  asset_version: "v7"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-selection-sort-depth-v7-2026-10-28.png"
  publication_state: "published"
  difficulty: "Easy"
  complexity:
    time: "O(n²)"
    space: "O(1)"
    friction_model: "For each new final slot, Ness walks the entire remaining vegetable pile to find its minimum; those repeated walks form quadratic friction."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the household vegetable bench with a fixed sorted-prefix fence"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which vegetable belongs at the next fixed place?"
    domain_question: "Which sorting method repeatedly selects the remaining minimum?"
    physical_evidence: "A turnip from deep in the unsorted pile jumps to the boundary while earlier prefix vegetables never move."
    reveal: "Selection Sort — Selection sorting"
  depth_layout:
    foreground: "A brass fence separates permanently sorted vegetables from the candidate pile."
    midground: "Ness compares every vegetable to the current lightest candidate."
    background: "Tya and Leo stand on one floor plane, taller left and shorter right, as the grounded sorted-person lineup while the selected turnip lands in the first open left slot."
  implementation_sequence:
    performer: "ness"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "n := len(nums); for i := 0; i < n-1; i++ { minIdx := i"
        visible_proof: "A brass fence separates permanently sorted vegetables from the candidate pile."
        handoff: "The prefix [0,i) is already sorted and final."
      -
        zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for j := i+1; j < len(nums); j++ { if nums[j] < nums[minIdx] { minIdx = j } }"
        visible_proof: "Ness compares every vegetable to the current lightest candidate."
        handoff: "The full suffix scan is required before committing the next prefix position."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if minIdx != i { nums[i], nums[minIdx] = nums[minIdx], nums[i] }"
        visible_proof: "The selected turnip lands directly in the first open left slot."
        handoff: "Swap only if the chosen minimum is not already in slot i; then the sorted prefix grows."
  causal_inference:
    visual_paradox: "A turnip from deep in the unsorted pile jumps to the boundary while earlier prefix vegetables never move."
    constraint_question: "Why can the left prefix stay untouched after the smallest remaining vegetable is placed?"
    invariant_rule: "Each pass selects the minimum of the unsorted suffix and swaps it into position i; positions before i are final."
    code_mapping: "for j := i+1; j < len(nums); j++ { if nums[j] < nums[minIdx] { minIdx = j } }"
    counterfactual:
      scenario: "What if Ness selected the first vegetable she encountered instead of scanning the entire suffix?"
      consequence: "A smaller vegetable could remain to the right, breaking the sorted-prefix invariant."
  anchor:
    technique: "Selection sorting"
    performer: "ness"
    action: "Ness lifts the smallest unsorted turnip directly into the next open prefix slot."
    apparatus: "the household vegetable bench with a fixed sorted-prefix fence"
    expression: "A turnip from deep in the unsorted pile jumps to the boundary while earlier prefix vegetables never move."
  supporting_cast:
    - "Tya and Leo form a grounded height-lineup data group, taller Tya at left and shorter Leo at screen-right; neither handles the turnips."
  witness: null
  data:
    representation: "the household vegetable bench with a fixed sorted-prefix fence"
    input_sample: "[5,2,8,1,9,3]"
    solution_target: "[1,2,3,5,8,9]"
  visible_motion: "Ness lifts the smallest unsorted turnip directly into the next open prefix slot."
  sensory_tells:
    - "Dry soil falls from the lifted turnip."
    - "A brass balance trembles beside the bench."
  event_effects: []
  trap: null
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
