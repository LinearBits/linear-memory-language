# Quick Sort — a physical invariant in the Arrays wing

The learner first sees bruno act in the family luggage packing counter with a red-ribbon pivot suitcase, then infers the problem and domain before revealing the Go implementation. The miniature shows the sample values and the physical code cues at card size.

```yaml
room:
  problem: "quick-sort"
  id: "arrays-quick-sort-depth-v3-2026-10-27"
  source_room_id: "quick-sort"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-quick-sort-depth-v5-2026-10-28.png"
  publication_state: "published"
  difficulty: "Medium"
  complexity:
    time: "O(n log n) average; O(n²) worst"
    space: "O(log n) average explicit stack; O(n) worst"
    friction_model: "Each partition walks its active luggage row once; balanced pivot splits make logarithmic tiers, while an extreme pivot can force a full chain."
  setting: "sunlit-linear-pantry-workshop"
  setting_line: "the family luggage packing counter with a red-ribbon pivot suitcase"
  temporal_mode: "before-after-echo"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "What role does the red-ribbon case play in ordering the line?"
    domain_question: "Which sort partitions around a pivot before solving two sides?"
    physical_evidence: "The ribbon suitcase gains its final place before either side is internally sorted."
    reveal: "Quick Sort — Partition sorting"
  depth_layout:
    foreground: "An explicit range stack releases [lo,hi], and the far-right red-ribbon suitcase supplies one fixed comparison weight."
    midground: "The cases 2 and 1 move strictly left of tail pivot 3; 5,9,8 remain on the other side."
    background: "Bruno seats pivot 3 at index 2 between unfinished ranges [2,1] and [5,9,8], which go back onto the stack."
  implementation_sequence:
    performer: "bruno"
    stages:
      -
        zone: "foreground"
        height_ratio: 0.55
        width_ratio: 0.55
        code_mapping: "stack := [][2]int{{0,len(nums)-1}}; for len(stack)>0 { r:=stack[len(stack)-1]; stack=stack[:len(stack)-1]; lo,hi:=r[0],r[1]; if lo>=hi { continue }; pivot:=nums[hi]; i:=lo"
        visible_proof: "The top range ticket leaves a brass LIFO rack; its far-right red-ribbon suitcase supplies the pivot weight."
        handoff: "Only a nontrivial popped range proceeds to the fixed tail-pivot comparison."
      -
        zone: "midground"
        height_ratio: 0.75
        width_ratio: 0.75
        code_mapping: "for j:=lo; j<hi; j++ { if nums[j]<pivot { nums[i],nums[j]=nums[j],nums[i]; i++ } }"
        visible_proof: "Only cases 2 and 1 cross the store boundary ahead of pivot 3."
        handoff: "Every case before i is < pivot; cases from i through j-1 are >= pivot."
      -
        zone: "background"
        height_ratio: 1
        width_ratio: 1
        code_mapping: "nums[i],nums[hi]=nums[hi],nums[i]; stack=append(stack,[2]int{i+1,hi}); stack=append(stack,[2]int{lo,i-1})"
        visible_proof: "The ribbon suitcase 3 lands at index 2 while unfinished right [5,9,8] and left [2,1] tickets wait on the LIFO rack; a separate final echo reads 1,2,3,5,8,9."
        handoff: "First partition [2,1,3,5,9,8] fixes 3; push right then left so [2,1] is processed next."
  causal_inference:
    visual_paradox: "The ribbon suitcase gains its final place before either side is internally sorted."
    constraint_question: "Why does placing the pivot between lighter and heavier cases let the two sides be solved independently?"
    invariant_rule: "Iterative Lomuto partition keeps values < pivot before store index and values >= pivot after; seating the pivot fixes its final index before the stack processes the two sides."
    code_mapping: "for j:=lo; j<hi; j++ { if nums[j]<pivot { nums[i],nums[j]=nums[j],nums[i]; i++ } }"
    counterfactual:
      scenario: "What if Bruno put a heavier suitcase into the left partition?"
      consequence: "The pivot could no longer be in its final sorted position and recursive work on each side would not repair the cross-boundary error."
  anchor:
    technique: "Partition sorting"
    performer: "bruno"
    action: "Bruno seats red-ribbon pivot suitcase 3 at index 2 after the strict-less scan."
    apparatus: "the family luggage packing counter with a red-ribbon pivot suitcase"
    expression: "The ribbon suitcase gains its final place before either side is internally sorted."
  witness: null
  data:
    representation: "the family luggage packing counter with a red-ribbon pivot suitcase"
    input_sample: "[5,2,8,1,9,3]"
    solution_target: "[1,2,3,5,8,9]"
  worked_trace:
    input: "[5,2,8,1,9,3]"
    three_stages:
      - "Pop [0,5] and fix tail pivot 3; strict comparisons move 2 and 1 left."
      - "Final pivot swap gives [2,1,3,5,9,8], with 3 fixed at index 2."
      - "Push right [3,5] then left [0,1]; later partitions yield [1,2,3,5,8,9]."
    expected_result: "[1,2,3,5,8,9]"
  visible_motion: "Bruno seats red-ribbon pivot suitcase 3 at index 2 after the strict-less scan."
  sensory_tells:
    - "The brass luggage scale rings."
    - "Worn suitcase dust puffs at the moving bag."
  event_effects: []
  trap: null
```

This 1:12 LinearBits handcrafted miniature was reviewed at full image size for canonical cast, one active motion, and the shown invariant. It is published after gallery-size review.
