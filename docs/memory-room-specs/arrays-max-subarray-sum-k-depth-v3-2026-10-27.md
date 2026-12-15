# Maximum Subarray Sum of Size K — a physical invariant in the Arrays wing

The learner first sees leo act in the sunlit family meal pantry with a fixed-width breakfast tray on a cubby rail, then infers the problem and domain before revealing the Go implementation. The miniature shows the sample values and the physical code cues at card size.

```yaml
room:
  problem: "max-subarray-sum-k"
  id: "arrays-max-subarray-sum-k-depth-v3-2026-10-27"
  source_room_id: "max-subarray-sum-k"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-max-subarray-sum-k-depth-v5-2026-10-28.png"
  publication_state: "published"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "The fixed tray advances one cubby per turn and changes weight by one arrival and one departure, regardless of its width."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the sunlit family meal pantry with a fixed-width breakfast tray on a cubby rail"
  temporal_mode: "kinetic-vector"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which consecutive fixed-size group gives the best total?"
    domain_question: "Which window method updates a total with one arrival and one departure?"
    physical_evidence: "The tray's remembered weight changes although its middle meals are never weighed again."
    reveal: "Maximum Subarray Sum of Size K — Fixed sliding window"
  depth_layout:
    foreground: "The tray covers a contiguous run of equal cubbies."
    midground: "One breakfast parcel enters as the rear parcel leaves."
    background: "The best-so-far balance records the heaviest complete tray."
  implementation_sequence:
    performer: "leo"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "sum := 0; for i := 0; i < k; i++ { sum += values[i] }; best := sum"
        visible_proof: "The tray covers a contiguous run of equal cubbies."
        handoff: "Seed the first k meal total; the designated loop begins with values[0] and presumes a valid k."
      -
        zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "for i := k; i < len(values); i++ { sum += values[i] - values[i-k]"
        visible_proof: "One breakfast parcel enters as the rear parcel leaves."
        handoff: "The retained k-1 middle values do not need to be added again."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if sum > best { best = sum } }; return best"
        visible_proof: "The best-so-far balance records the heaviest complete tray."
        handoff: "For the sample, the window [3,2,7] gives 12."
  causal_inference:
    visual_paradox: "The tray's remembered weight changes although its middle meals are never weighed again."
    constraint_question: "Why does the tray need only one arriving weight and one departing weight?"
    invariant_rule: "Every neighboring fixed-width window shares k-1 entries; nextSum = oldSum + entering - leaving."
    code_mapping: "sum += values[i] - values[i-k]"
    counterfactual:
      scenario: "What if Leo kept adding entrants without subtracting the meal left behind?"
      consequence: "The remembered total would include more than k meals and cease to represent a valid window."
  anchor:
    technique: "Fixed sliding window"
    performer: "leo"
    action: "Leo slides one three-cubby tray right, admitting one meal and leaving one behind."
    apparatus: "the sunlit family meal pantry with a fixed-width breakfast tray on a cubby rail"
    expression: "The tray's remembered weight changes although its middle meals are never weighed again."
  witness: null
  data:
    representation: "the sunlit family meal pantry with a fixed-width breakfast tray on a cubby rail"
    input_sample: "values=[2,1,5,1,3,2,7,1], k=3"
    solution_target: "maximum sum 12"
  visible_motion: "Leo slides one three-cubby tray right, admitting one meal and leaving one behind."
  sensory_tells:
    - "Breakfast steam curls from the new parcel."
    - "Tray wheels rasp through pine dust."
  event_effects: []
  trap: null
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
