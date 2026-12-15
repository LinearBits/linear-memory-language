# Reverse an Array — a physical invariant in the Arrays wing

The learner first sees tya act in the sunlit family photo-card rack with two inward brass clips, then infers the problem and domain before revealing the Go implementation. The sample trace verifies the code cues; the painting keeps numeric detail out of the visual.

```yaml
room:
  problem: "prep-arrays-reverse-array"
  id: "arrays-reverse-array-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-reverse-array"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-reverse-array-depth-v4-2026-10-28.png"
  publication_state: "published"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "Two brass clips walk inward from opposite ends, fixing one outside pair per turn with no spare shelf."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the sunlit family photo-card rack with two inward brass clips"
  temporal_mode: "kinetic-vector"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Why do two family photos trade places at opposite ends?"
    domain_question: "Which in-place method uses converging endpoint swaps?"
    physical_evidence: "Two distant end cards exchange places while all middle cards stay fixed."
    reveal: "Reverse an Array — Two pointers"
  depth_layout:
    foreground: "Brass clips begin at the first and last photo cards."
    midground: "The crossing ribbon exchanges exactly the two endpoint cards."
    background: "The clips move inward only after the outside pair is fixed."
  implementation_sequence:
    performer: "tya"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "l, r := 0, len(nums)-1"
        visible_proof: "Brass clips begin at the first and last photo cards."
        handoff: "The target is an in-place reversal, so no second array is needed."
      -
        zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "nums[l], nums[r] = nums[r], nums[l]"
        visible_proof: "The crossing ribbon exchanges exactly the two endpoint cards."
        handoff: "The elements at l and r reach their final reversed positions."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "for l < r { nums[l], nums[r] = nums[r], nums[l]; l++; r-- }"
        visible_proof: "The clips move inward only after the outside pair is fixed."
        handoff: "At l >= r, every position has been swapped or is the unchanged center."
  causal_inference:
    visual_paradox: "Two distant end cards exchange places while all middle cards stay fixed."
    constraint_question: "Why do only the two outer positions need attention before the clips step inward?"
    invariant_rule: "After each swap, the outside prefix and suffix already equal the reversed output; the untouched middle shrinks from both ends."
    code_mapping: "nums[l], nums[r] = nums[r], nums[l]"
    counterfactual:
      scenario: "What if Tya moved both clips inward without swapping their cards?"
      consequence: "The outside positions would keep their original occupants and the reversal invariant would fail."
  anchor:
    technique: "Two pointers"
    performer: "tya"
    action: "Tya pulls one ribbon handle to swap the outermost family photo cards."
    apparatus: "the sunlit family photo-card rack with two inward brass clips"
    expression: "Two distant end cards exchange places while all middle cards stay fixed."
  witness: null
  data:
    representation: "the sunlit family photo-card rack with two inward brass clips"
    input_sample: "[1,2,3,4,5]"
    solution_target: "[5,4,3,2,1]"
  visible_motion: "Tya pulls one ribbon handle to swap the outermost family photo cards."
  sensory_tells:
    - "The crossing ribbon snaps taut."
    - "Old photo-card paper dust rises from the clips."
  event_effects: []
  trap: null
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
