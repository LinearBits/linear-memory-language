# Recursive Binary Search — a physical invariant

Recursive Binary Search uses Tya as the scene owner. each helper sees only half the jars, yet the returned index still names the original full shelf

```yaml
room:
  problem: "binary-search-recursive"
  id: "binary-search-recursive-depth-v3-2026-10-27"
  source_room_id: "binary-search-recursive"
  grammar: "v3.1"
  asset_version: v6
  reviewed_preview_asset: "/assets/memory-scene-previews/binary-search-recursive-depth-v6-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(log n)"
    space: "O(log n) call stack"
    friction_model: "At each recursive call compare the middle jar with the target, recurse only into the possible half, and return the found original index or -1 when lo>hi."
  setting: "sunlit-linear-pantry-binary-search-recursive"
  setting_line: "a sunlit linear pantry with six sorted numbered jars -1,0,3,5,9,12 and nested half-shelf frames passed from one Tya time echo to the next"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  texture_details:
    - "glass jar reflections"
    - "pencil index ticks"
    - "brass frame thumb wear"
    - "pink felt hoodie seams"
    - "sunlit paper dust"
  learner_inference:
    problem_name_question: "How does Tya pass a smaller inclusive interval to a helper without losing the original index?"
    domain_question: "How does Tya pass a smaller inclusive interval to a helper without losing the original index?"
    physical_evidence: "a sunlit linear pantry with six sorted numbered jars -1,0,3,5,9,12 and nested half-shelf frames passed from one Tya time echo to the next"
    reveal: "Recursive Binary Search — recursive inclusive binary search"
  depth_layout:
    foreground: "The first frame covers all six jars and midpoint index 2 holds 3."
    midground: "Target 5 is greater than 3, then less than index 4's 9, leaving only index 3."
    background: "The last frame surrounds jar 5 at original index 3."
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "lo,hi:=0,len(nums)-1; mid:=lo+(hi-lo)/2"
        visible_proof: "Tya braces the frame around all jars."
        handoff: "At mid 2, jar 3 is lower than target 5."
      - zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "if nums[mid]<target { return rec(mid+1,hi) }; if nums[mid]>target { return rec(lo,mid-1) }"
        visible_proof: "Tya slides the frame to 3..5, then 3..3."
        handoff: "rec(0,5)→rec(3,5) at mid 4 value 9→rec(3,3)."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "if lo>hi { return -1 }; if nums[mid]==target { return mid }"
        visible_proof: "Tya hands index 3 back through the nested frames."
        handoff: "Jar 5 is at index 3; target 2 would reach lo>hi and return -1."
  causal_inference:
    visual_paradox: "each helper sees only half the jars, yet the returned index still names the original full shelf"
    constraint_question: "How does Tya pass a smaller inclusive interval to a helper without losing the original index?"
    invariant_rule: "At each recursive call compare the middle jar with the target, recurse only into the possible half, and return the found original index or -1 when lo>hi."
    code_mapping: "mid:=lo+(hi-lo)/2; if nums[mid]==target { return mid }"
    counterfactual:
      scenario: "What if Tya recursed into both halves after every comparison?"
      consequence: "The algorithm would lose logarithmic work and could revisit excluded jars."
  anchor:
    technique: "recursive inclusive binary search"
    performer: "tya"
    action: "Tya checks one midpoint and passes only the viable half-shelf to the next helper."
    apparatus: "a sunlit linear pantry with six sorted numbered jars -1,0,3,5,9,12 and nested half-shelf frames passed from one Tya time echo to the next"
    expression: "each helper sees only half the jars, yet the returned index still names the original full shelf"
  witness: null
  data:
    representation: "a sunlit linear pantry with six sorted numbered jars -1,0,3,5,9,12 and nested half-shelf frames passed from one Tya time echo to the next"
    input_sample: "nums=[-1,0,3,5,9,12], target=5"
    solution_target: "3"
  visible_motion: "Canonical ponytailed child Tya in her pink T hoodie and chunky pink sneakers passes the frame from the full six-jar range to [3,5], then delights at jar 5 at index 3. Only the middle Tya echo performs the active step; the earlier and final echoes remain frozen."
  sensory_tells:
    - "At index3, tiny Destiny opens the found-value return hatch."
    - "Each half-shelf frame clicks into a narrower brass slot."
    - "The found jar taps once as index 3 is handed back."
  event_effects:
    - event: "Return found or missing"
      evidence: "Tya hands index 3 back through the nested frames."
      effect: "At each recursive call compare the middle jar with the target, recurse only into the possible half, and return the found original index or -1 when lo>hi."
  trap: null
```

The generated 1536×1024 plate is a local test candidate. The interactive stages carry the exact catalog input and output while the miniature props keep the invariant readable at card size.
