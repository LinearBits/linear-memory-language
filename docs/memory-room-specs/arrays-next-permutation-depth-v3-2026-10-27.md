# Next Permutation — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-next-permutation"
  id: "arrays-next-permutation-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-next-permutation"
  grammar: "v3.1"
  asset_version: "v4"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-next-permutation-depth-v4-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Lexicographic permutation"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "One linear runway or linked track is traversed once: the family refrigerator with five flower magnets, a falling right tail, a swap clasp, and a suffix hinge"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the family refrigerator with five flower magnets, a falling right tail, a swap clasp, and a suffix hinge"
  temporal_mode: "continuous-narrative"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Which flower arrangement comes immediately after the current one?"
    domain_question: "What lexicographic array domain uses a rightmost rise and suffix reversal?"
    physical_evidence: "changing one flower near the right is enough to produce the immediately next arrangement after the falling tail is flipped"
    reveal: "Next Permutation — Arrays · Lexicographic permutation"
  depth_layout:
    foreground: "The orange flower precedes a falling yellow-purple-blue suffix."
    midground: "A brass clasp connects the orange pivot to the purple successor in the tail."
    background: "A long brass hinge sits under only the right-hand tail, ready for its reversal."
  implementation_sequence:
    performer: "tya"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Find the last place the row can rise"
        code_mapping: "i:=len(nums)-2; for i>=0 && nums[i]>=nums[i+1] { i-- }"
        visible_proof: "The orange flower precedes a falling yellow-purple-blue suffix."
        handoff: "Scan i from n-2 leftward while nums[i]>=nums[i+1]. For [1,3,5,4,2], i stops at index 1, whose value is 3."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "Make the smallest possible increase"
        code_mapping: "if i>=0 { j:=len(nums)-1; for nums[j]<=nums[i] { j-- }; nums[i],nums[j]=nums[j],nums[i] }"
        visible_proof: "A brass clasp connects the orange pivot to the purple successor in the tail."
        handoff: "Find j from the right with nums[j]>nums[i], then swap; for the trace this swaps 3 and 4."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Put the suffix into its smallest order"
        code_mapping: "l,r:=i+1,len(nums)-1; for l<r { nums[l],nums[r]=nums[r],nums[l]; l++; r-- }"
        visible_proof: "A long brass hinge sits under only the right-hand tail, ready for its reversal."
        handoff: "[1,3,5,4,2] becomes [1,4,2,3,5]; if no pivot exists, reverse the whole row."
  causal_inference:
    visual_paradox: "changing one flower near the right is enough to produce the immediately next arrangement after the falling tail is flipped"
    constraint_question: "Which flower arrangement comes immediately after the current one?"
    invariant_rule: "The rightmost ascent is the pivot; swapping with the rightmost greater suffix value gives the least increase, and reversing the descending suffix minimizes the tail."
    code_mapping: "if i>=0 { j:=len(nums)-1; for nums[j]<=nums[i] { j-- }; nums[i],nums[j]=nums[j],nums[i] }"
    counterfactual:
      scenario: "Tya swaps the pivot with the largest flower in the tail."
      consequence: "The row increases too much and skips a nearer arrangement."
  anchor:
    technique: "rightmost ascent pivot, rightmost greater successor, suffix reversal"
    performer: "tya"
    action: "Tya swaps the rightmost rising pivot with its smallest larger tail flower."
    apparatus: "the family refrigerator with five flower magnets, a falling right tail, a swap clasp, and a suffix hinge"
    expression: "Tya touches a medium flower on a fridge row whose right-hand flowers fall in size; a clasp links it to the smallest larger flower beyond it."
  data:
    representation: "Five ordered flower magnets on a refrigerator rail with swap and suffix hinges"
    input_sample: "nums=[1,3,5,4,2]"
    solution_target: "[1,4,2,3,5]"
  visible_motion: "Tya swaps the rightmost rising pivot with its smallest larger tail flower."
  sensory_tells:
    - "The brass magnet clasp rings softly."
    - "Frost gathers beside the suffix hinge."
  event_effects: []
  trap: null
```

Published after full-size and gallery-size review of the cast, physical action, sample trace, and hotspot placement on 2026-10-30.
