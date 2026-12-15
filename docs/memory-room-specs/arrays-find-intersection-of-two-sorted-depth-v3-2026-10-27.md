# Find Intersection of Two Sorted Arrays — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-find-intersection-of-two-sorted"
  id: "arrays-find-intersection-of-two-sorted-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-find-intersection-of-two-sorted"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-find-intersection-of-two-sorted-depth-v4-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Two pointers"
  difficulty: "Easy"
  complexity:
    time: "O(m+n)"
    space: "O(matches) output"
    friction_model: "One linear runway or linked track is traversed once: the sunlit jam pantry with two already size-sorted jar rails and a shared matching tray"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the sunlit jam pantry with two already size-sorted jar rails and a shared matching tray"
  temporal_mode: "before-after-echo"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Which jars are present in both sorted pantry rows?"
    domain_question: "What two-pointer array domain can skip the smaller current jar safely?"
    physical_evidence: "Tya discards a shorter jar without checking every later jar, while matched jars leave both rows together"
    reveal: "Find Intersection of Two Sorted Arrays — Arrays · Two pointers"
  depth_layout:
    foreground: "Tya can compare one current jar from each ordered row."
    midground: "Tya slides the smaller first-row 1 into the discard cubby while the second-row 2 stays under its window."
    background: "An after-echo tray holds the eventual matched jars 2,3,5."
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Look at the two current jars"
        code_mapping: "i,j:=0,0; out:=[]int{}"
        visible_proof: "Tya can compare one current jar from each ordered row."
        handoff: "Start i and j at zero; stop when either row is exhausted."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "Advance the smaller side"
        code_mapping: "if a[i]<b[j] { i++ } else { j++ }"
        visible_proof: "The first-row 1 enters a discard cubby while the second-row 2 remains under its brass window."
        handoff: "Advance i when a[i] is smaller; otherwise advance j. Never move the larger side first."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Take one jar from both rows on equality"
        code_mapping: "if a[i]==b[j] { out=append(out,a[i]); i++; j++ }; return out"
        visible_proof: "The separate after-echo tray holds exactly 2,3,5, one copy per matched pair."
        handoff: "[1,2,2,3,5] intersect [2,3,3,5,6] produces [2,3,5]."
  causal_inference:
    visual_paradox: "Tya discards a shorter jar without checking every later jar, while matched jars leave both rows together"
    constraint_question: "Which jars are present in both sorted pantry rows?"
    invariant_rule: "If sorted heads differ, the smaller cannot match a later item in the other row; equality emits one copy and consumes both."
    code_mapping: "if a[i]<b[j] { i++ } else { j++ }"
    counterfactual:
      scenario: "Tya advances the larger head first when the two jars differ."
      consequence: "A smaller valid match can be skipped forever."
  anchor:
    technique: "sorted two-pointer intersection with matched-copy multiplicity"
    performer: "tya"
    action: "Tya advances only the row whose current jar is smaller."
    apparatus: "the sunlit jam pantry with two already size-sorted jar rails and a shared matching tray"
    expression: "Tya slides the shorter jam jar past one brass window while the other sorted row waits under its fixed window."
  data:
    representation: "Two size-sorted glass jar rails beside a shared matching tray"
    input_sample: "a=[1,2,2,3,5]; b=[2,3,3,5,6]"
    solution_target: "[2,3,5]"
  visible_motion: "Tya advances only the row whose current jar is smaller."
  sensory_tells:
    - "Glass lids ring slightly at a match."
    - "Pantry dust trails the moving comparison window."
  event_effects: []
  trap: null
```

Published after full-size and gallery-size review of the cast, physical action, sample trace, and hotspot placement on 2026-10-30.
