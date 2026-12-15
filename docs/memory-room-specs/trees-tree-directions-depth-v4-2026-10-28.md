# Step by Step Directions From a Binary Tree Node to Another — a physical invariant in the Trees wing

The learner watches leo act in seven-room treehouse with a copper robot and route cord, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-step-by-step-directions-from-a-binary-tree-node-to-another
  id: trees-tree-directions-depth-v4-2026-10-28
  source_room_id: prep-trees-step-by-step-directions-from-a-binary-tree-node-to-another
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/trees-tree-directions-depth-v6-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n)
    space: O(h) paths
    friction_model: Find root-to-start and root-to-destination paths, remove their common prefix, replace the start suffix with U moves, then append the destination suffix.
  setting: seven-room treehouse with a copper robot and route cord
  setting_line: seven-room treehouse where Badger follows the recursive branch and Buffer holds the constructed UUR route
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: How many upward moves reach the last shared ancestor before descending to6?
    domain_question: How many upward moves reach the last shared ancestor before descending to6?
    physical_evidence: The shortest route from7 to6 never climbs to root5; the two root paths share prefix L and split at room1.
    reveal: Step by Step Directions From a Binary Tree Node to Another — Common-prefix route conversion
  depth_layout:
    foreground: Root5→(1,2); 1→(3,6); 2→right4; 3→left7. Badger climbs from7 toward3.
    midground: Leo guides the robot along the marked U,U,R route from7 to6.
    background: Buffer holds UUR at destination6; the shortest route from7 never climbs to root5 because the paths split at room1.
  code_stages:
    - zone: foreground
      code_mapping: findPath(root, 7, &startPath); findPath(root, 6, &destPath)
      visible_proof: tree [5,1,2,3,6,null,4,7], start7, dest6 → "UUR". Root5→(1,2); 1→(3,6); 2→right4; 3→left7.
      handoff: Root path to7 is LLL, to6 is LR; common L leaves two U moves plus R, giving UUR.
    - zone: midground
      code_mapping: i := 0; for i < len(startPath) && i < len(destPath) && startPath[i] == destPath[i] { i++ }
      visible_proof: Paths LLL and LR share only first L, which ends at room1.
      handoff: Find root-to-start and root-to-destination paths, remove their common prefix, replace the start suffix with U moves, then append the destination suffix.
    - zone: background
      code_mapping: return strings.Repeat("U", len(startPath)-i) + destPath[i:]
      visible_proof: "From7 go U to3, U to1, then R to6: UUR."
      handoff: Root path to7 is LLL, to6 is LR; common L leaves two U moves plus R, giving UUR.
  causal_inference:
    visual_paradox: The shortest route from7 to6 never climbs to root5; the two root paths share prefix L and split at room1.
    constraint_question: How many upward moves reach the last shared ancestor before descending to6?
    invariant_rule: Find root-to-start and root-to-destination paths, remove their common prefix, replace the start suffix with U moves, then append the destination suffix.
    code_mapping: i := 0; for i < len(startPath) && i < len(destPath) && startPath[i] == destPath[i] { i++ }; return strings.Repeat("U", len(startPath)-i) + destPath[i:]
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Climbing all the way to root5 adds unnecessary moves and gives a longer route.
  anchor:
    technique: Common-prefix route conversion
    performer: leo
    action: Leo guides the robot along the marked U,U,R route from7 to6.
    apparatus: seven-room treehouse with a copper robot and route cord
    expression: The shortest route from7 to6 never climbs to root5; the two root paths share prefix L and split at room1.
  witness: null
  data:
    representation: seven-room treehouse with a copper robot and route cord
    input_sample: tree [5,1,2,3,6,null,4,7], start7, dest6
    worked_trace: Root path to7 is LLL, to6 is LR; common L leaves two U moves plus R, giving UUR.
    solution_target: '"UUR"'
  visible_motion: Leo guides the robot along the marked U,U,R route from7 to6.
  sensory_tells:
    - The copper robot clicks up two ladders.
    - A red route cord brushes the right-hand bridge.
  texture_details:
    - weathered ladder rungs
    - scratched copper shell
    - mossy wood
    - frayed red cord
    - dusty shingles
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
