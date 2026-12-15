# N-ary Tree Diameter — a physical invariant in the Trees wing

The learner watches leo act in chandelier workshop with eight numbered glass bulbs, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-trees-nary-tree-diameter
  id: trees-nary-diameter-depth-v4-2026-10-28
  source_room_id: prep-trees-nary-tree-diameter
  grammar: v3.1
  asset_version: v5
  reviewed_preview_asset: /assets/memory-scene-previews/trees-nary-diameter-depth-v5-rug-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(n²) worst case with repeated height calls
    space: O(h) recursion
    friction_model: At each node, the two tallest child chains make a path through that node; compare it with diameters wholly inside children.
  setting: chandelier workshop with eight numbered glass bulbs
  setting_line: chandelier workshop with eight numbered glass bulbs
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: At which branching bulb can the two longest downward arms combine?
    domain_question: At which branching bulb can the two longest downward arms combine?
    physical_evidence: The longest route avoids root1 and ends at bulbs8 and7 across junction2.
    reveal: N-ary Tree Diameter — Two tallest child branches
  depth_layout:
    foreground: Eight bulbs form one n-ary tree.
    midground: Leo pulls the pink cord taut from bulb8 through2 to bulb7.
    background: The longest route avoids root1 and ends at bulbs8 and7 across junction2.
  code_stages:
    - zone: foreground
      code_mapping: if root == nil { return 0 }
      visible_proof: tree 1→2; 2→(3,4,5); 3→6; 4→7; 6→8 → 5 edges. Eight bulbs form one n-ary tree.
      handoff: The route 8–6–3–2–4–7 has five edges; root1 and bulb5 lie outside.
    - zone: midground
      code_mapping: h := getHeight(child); if h > first { second = first; first = h } else if h > second { second = h }
      visible_proof: Child3 reaches8 in two more edges; child4 reaches7 in one.
      handoff: At each node, the two tallest child chains make a path through that node; compare it with diameters wholly inside children.
    - zone: background
      code_mapping: through := first + second + 2; best = max(best, through, getDiameter(child))
      visible_proof: Cord 8→6→3→2→4→7 spans5 edges, beating the route through root1.
      handoff: The route 8–6–3–2–4–7 has five edges; root1 and bulb5 lie outside.
  causal_inference:
    visual_paradox: The longest route avoids root1 and ends at bulbs8 and7 across junction2.
    constraint_question: At which branching bulb can the two longest downward arms combine?
    invariant_rule: At each node, the two tallest child chains make a path through that node; compare it with diameters wholly inside children.
    code_mapping: h := getHeight(child); if h > first { second = first; first = h } else if h > second { second = h }; through := first + second + 2; best = max(best, through, getDiameter(child))
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Measuring only routes through root1 misses the five-edge route below it.
  anchor:
    technique: Two tallest child branches
    performer: leo
    action: Leo pulls the pink cord taut from bulb8 through2 to bulb7.
    apparatus: chandelier workshop with eight numbered glass bulbs
    expression: The longest route avoids root1 and ends at bulbs8 and7 across junction2.
  witness: null
  data:
    representation: chandelier workshop with eight numbered glass bulbs
    input_sample: tree 1→2; 2→(3,4,5); 3→6; 4→7; 6→8
    worked_trace: The route 8–6–3–2–4–7 has five edges; root1 and bulb5 lie outside.
    solution_target: 5 edges
  visible_motion: Leo pulls the pink cord taut from bulb8 through2 to bulb7.
  sensory_tells:
    - The thread sings as Leo tensions it.
    - Glass bulbs faintly chime along the five links.
  texture_details:
    - tiny glass bubbles
    - solder flecks
    - frayed pink cord
    - brass finial tarnish
    - scratched wood support
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
