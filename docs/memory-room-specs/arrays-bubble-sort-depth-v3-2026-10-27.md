# Bubble Sort — a physical invariant in the Arrays wing

The learner first sees bruno act in the family jam pantry with a brass two-slot rocker and finished right shelf, then infers the problem and domain before revealing the Go implementation. The miniature shows the sample values and the physical code cues at card size.

```yaml
room:
  problem: "bubble-sort"
  id: "arrays-bubble-sort-depth-v3-2026-10-27"
  source_room_id: "bubble-sort"
  grammar: "v3.1"
  asset_version: v7
  reviewed_preview_asset: /assets/memory-scene-previews/arrays-bubble-sort-depth-v7-2026-10-28.png
  publication_state: "published"
  difficulty: "Easy"
  complexity:
    time: "O(n²) worst; O(n) best with early exit"
    space: "O(1)"
    friction_model: "The two-slot rocker revisits neighboring pairs across successive shortening passes; a quiet pass stops further travel."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the family jam pantry with a brass two-slot rocker and finished right shelf"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "Why does one jar repeatedly move to the shelf's far end?"
    domain_question: "Which sorting method repairs neighboring inversions?"
    physical_evidence: "A large jar walks toward the far-right finished shelf through only adjacent exchanges."
    reveal: "Bubble Sort — Adjacent-exchange sorting"
  depth_layout:
    foreground: "Far-right sorted jars are behind a fixed brass divider."
    midground: "The two-slot rocker flips a taller jar past its shorter neighbor."
    background: "Tya and Dex stand on one back shelf, taller left and shorter right, as the grounded sorted-person lineup; no rocker moves when all active neighbors are ordered."
  implementation_sequence:
    performer: "bruno"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "n:=len(nums); for i:=0; i<n-1; i++ { swapped:=false"
        visible_proof: "Far-right sorted jars are behind a fixed brass divider."
        handoff: "The active comparison range shrinks after each completed pass."
      -
        zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for j:=0; j<n-1-i; j++ { if nums[j]>nums[j+1] { nums[j],nums[j+1]=nums[j+1],nums[j]; swapped=true } }"
        visible_proof: "The two-slot rocker flips a taller jar past its shorter neighbor."
        handoff: "Each local inversion is removed without jumping over other jars."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if !swapped { break } }"
        visible_proof: "No rocker moves when all active neighbors are ordered."
        handoff: "A swap-free pass proves the entire row is sorted."
  causal_inference:
    visual_paradox: "A large jar walks toward the far-right finished shelf through only adjacent exchanges."
    constraint_question: "Why is the last jar of each pass permanently safe from later swaps?"
    invariant_rule: "After a full adjacent comparison pass, the largest remaining value has moved to the right end of the unsorted prefix."
    code_mapping: "if nums[j]>nums[j+1] { nums[j],nums[j+1]=nums[j+1],nums[j]; swapped=true }"
    counterfactual:
      scenario: "What if Bruno stopped halfway through a pass merely because two neighbors happened to be ordered?"
      consequence: "A larger jar could remain earlier and the rightmost unfinished position would not yet be certified."
  anchor:
    technique: "Adjacent-exchange sorting"
    performer: "bruno"
    action: "Bruno swaps one taller jam jar past its shorter neighbor on the unsorted shelf."
    apparatus: "the family jam pantry with a brass two-slot rocker and finished right shelf"
    expression: "A large jar walks toward the far-right finished shelf through only adjacent exchanges."
  supporting_cast:
    - "Tya and Dex form a grounded height-lineup data group, taller Tya at left and shorter Dex at screen-right; neither handles the rocker."
  witness: null
  data:
    representation: "the family jam pantry with a brass two-slot rocker and finished right shelf"
    input_sample: "[5,2,8,1,9,3]"
    solution_target: "[1,2,3,5,8,9]"
  visible_motion: "Bruno swaps one taller jam jar past its shorter neighbor on the unsorted shelf."
  sensory_tells:
    - "The brass rocker rings on contact."
    - "Fine flour dust shivers on the pine shelf."
  event_effects: []
  trap: "At a small peripheral boarded door, Destiny tempts Bruno to keep sweeping the ordered [1,2,3,5,8,9] shelf; the no-swap guard breaks immediately."
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
