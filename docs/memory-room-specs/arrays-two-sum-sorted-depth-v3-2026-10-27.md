# Two Sum II — Sorted Input — a physical invariant in the Arrays wing

The learner first sees canonical black-haired child Leo act in the sunlit hardware pantry with measuring rods visibly ordered 2, 7, 11, 15 and one snug delivery box, then infers the problem and domain before revealing the Go implementation.

```yaml
room:
  problem: "two-sum-sorted"
  id: "arrays-two-sum-sorted-depth-v3-2026-10-27"
  source_room_id: "two-sum-sorted"
  grammar: "v3.1"
  asset_version: v8
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-two-sum-sorted-depth-v8-rug-2026-10-29.png"
  publication_state: "published"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "One brass caliper travels inward; each endpoint is retired at most once, so the search crosses one linear shelf."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the sunlit hardware pantry with ordered wooden measuring rods and one snug delivery box"
  temporal_mode: "kinetic-vector"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Which pair of ordered rods exactly fills the delivery box?"
    domain_question: "Which search method safely retires one end of a sorted row?"
    physical_evidence: "A far-right rod overfills the box, yet Leo can discard it without testing every other rod."
    reveal: "Two Sum II — Sorted Input — Two pointers"
  depth_layout:
    foreground: "The sorted rod rack fixes a light left endpoint and a heavy right endpoint."
    midground: "The brass caliper moves left when the two chosen rods exceed the box width."
    background: "The 2 and 7 rods fit the same box exactly."
  implementation_sequence:
    performer: "leo"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "left, right := 0, len(nums)-1; for left < right { sum := nums[left] + nums[right]"
        visible_proof: "The sorted rod rack fixes a light left endpoint and a heavy right endpoint."
        handoff: "Begin at positions zero and n minus one, with no nested pair scan."
      -
        zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if sum > target { right-- }"
        visible_proof: "The brass caliper moves left when the two chosen rods exceed the box width."
        handoff: "For 2+15 and 2+11, every other available left rod would be even longer."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if sum == target { return []int{left+1, right+1} }; if sum < target { left++ } else { right-- }; return nil"
        visible_proof: "The 2 and 7 rods fit the same box exactly."
        handoff: "On equality return one-based indices; a short sum advances only left, and exhausted pointers return nil."
  causal_inference:
    visual_paradox: "A far-right rod overfills the box, yet Leo can discard it without testing every other rod."
    constraint_question: "Why can the current largest rod never join any remaining left rod after this pair is too long?"
    invariant_rule: "Sorted order makes every alternative left rod at least as long; when the sum is too large, only the right pointer may shrink."
    code_mapping: "sum := nums[left] + nums[right]; if sum > target { right-- }"
    counterfactual:
      scenario: "What if Leo moved the left pointer after an overlong pair?"
      consequence: "The pair would grow no shorter and could skip the only fitting pair."
  anchor:
    technique: "Two pointers"
    performer: "leo"
    action: "Leo slides only the right caliper inward while the shortest rod stays pegged at the left edge."
    apparatus: "the sunlit hardware pantry with ordered wooden measuring rods and one snug delivery box"
    expression: "A far-right rod overfills the box, yet Leo can discard it without testing every other rod."
  witness: null
  data:
    representation: "the sunlit hardware pantry with ordered wooden measuring rods and one snug delivery box"
    input_sample: "numbers=[2,7,11,15], target=9"
    solution_target: "1-based positions [1,2]"
  visible_motion: "Leo slides only the right caliper inward while the shortest rod stays pegged at the left edge."
  sensory_tells:
    - "The brass stop peg carries a short vibration blur when the right jaw reaches it."
    - "The brass caliper rings as it slides."
    - "Fine wood shavings hang in the sunbeam."
  event_effects: []
  trap: "At a peripheral boarded door, Destiny tempts Leo to advance the left jaw after 2+15 overfills the 9-unit box; that would only increase the sum and skip the fitting pair."
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
