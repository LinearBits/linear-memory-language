# Find First and Last Position of Element in Sorted Array — a physical invariant

Find First and Last Position of Element in Sorted Array uses Tya as the scene owner. two equal 8 jars form one visible block, and separate lower/upper searches clamp its exact first and last indices 3 and 4.

```yaml
room:
  problem: "imp-53-find-first-and-last-position-of-element-in-sorte"
  id: "imp-first-last-position-depth-v3-2026-10-27"
  source_room_id: "imp-53-find-first-and-last-position-of-element-in-sorte"
  grammar: "v3.1"
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/imp-first-last-position-depth-v5-2026-10-29.png
  publication_state: "test"
  difficulty: "Medium"
  complexity:
    time: "O(log n)"
    space: "O(1)"
    friction_model: "Find the first index with value>=target and first with value>target; if the first is target, return [first,upper-1], otherwise [-1,-1]."
  setting: "sunlit-pantry-duplicate-number-bookends"
  setting_line: "a sunlit pantry shelf with sorted number jars 5,7,7,8,8,10, a target-eight marker, and two brass bookend calipers"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  texture_details:
    - "glass jar seam glints"
    - "brass caliper scuffs"
    - "chalk index numbers"
    - "pine shelf grain"
    - "flour dust behind the jars"
  learner_inference:
    problem_name_question: "How does Tya find both ends of a duplicate run without scanning through the run?"
    domain_question: "How does Tya find both ends of a duplicate run without scanning through the run?"
    physical_evidence: "a sunlit pantry shelf with sorted number jars 5,7,7,8,8,10, a target-eight marker, and two brass bookend calipers"
    reveal: "Find First and Last Position of Element in Sorted Array — Binary Search"
  depth_layout:
    foreground: "Tya lays six sorted jars under index marks and points to target eight."
    midground: "She finds first ≥8 and first >8 with two midpoint calipers."
    background: "Brass bookends clamp the 8 run at indices three and four."
  code_recovery:
    - zone: "foreground"
      code_mapping: "first:=sort.Search(len(nums),func(i int)bool{return nums[i]>=target})"
      visible_proof: "Tya locates the first jar that is at least eight."
    - zone: "midground"
      code_mapping: "end:=sort.Search(len(nums),func(i int)bool{return nums[i]>target})"
      visible_proof: "Tya sets a second caliper at the first jar greater than eight."
    - zone: "background"
      code_mapping: "if first==len(nums)||nums[first]!=target { return []int{-1,-1} }; return []int{first,end-1}"
      visible_proof: "Tya points to indices three and four between two brass bookends."
  causal_inference:
    visual_paradox: "two equal 8 jars form one visible block, and separate lower/upper searches clamp its exact first and last indices 3 and 4"
    constraint_question: "How does Tya find both ends of a duplicate run without scanning through the run?"
    invariant_rule: "Find the first index with value>=target and first with value>target; if the first is target, return [first,upper-1], otherwise [-1,-1]."
    code_mapping: "first:=lowerBound(target); end:=upperBound(target); return []int{first,end-1}"
    counterfactual:
      scenario: "What if Tya used one arbitrary binary-search hit for both ends?"
      consequence: "She could return a middle duplicate instead of the first or last position."
  anchor:
    technique: "lower-bound and upper-bound binary searches"
    performer: "tya"
    action: "Tya slides two independent midpoint calipers to bracket the target's duplicate run."
    apparatus: "a sunlit pantry shelf with sorted number jars 5,7,7,8,8,10, a target-eight marker, and two brass bookend calipers"
    expression: "two equal 8 jars form one visible block, and separate lower/upper searches clamp its exact first and last indices 3 and 4"
  witness: null
  data:
    representation: "a sunlit pantry shelf with sorted number jars 5,7,7,8,8,10, a target-eight marker, and two brass bookend calipers"
    input_sample: "nums=[5,7,7,8,8,10], target=8"
    solution_target: "[3,4]"
  visible_motion: "Tya moves the right caliper to the first value above eight while the left caliper remains at the first eight."
  sensory_tells:
    - "The left caliper clicks against the first 8 jar."
    - "The right caliper stops just before the 10 jar with a light metal tick."
  event_effects:
    - event: "Return the closed target range"
      evidence: "Tya points to indices three and four between two brass bookends."
      effect: "If the lower-bound jar is not target, return two -1 markers."
  trap: "For alternate target 6 absent from sorted 5,7,7,8,8,10, Destiny claims the neighboring 7 run; the guard returns [-1,-1]."
```

The generated 1536×1024 plate is a local test candidate. The trace carries the exact catalog input and output while two physical calipers bound the duplicate run.
