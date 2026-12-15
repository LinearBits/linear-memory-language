# Remove Duplicates in Place — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-remove-duplicates-in-place"
  id: "arrays-remove-duplicates-in-place-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-remove-duplicates-in-place"
  grammar: "v3.1"
  asset_version: "v3"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-remove-duplicates-in-place-depth-v3-2026-10-27.png"
  publication_state: "test"
  domain: "Arrays · Sorted two-pointer compaction"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "One linear runway or linked track is traversed once: the family cup shelf with equal patterns adjacent and separate read and write clips"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the family cup shelf with equal patterns adjacent and separate read and write clips"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "How many different cup patterns fit in the valid front of one shelf?"
    domain_question: "What sorted-array compaction domain recognizes repeats through adjacent comparison?"
    physical_evidence: "many repeated cups stay in the row while only one of each adjacent pattern joins a short valid front prefix"
    reveal: "Remove Duplicates in Place — Arrays · Sorted two-pointer compaction"
  depth_layout:
    foreground: "Blue flowers, a lemon, roses, and leaves appear in neighboring groups."
    midground: "Ness touches the first rose at the boundary after the lemon group."
    background: "A later leaf group waits to contribute one distinct cup after the rose group."
  implementation_sequence:
    performer: "ness"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Use sorted neighbors to recognize repeats"
        code_mapping: "if len(nums)==0 { return 0 }; w:=1; for i:=1;i<len(nums);i++ {"
        visible_proof: "Blue flowers, a lemon, roses, and leaves appear in neighboring groups."
        handoff: "An empty array returns zero; otherwise the first item is already unique and w starts at one."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "Copy only a new pattern to the compact front"
        code_mapping: "if nums[i]!=nums[i-1] { nums[w]=nums[i]; w++ }"
        visible_proof: "Ness touches the first rose at the boundary after the lemon group."
        handoff: "Compare nums[i] to nums[i-1], not to an arbitrary seen set; this relies on sorted input."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Return the live prefix length"
        code_mapping: "return w"
        visible_proof: "A later leaf group waits to contribute one distinct cup after the rose group."
        handoff: "[1,1,2,3,3,3,5,5] returns 4 and starts [1,2,3,5]."
  causal_inference:
    visual_paradox: "many repeated cups stay in the row while only one of each adjacent pattern joins a short valid front prefix"
    constraint_question: "How many different cup patterns fit in the valid front of one shelf?"
    invariant_rule: "Equal values are adjacent; nums[i]!=nums[i-1] marks a new distinct value to write at w, and only the first w positions are valid."
    code_mapping: "if nums[i]!=nums[i-1] { nums[w]=nums[i]; w++ }"
    counterfactual:
      scenario: "Ness treats every repeated rose as a new group."
      consequence: "The returned prefix repeats values and its length is too large."
  anchor:
    technique: "sorted adjacent comparison with in-place write pointer"
    performer: "ness"
    action: "Ness moves only the first cup of a newly encountered pattern toward the compact front."
    apparatus: "the family cup shelf with equal patterns adjacent and separate read and write clips"
    expression: "Ness moves the first rose-pattern cup at a family shelf while identical neighbors stay in place and the compact front waits."
  data:
    representation: "Adjacent patterned cups on a shelf with separate read and write clips"
    input_sample: "nums=[1,1,2,3,3,3,5,5]"
    solution_target: "return 4; prefix [1,2,3,5]"
  visible_motion: "Ness moves only the first cup of a newly encountered pattern toward the compact front."
  sensory_tells:
    - "A ceramic cup gives a muted shelf click."
    - "Fine pantry dust shifts behind the cup."
  event_effects: []
  trap: null
```

This candidate remains a local test preview. Full and card-size review checks the cast, physical action, sample trace, and hotspot placement.
