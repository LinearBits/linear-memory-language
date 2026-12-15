# Rotate an Array — a physical invariant in the Arrays wing

The learner first sees leo act in the long spice-jar pantry with three connected reversal rails, then infers the problem and domain before revealing the Go implementation. The sample trace verifies the code cues; the painting keeps numeric detail out of the visual.

```yaml
room:
  problem: "prep-arrays-rotate-array"
  id: "arrays-rotate-array-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-rotate-array"
  grammar: "v3.1"
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-rotate-array-depth-v6-rug-2026-10-29.png"
  publication_state: "published"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "Three reversal sweeps each traverse a segment of the same spice row; only the two endpoint clips are carried."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the long spice-jar pantry with three connected reversal rails"
  temporal_mode: "continuous-narrative"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How did the old end of the spice row become its beginning?"
    domain_question: "Which array rotation uses three in-place reversals?"
    physical_evidence: "The old tail jars arrive at the front while keeping their own order, even though each move is a reversal."
    reveal: "Rotate an Array — In-place reversal"
  depth_layout:
    foreground: "The old tail's length determines the leading segment after the whole-row flip."
    midground: "Every spice jar exchanges with its opposite-end partner."
    background: "Leo flips the first k jars and then the remaining jars."
  implementation_sequence:
    performer: "leo"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "if len(nums) == 0 { return }; k %= len(nums)"
        visible_proof: "The old tail's length determines the leading segment after the whole-row flip."
        handoff: "Guard empty input before taking k modulo n; oversized k wraps around."
      -
        zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "reverse(nums, 0, len(nums)-1)"
        visible_proof: "Every spice jar exchanges with its opposite-end partner."
        handoff: "The old tail is now at the front but reversed internally."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "reverse(nums, 0, k-1); reverse(nums, k, len(nums)-1)"
        visible_proof: "Leo flips the first k jars and then the remaining jars."
        handoff: "The output becomes the original tail followed by the original head."
  causal_inference:
    visual_paradox: "The old tail jars arrive at the front while keeping their own order, even though each move is a reversal."
    constraint_question: "Why do three reversals produce a right rotation without an extra array?"
    invariant_rule: "Reverse whole array, then reverse the first k items and the remaining n-k items; each group's internal order is restored at its rotated destination."
    code_mapping: "reverse(nums, 0, len(nums)-1)"
    counterfactual:
      scenario: "What if Leo reversed the whole row but skipped the two segment reversals?"
      consequence: "The groups would reach their new sides but each group's internal order would remain backward."
  anchor:
    technique: "In-place reversal"
    performer: "leo"
    action: "Leo flips only the short leading segment of jars after a whole-row reversal."
    apparatus: "the long spice-jar pantry with three connected reversal rails"
    expression: "The old tail jars arrive at the front while keeping their own order, even though each move is a reversal."
  witness: null
  data:
    representation: "the long spice-jar pantry with three connected reversal rails"
    input_sample: "[1,2,3,4,5,6,7], k=3"
    solution_target: "[5,6,7,1,2,3,4]"
  visible_motion: "Leo flips only the short leading segment of jars after a whole-row reversal."
  sensory_tells:
    - "The brass jar clips chime as a segment turns."
    - "Cinnamon dust hangs in the window light."
  event_effects: []
  trap:
    wrong_approach: "Turn the modulo gear before checking whether the spice rail is empty."
    manifestation: "A small peripheral boarded hatch holds an empty rail and Destiny beside an unusable modulo gear."
    broken_condition: "When len(nums) == 0, return before k %= len(nums) to avoid division by zero."
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
