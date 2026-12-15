# Jump Game — a physical array invariant

The learner sees the everyday action before naming the problem or domain. The only performer is a retained LinearBits character; the code cues follow the Go reference solution.

```yaml
room:
  problem: "prep-arrays-jump-game"
  id: "arrays-jump-game-depth-v3-2026-10-27"
  source_room_id: "prep-arrays-jump-game"
  grammar: "v3.1"
  asset_version: "v6"
  reviewed_preview_asset: "/assets/memory-scene-previews/arrays-jump-game-depth-v6-2026-10-28.png"
  publication_state: "published"
  domain: "Arrays · Greedy reachability"
  difficulty: "Medium"
  complexity:
    time: "O(n)"
    space: "O(1)"
    friction_model: "One linear runway or linked track is traversed once: the backyard stepping-stone creek with hop-length ribbons and a brass farthest-reach peg"
  palace_wing: "The Sunlit Linear Pantry & Workshop Runways"
  setting: "the backyard stepping-stone creek with hop-length ribbons and a brass farthest-reach peg"
  temporal_mode: "kinetic-vector"
  style_mode: "hybrid-lore"
  learner_inference:
    problem_name_question: "Can Leo reach the far bank from the first stone?"
    domain_question: "What greedy array reachability domain tracks a boundary instead of enumerating jump routes?"
    physical_evidence: "a stone with no onward hop can be bypassed, but a stone beyond the reach peg cannot even be inspected"
    reveal: "Jump Game — Arrays · Greedy reachability"
  depth_layout:
    foreground: "Leo begins on the accessible near side of the creek."
    midground: "Canonical black-haired Leo smiles and chooses the longer reach from the stone tagged 3 to the final stone tagged 4 over the short reach from the stone tagged 2."
    background: "The ribbon either reaches the bank or ends before the next inaccessible stone."
  implementation_sequence:
    performer: "leo"
    stages:
      - zone: "foreground"
        height_ratio: 0.42
        width_ratio: 0.42
        label: "Start with the first stone reachable"
        code_mapping: "reach:=0; for i:=0;i<=reach && i<len(nums);i++ {"
        visible_proof: "Leo begins on the accessible near side of the creek."
        handoff: "Set reach to zero; the loop may inspect a stone only while i <= reach."
      - zone: "midground"
        height_ratio: 0.68
        width_ratio: 0.68
        label: "Extend the furthest possible landing"
        code_mapping: "if i+nums[i]>reach { reach=i+nums[i] }"
        visible_proof: "Leo delights in choosing the longer reach to index 4 from the accessible stone tagged 3; the stone tagged 0 cannot extend reach."
        handoff: "For [2,3,0,1,4], the stone at index 1 extends reach through the last stone even though the next stone is dead."
      - zone: "background"
        height_ratio: 1
        width_ratio: 1
        label: "Check whether reach covers the far bank"
        code_mapping: "return reach>=len(nums)-1"
        visible_proof: "The ribbon either reaches the bank or ends before the next inaccessible stone."
        handoff: "[3,2,1,0,4] stops short and returns false; the successful row returns true."
  causal_inference:
    visual_paradox: "a stone with no onward hop can be bypassed, but a stone beyond the reach peg cannot even be inspected"
    constraint_question: "Can Leo reach the far bank from the first stone?"
    invariant_rule: "Only stones at or before reach can be inspected; each such stone may extend reach to max(reach,i+nums[i])."
    code_mapping: "if i+nums[i]>reach { reach=i+nums[i] }"
    counterfactual:
      scenario: "Leo scans a stone beyond the reach peg because it has a long ribbon."
      consequence: "The algorithm would claim a jump from a stone he can never stand on."
  anchor:
    technique: "single-pass furthest-reachable-index greedy scan"
    performer: "leo"
    action: "Leo pushes the farthest-reach peg forward from an accessible stepping stone."
    apparatus: "the backyard stepping-stone creek with hop-length ribbons and a brass farthest-reach peg"
    expression: "Leo moves a brass reach peg along a creek path; a folded ribbon from an accessible stone stretches beyond a dead stone."
  data:
    representation: "Creek stepping stones with physical hop-length ribbons at each position"
    input_sample: "nums=[2,3,0,1,4]; blocked=[3,2,1,0,4]"
    solution_target: "true; false"
  visible_motion: "Leo pushes the longer reach tape from the second stone over the dead zero stone to the far bank."
  sensory_tells:
    - "Creek splash ripples freeze beside the active stone."
    - "The extended paper ribbon bends under tension."
  event_effects: []
  subordinate_texture_details:
    - Water ripples
    - Moss fibers
    - Weathered wood grain
    - Paper tape creases
    - Brass peg patina
  trap: "Canonical red-haired horned Destiny peers from the small left shed-wall door beside a blocked 3,2,1,0|4 path; the reach peg stops at zero and the scan exits before the inaccessible final 4."
```

Published after full-size and gallery-size review of the cast, physical action, sample trace, and hotspot placement on 2026-10-30.
