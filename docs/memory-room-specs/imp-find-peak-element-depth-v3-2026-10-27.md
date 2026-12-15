# Find Peak Element — a physical invariant

Find Peak Element uses Tya as the scene owner. Tya never sees every height during search yet a single downhill comparison guarantees a peak remains on one side.

```yaml
room:
  problem: "imp-54-find-peak-element"
  id: "imp-find-peak-element-depth-v3-2026-10-27"
  source_room_id: "imp-54-find-peak-element"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/imp-find-peak-element-depth-v4-2026-10-29.png"
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(log n)"
    space: "O(1)"
    friction_model: "If nums[mid]>nums[mid+1], a peak exists at or left of mid; otherwise a peak exists right of mid. Continue until lo==hi."
  setting: "sunlit-pantry-mountain-slope-blocks"
  setting_line: "a sunlit miniature terrain shelf with seven height blocks 1,2,1,3,5,6,4, a slope hinge, and a peak flag at index five"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "granular clay mountain surfaces"
    - "brass slope hinge scratches"
    - "chalk index marks"
    - "sunlit dust between blocks"
    - "tiny felt flag seam"
  learner_inference:
    problem_name_question: "Why can one midpoint-to-next slope comparison discard half the terrain?"
    domain_question: "Why can one midpoint-to-next slope comparison discard half the terrain?"
    physical_evidence: "a sunlit miniature terrain shelf with seven height blocks 1,2,1,3,5,6,4, a slope hinge, and a peak flag at index five"
    reveal: "Find Peak Element — Binary Search"
  depth_layout:
    foreground: "Tya lays seven height blocks and marks the two outside positions as below all heights."
    midground: "She compares adjacent midpoint heights and keeps the side with a guaranteed peak."
    background: "The search meets at index five, height six, and a peak flag stands there."
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "lo,hi:=0,len(nums)-1"
        visible_proof: "Tya marks the full terrain range from index zero to six."
        handoff: "The sample also has a valid peak at index one, but binary search lands at index five."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for lo<hi { mid:=lo+(hi-lo)/2; if nums[mid]>nums[mid+1] { hi=mid } else { lo=mid+1 } }"
        visible_proof: "Tya tests the short slope between neighboring blocks and halves the range."
        handoff: "Compare nums[mid] with nums[mid+1], not distant heights."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return lo"
        visible_proof: "Tya plants a flag above the block marked six at index five."
        handoff: "Return index five, whose value six exceeds neighbors five and four."
  causal_inference:
    visual_paradox: "Tya never sees every height during search yet a single downhill comparison guarantees a peak remains on one side"
    constraint_question: "Why can one midpoint-to-next slope comparison discard half the terrain?"
    invariant_rule: "If nums[mid]>nums[mid+1], a peak exists at or left of mid; otherwise a peak exists right of mid. Continue until lo==hi."
    code_mapping: "if nums[mid]>nums[mid+1] { hi=mid } else { lo=mid+1 }"
    counterfactual:
      scenario: "What if Tya discarded the downhill side when mid was taller than mid+1?"
      consequence: "She could throw away the nearby peak at mid or farther left."
  anchor:
    technique: "binary search on adjacent slope"
    performer: "tya"
    action: "Tya tilts a short slope hinge between midpoint and next block to choose the peak side."
    apparatus: "a sunlit miniature terrain shelf with seven height blocks 1,2,1,3,5,6,4, a slope hinge, and a peak flag at index five"
    expression: "Tya never sees every height during search yet a single downhill comparison guarantees a peak remains on one side"
  witness: null
  data:
    representation: "a sunlit miniature terrain shelf with seven height blocks 1,2,1,3,5,6,4, a slope hinge, and a peak flag at index five"
    input_sample: "nums=[1,2,1,3,5,6,4]"
    solution_target: "index 5 (index 1 also valid)"
  visible_motion: "Only the middle Tya echo performs the active step: Tya tilts a short slope hinge between midpoint and next block to choose the peak side. The earlier and final echoes remain frozen."
  sensory_tells:
    - "The slope hinge rocks downhill with a small click."
    - "The peak flag flutters in a brief skylight breeze."
  event_effects:
    - event: "Plant the peak flag"
      evidence: "Tya plants a flag above the block marked six at index five."
      effect: "When lo==hi, that index is a valid strict peak."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
