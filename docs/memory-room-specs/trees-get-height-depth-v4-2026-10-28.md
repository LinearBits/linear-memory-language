# Get Tree Height — a physical invariant in the Trees wing

The learner sees leo act in garden birdhouse tree with a blue measuring ribbon, infers the problem and method, then reveals the verified Go implementation. The frozen plate has one active motion; the interactive cues preserve the full sample and answer.

```yaml
room:
  problem: "prep-trees-get-height"
  id: "trees-get-height-depth-v4-2026-10-28"
  source_room_id: "prep-trees-get-height"
  grammar: "v3.1"
  asset_version: "v5"
  reviewed_preview_asset: "/assets/memory-scene-previews/trees-get-height-depth-v5-rug-2026-10-29.png"
  publication_state: "test"
  difficulty: "Easy"
  complexity:
    time: "O(n)"
    space: "O(h) recursion"
    friction_model: "Each house asks only its two children and sends one longest-downward count upward."
  setting: "garden birdhouse tree with a blue measuring ribbon"
  setting_line: "garden birdhouse tree with a blue measuring ribbon"
  temporal_mode: "three-zone-depth"
  style_mode: "grounded-physical"
  learner_inference:
    problem_name_question: "How many birdhouses lie on the longest downward path?"
    domain_question: "Why does each parent need only the taller child height?"
    physical_evidence: "The right side has three visible houses, yet only the leftmost descent determines the whole height."
    reveal: "Get Tree Height — Post-order maximum depth"
  depth_layout:
    foreground: "Seven birdhouses occupy root1, children2 and3, lower4,5,6, and deep7 below4."
    midground: "Leo pulls a blue tape along1→2→4→7."
    background: "A four-notch counter confirms height4, counting houses rather than edges."
  code_stages:
    -
      zone: "foreground"
      code_mapping: "if root == nil { return 0 }"
      visible_proof: "Tree [1,2,3,4,5,null,6,7] has target height4 along1-2-4-7."
      handoff: "An empty tree has height0."
    -
      zone: "midground"
      code_mapping: "l := getHeight(root.Left); r := getHeight(root.Right)"
      visible_proof: "Left subtree under2 reports3 and right subtree under3 reports2."
      handoff: "Post-order returns child heights before parent chooses."
    -
      zone: "background"
      code_mapping: "if l > r { return l + 1 }; return r + 1"
      visible_proof: "Root1 chooses left3 and adds itself, producing4."
      handoff: "Count nodes, not branch edges."
  causal_inference:
    visual_paradox: "The right side has three visible houses, yet only the leftmost descent determines the whole height."
    constraint_question: "Why can root1 ignore the shorter child height after comparing both?"
    invariant_rule: "Height at a node is one plus max(left height,right height), with empty child height0."
    code_mapping: "l := getHeight(root.Left); r := getHeight(root.Right); if l > r { return l + 1 }; return r + 1"
    counterfactual:
      scenario: "What if the decisive invariant were ignored?"
      consequence: "If Leo added both child heights, he would count multiple branches as one path and inflate the answer."
  anchor:
    technique: "Post-order maximum depth"
    performer: "leo"
    action: "Leo draws a tape taut beside birdhouse7 to complete a four-house path."
    apparatus: "garden birdhouse tree with a blue measuring ribbon"
    expression: "The right side has three visible houses, yet only the leftmost descent determines the whole height."
  witness: null
  data:
    representation: "garden birdhouse tree with a blue measuring ribbon"
    input_sample: "tree [1,2,3,4,5,null,6,7]"
    worked_trace: "7 returns1; 4 returns2; 2 returns3; right3 returns2; root1 returns max(3,2)+1=4."
    solution_target: "height4 nodes along1→2→4→7"
  visible_motion: "Leo draws a tape taut beside birdhouse7 to complete a four-house path."
  sensory_tells:
    - "Pollen dust floats around the tape."
    - "A birdhouse bell gives a soft vibration."
  texture_details:
    - "blue tape frayed edge"
    - "mossy birdhouse roofs"
    - "wood grain on house plaques"
    - "stitched olive jacket cuff"
    - "tiny bell patina"
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, numeric trace, one active motion, and the causal rule. It remains a local test preview.
