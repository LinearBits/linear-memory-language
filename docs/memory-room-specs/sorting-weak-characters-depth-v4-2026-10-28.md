# The Number of Weak Characters in the Game — a physical invariant in the High-Stakes Trading Floor

The learner inspects a 1:12 LinearBits handcrafted miniature, infers the physical constraint, then reveals the Go mapping. The trace was verified against the local problem brief and stated example.

```yaml
room:
  problem: prep-sorting-the-number-of-weak-characters-in-the-game
  id: sorting-weak-characters-depth-v4-2026-10-28
  source_room_id: prep-sorting-the-number-of-weak-characters-in-the-game
  source_problem_id: prep-sorting-the-number-of-weak-characters-in-the-game
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/sorting-weak-characters-depth-v6-height-lineup-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n log n)
    space: O(1) extra after in-place sort
    friction_model: Sorting attack descending leaves a single maximum-defense value
      to compare during the sweep.
  setting: high-stakes-trading-floor
  setting_line: the High-Stakes Trading Floor attack and defense evaluation
    counter with three candidate cards
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What problem is ness solving with the High-Stakes Trading
      Floor attack and defense evaluation counter with three candidate cards?
    domain_question: Why is C weak while A remains safe even with a lower attack?
    physical_evidence: Low-attack A remains safe while higher-attack C is weak,
      because defense matters independently.
    reveal: The Number of Weak Characters in the Game — sort attack descending and
      compare defense against stronger attacks
  depth_layout:
    foreground: A=(attack 1, defense 5), B=(10,4), and C=(4,3).
    midground: After sorting, B=(10,4) precedes C=(4,3) and A=(1,5). B beats C in
      both stats, but not A in defense.
    background: Only C carries the WEAK seal; the brass counter reads 1. H and
      shorter Tya stand grounded from left to right behind the cards as the
      Sorting height lineup.
  implementation_sequence:
    performer: ness
    stages:
      - zone: foreground
        height_ratio: 0.42
        width_ratio: 0.42
        code_mapping: "sort.Slice(properties, func(i, j int) bool { if properties[i][0] == properties[j][0] { return properties[i][1] < properties[j][1] }; return properties[i][0] > properties[j][0] })"
        visible_proof: A=(attack 1, defense 5), B=(10,4), and C=(4,3).
        handoff: "Full verified input: properties=[[1,5],[10,4],[4,3]]. Target
          weak-character count: 1."
      - zone: midground
        height_ratio: 0.68
        width_ratio: 0.68
        code_mapping: "maxDef, cnt := 0, 0; for _, p := range properties { if p[1] < maxDef { cnt++ } else { maxDef = p[1] } }"
        visible_proof: After sorting, B=(10,4) precedes C=(4,3) and A=(1,5). B beats C
          in both stats, but not A in defense.
        handoff: Track the largest defense seen among already processed higher attacks.
          For tied attacks, ascending defense prevents a false weak
          classification.
      - zone: background
        height_ratio: 1
        width_ratio: 1
        code_mapping: "return cnt"
        visible_proof: Only C carries the WEAK seal; the brass counter reads 1.
        handoff: Return 1 for [(1,5),(10,4),(4,3)]; A is protected by its defense of 5.
  causal_inference:
    visual_paradox: Low-attack A remains safe while higher-attack C is weak, because
      defense matters independently.
    constraint_question: Why is C weak while A remains safe even with a lower attack?
    invariant_rule: Weak means some other card has both strictly larger attack and
      strictly larger defense; ties on attack sort by defense ascending to avoid
      false positives.
    code_mapping: "sort.Slice(properties, func(i, j int) bool { if properties[i][0] == properties[j][0] { return properties[i][1] < properties[j][1] }; return properties[i][0] > properties[j][0] }); maxDef, cnt := 0, 0; for _, p := range properties { if p[1] < maxDef { cnt++ } else { maxDef = p[1] } }; return cnt"
    counterfactual:
      scenario: What if ness ignored the constraint shown in this room?
      consequence: If Ness compares attack alone, A is falsely marked weak; if equal
        attacks put high defense first, tied-attack cards can be falsely marked.
  anchor:
    technique: sort attack descending and compare defense against stronger attacks
    performer: ness
    action: Ness presses a WEAK seal onto candidate C after comparing B and C.
    apparatus: the High-Stakes Trading Floor attack and defense evaluation counter
      with three candidate cards
    expression: Low-attack A remains safe while higher-attack C is weak, because
      defense matters independently.
  witness: null
  data:
    representation: the High-Stakes Trading Floor attack and defense evaluation
      counter with three candidate cards
    input_sample: "Full verified input: properties=[[1,5],[10,4],[4,3]]. Target
      weak-character count: 1."
    solution_target: Return 1 for [(1,5),(10,4),(4,3)]; A is protected by its defense of 5.
  visible_motion: Ness presses a WEAK seal onto candidate C after comparing B and C.
  sensory_tells:
    - The WEAK stamp lands with a soft thud.
    - Brass stat plaques click against their card frames.
  event_effects: []
  subordinate_texture_details:
    - Paper stat-card wear
    - Brass spear fittings
    - Velvet card slots
    - Walnut counter grain
    - Tiny seal scratches
    - Sunlit dust
  trap: null
```

The plate was reviewed at full image size for cast identity, one pivot motion, the sample trace, and at least five subordinate texture details. It remains a local test preview.
