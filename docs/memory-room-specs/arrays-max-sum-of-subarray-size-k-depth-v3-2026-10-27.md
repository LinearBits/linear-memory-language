# Maximum Sum of Subarray of Size K — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-max-sum-of-subarray-size-k"
  id: "arrays-max-sum-of-subarray-size-k-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-max-sum-of-subarray-size-k"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-max-sum-of-subarray-size-k-depth-v6-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Fixed sliding window"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "One linear runway or linked track is traversed once: the family picnic fruit row with a rigid basket frame, hanging weight cup, and peak latch"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the family picnic fruit row with a rigid basket frame, hanging weight cup, and peak latch"
  temporal_mode: "kinetic-vector"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Which fixed-size adjacent fruit group weighs the most?"
    domain_question: "What array sliding-window domain updates a group by changing only two edges?"
    physical_evidence: "the frame’s total updates after only its two edge baskets change, while a heavier earlier group remains remembered"
    reveal: "Maximum Sum of Subarray of Size K — Arrays · Fixed sliding window"
  depth_layout:
    foreground: "The first four numbered baskets 1,4,2,10 form a complete initial group."
    midground: "Ben slides the same four-slot frame so the old 2 exits and the new 20 enters."
    background: "The final framed values 3,1,0,20 weigh 24 on the separate brass latch."
  implementation_sequence:
    performer: "ben"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Weigh the first complete group"
        code_mapping: "if len(nums)<k { return 0 }; sum:=0; for i:=0;i<k;i++ { sum+=nums[i] }; best:=sum"
        visible_proof: "One wooden frame encloses a contiguous group of the same width throughout."
        handoff: "If fewer than k baskets exist, return zero under the reference contract."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "Remove the old edge and add the new edge"
        code_mapping: "for i:=k;i<len(nums);i++ { sum+=nums[i]-nums[i-k]"
        visible_proof: "Ben slides the frame so one left basket exits and one right basket enters."
        handoff: "For each i from k onward, add nums[i] and subtract nums[i-k]."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Keep the heaviest group seen"
        code_mapping: "if sum>best { best=sum } }; return best"
        visible_proof: "The separate brass latch preserves a heavier prior frame weight."
        handoff: "For [1,4,2,10,2,3,1,0,20] and k=4, the answer is 24."
  causal_inference:
    visual_paradox: "the frame’s total updates after only its two edge baskets change, while a heavier earlier group remains remembered"
    constraint_question: "Which fixed-size adjacent fruit group weighs the most?"
    invariant_rule: "A window of exactly k items updates by adding the entering right item and subtracting the leaving left item; only complete windows compete."
    code_mapping: "for i:=k;i<len(nums);i++ { sum+=nums[i]-nums[i-k]"
    counterfactual:
      scenario: "Ben admits a new basket without releasing the old left basket."
      consequence: "The frame grows beyond k and its sum is invalid."
  anchor:
    technique: "fixed-width sliding sum with outgoing subtraction and incoming addition"
    performer: "ben"
    action: "Ben shifts one rigid window frame to admit the next fruit basket."
    apparatus: "the family picnic fruit row with a rigid basket frame, hanging weight cup, and peak latch"
    expression: "Ben slides a fixed-width picnic frame along a row of fruit baskets; one basket leaves as another enters, while the peak latch holds a heavier earlier group."
  data:
    representation: "A row of weighted fruit beneath a rigid basket frame spanning k positions"
    input_sample: "nums=[1,4,2,10,2,3,1,0,20]; k=4"
    solution_target: "24"
  visible_motion: "Ben shifts one rigid window frame to admit the next fruit basket."
  sensory_tells:
    - "Fruit brushes the timber frame."
    - "The brass weight cup trembles."
  event_effects: []
  trap: "Destiny peeks from the cobwebbed side door beside a short row of fewer than k baskets: no complete frame can be weighed, so return zero."
```

Published after full-size and gallery-size review of the cast, physical action, sample trace, and hotspot placement on 2026-10-30.
