# Detect Squares — Geometry / point-frequency map

A test-only Design Memory Room. The learner first infers both the problem and the domain from the physical scene.

```yaml
room:
  problem: prep-design-detect-squares
  id: design-detect-squares-depth-v3-2026-10-27
  source_room_id: prep-design-detect-squares
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/design-detect-squares-depth-v4-wide-2026-10-29.png
  publication_state: test
  plate_review: full-and-card-reviewed
  difficulty: Medium
  setting: sunlit-linear-pantry-quilt-pegboard
  setting_line: "Ness with dark curls, black detective outfit, boots, and gold badge pins one diagonal peg on a household quilt board; taut side threads force the remaining corners."
  temporal_mode: kinetic-vector
  style_mode: grounded-physical
  depth_layout:
    foreground: "Stored peg tray with two tally tokens stacked at one board coordinate."
    midground: "Ness touches a nonzero equal-distance diagonal from the query corner."
    background: "Horizontal and vertical threads meet at the only possible remaining side corners."
  name_domain_inference:
    ask_problem: "What coding problem would make this household event happen?"
    ask_domain: "Which algorithm or data structure explains the physical constraint?"
    physical_evidence: "Ness's precise pegboard, the equal-length sides, and stacked duplicate tokens cue coordinate geometry plus frequency counts rather than merely drawing one square."
    reveal_problem: "Detect Squares"
    reveal_domain: "Geometry / point-frequency map"
  causal_inference:
    visual_paradox: "The same square outline counts twice because one stored peg carries two identical tally tokens."
    constraint_question: "Why do a diagonal peg and two forced side corners determine both shape and count?"
    invariant_rule: "For every valid nonzero diagonal, the number of squares is the product of stored multiplicities at its diagonal and two forced side corners."
    code_mapping: "res += freq * d.cnt[[2]int{px, qy}] * d.cnt[[2]int{qx, py}]"
    counterfactual:
      scenario: "What if Ness treated duplicate pegs as a set?"
      consequence: "Two identical stored diagonal points would produce one counted square instead of two."
  anchor:
    technique: "Geometry / point-frequency map"
    performer: ness
    action: "pin the diagonal peg while the two side threads stay taut"
    apparatus: "square quilt pegboard, brass pegs, duplicate tally tokens, and straight threads"
    expression: "Focused on the one constrained physical decision."
  witness: null
  visible_motion: "pin the diagonal peg while the two side threads stay taut"
  sensory_tells:
    - "visible tension in the two square-closing threads"
    - "tiny brass bell vibration above the duplicate tally"
  event_effects: []
  data:
    representation: "coordinate point as a peg, count as stacked brass tokens"
    input_sample: "add (1,1) twice, (1,0), (0,1); count (0,0)"
    solution_target: "2 squares"
  trap: null
```

The input and answer above are the technical trace. The painting uses household props rather than printed numbers.
