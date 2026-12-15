# Find Duplicate and Missing — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-find-duplicate-and-missing"
  id: "arrays-find-duplicate-and-missing-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-find-duplicate-and-missing"
  grammar: "v3.1"
  asset_version: "v7"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-find-duplicate-and-missing-depth-v7-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Bit manipulation"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "One linear runway is traversed once: the family team-shirt sorting bench with expected motif plaques, delivered jerseys, and a brass toggle rail"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the family team-shirt sorting bench with expected motif plaques, delivered jerseys, and a brass toggle rail"
  temporal_mode: "three-zone-depth"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Which shirt identity was delivered twice, and which never arrived?"
    domain_question: "What array bitwise-cancellation domain makes matching expected and actual values disappear?"
    physical_evidence: "the template includes one star but the delivery has two soccer shirts and no star shirt; Bruno holds the two unmatched tokens after pair cancellation"
    reveal: "Find Duplicate and Missing — Arrays · Bit manipulation"
  depth_layout:
    foreground: "Matching expected and delivered shirts toggle away in pairs."
    midground: "Bruno holds the unmatched soccer and star motifs after the matched pairs cancel."
    background: "Two delivered soccer shirts stand below a template rail that still includes a star plaque, yet no star jersey arrived."
  implementation_sequence:
    performer: "bruno"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Cancel what appears once in both rows"
        code_mapping: "xorAll:=0; for i:=1;i<=len(nums);i++ { xorAll^=i }; for _,v:=range nums { xorAll^=v }"
        visible_proof: "Matching expected and delivered shirts toggle away in pairs."
        handoff: "For shirts [3,1,3,4,5], XOR with expected 1 through 5 leaves 3 XOR 2."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "Separate the two survivors"
        code_mapping: "rightBit:=xorAll & -xorAll; x,y:=0,0; for i:=1;i<=len(nums);i++ { if i&rightBit!=0 { x^=i } else { y^=i } }; for _,v:=range nums { if v&rightBit!=0 { x^=v } else { y^=v } }"
        visible_proof: "The brass split rail leaves gates 2 and 3 open while Bruno holds their survivor tokens."
        handoff: "The rightmost set bit of xorAll is enough; XOR each expected and delivered value inside its own bit group."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Identify which survivor was delivered twice"
        code_mapping: "for _,v:=range nums { if v==x { return x,y } }; return y,x"
        visible_proof: "Two delivered soccer shirts stand below a template rail that still includes a star plaque, yet no star jersey arrived."
        handoff: "Scan nums for x; return (x,y) if found, otherwise (y,x). Here the result is (3,2)."
  causal_inference:
    visual_paradox: "the template includes one star but the delivery has two soccer shirts and no star shirt; Bruno holds the two unmatched tokens after pair cancellation"
    constraint_question: "Which shirt identity was delivered twice, and which never arrived?"
    invariant_rule: "Expected XOR actual leaves duplicate XOR missing; a set bit partitions them and a scan identifies the delivered duplicate."
    code_mapping: "rightBit:=xorAll & -xorAll; x,y:=0,0; for i:=1;i<=len(nums);i++ { if i&rightBit!=0 { x^=i } else { y^=i } }; for _,v:=range nums { if v&rightBit!=0 { x^=v } else { y^=v } }"
    counterfactual:
      scenario: "Bruno returns the first XOR survivor without checking delivered shirts."
      consequence: "The duplicate and missing values can be returned in the wrong order."
  anchor:
    technique: "XOR cancellation, distinguishing-bit partition, duplicate verification"
    performer: "bruno"
    action: "Bruno toggles matching delivered and expected shirt motifs off the rail."
    apparatus: "the family team-shirt sorting bench with expected motif plaques, delivered jerseys, and a brass toggle rail"
    expression: "Bruno finds a doubled soccer shirt and an absent star shirt by canceling matching team motifs on his brass rail."
  data:
    representation: "Expected motif plaques and delivered jerseys on a brass toggle rail"
    input_sample: "nums=[3,1,3,4,5]"
    solution_target: "(3,2)"
  visible_motion: "Bruno toggles matching delivered and expected shirt motifs off the rail."
  sensory_tells:
    - "The brass toggle rail visibly trembles."
    - "Loose shirt lint floats over the unmatched trays."
  event_effects: []
  trap: "The delivered soccer shirt appears twice in [3,1,3,4,5], so Bruno returns duplicate three and missing star two; Destiny offers two phantom star shirts and an empty soccer hook, swapping the answer."
```

Published after full-size and gallery-size review of the cast, physical action, sample trace, and hotspot placement on 2026-10-30.
