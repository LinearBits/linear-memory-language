# Max Region — a physical invariant in the Matrices wing

The learner watches ness act in quilt workshop with a four-by-four button map, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-max-region
  id: matrices-max-region-depth-v3-2026-10-27
  source_room_id: prep-matrices-max-region
  grammar: v3.1
  asset_version: v6
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-max-region-depth-v6-2026-10-29.png
  publication_state: test
  difficulty: Medium
  complexity:
    time: O(mn)
    space: O(mn)
    friction_model: Eight possible neighbors share an edge or corner; mark each
      visited button once before exploring it.
  setting: quilt workshop with a four-by-four button map
  setting_line: quilt workshop with a four-by-four button map; small miner Badger follows one connected stitched component beside Ness
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: Can a corner touch belong to the same stitched region?
    domain_question: Can a corner touch belong to the same stitched region?
    physical_evidence: Five buttons connect through diagonal stitches while three
      nearby lower-left buttons form a smaller separate region.
    reveal: Max Region — Eight-neighbor flood fill
  depth_layout:
    foreground: grid [[1,1,0,0],[0,0,1,0],[1,0,0,1],[1,1,0,1]]
    midground: Ness stitches from the top row through two diagonal joins to the
      fifth button at the far lower-right.
    background: Five buttons connect through diagonal stitches while three nearby
      lower-left buttons form a smaller separate region.
  code_stages:
    - zone: foreground
      code_mapping: "dirs := [8][2]int{{0, 1}, {1, 0}, {0, -1}, {-1, 0}, {1, 1}, {1, -1}, {-1, 1}, {-1, -1}}"
      visible_proof: grid [[1,1,0,0],[0,0,1,0],[1,0,0,1],[1,1,0,1]]; largest
        eight-connected region → 5.
      handoff: Eight green buttons occupy the exact 1 cells.
    - zone: midground
      code_mapping: "if i < 0 || j < 0 || i >= m || j >= n || mat[i][j] != 1 { return 0 }; mat[i][j] = 0"
      visible_proof: From (0,1), a diagonal stitch reaches (1,2); then (2,3), then (3,3).
      handoff: Eight possible neighbors share an edge or corner; mark each visited
        button once before exploring it.
    - zone: background
      code_mapping: "area := 1; for _, d := range dirs { area += dfs(i+d[0], j+d[1]) }; return area"
      visible_proof: Gold thread joins five upper-right buttons; the lower-left
        component has only three. Return 5.
      handoff: "Top buttons (0,0) and (0,1) connect diagonally to (1,2), then (2,3),
        then (3,3): size5. The lower-left three buttons form a separate region."
  causal_inference:
    visual_paradox: Five buttons connect through diagonal stitches while three
      nearby lower-left buttons form a smaller separate region.
    constraint_question: Can a corner touch belong to the same stitched region?
    invariant_rule: Eight possible neighbors share an edge or corner; mark each
      visited button once before exploring it.
    code_mapping: "dirs := [8][2]int{{0, 1}, {1, 0}, {0, -1}, {-1, 0}, {1, 1}, {1, -1}, {-1, 1}, {-1, -1}}; if i < 0 || j < 0 || i >= m || j >= n || mat[i][j] != 1 { return 0 }; mat[i][j] = 0; area := 1; for _, d := range dirs { area += dfs(i+d[0], j+d[1]) }; return area"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: Ignoring diagonal neighbors would split the five-button chain and
        undercount the largest region.
  anchor:
    technique: Eight-neighbor flood fill
    performer: ness
    action: Ness stitches from the top row through two diagonal joins to the fifth
      button at the far lower-right.
    apparatus: quilt workshop with a four-by-four button map
    expression: Five buttons connect through diagonal stitches while three nearby
      lower-left buttons form a smaller separate region.
  witness: null
  data:
    representation: quilt workshop with a four-by-four button map
    input_sample: grid [[1,1,0,0],[0,0,1,0],[1,0,0,1],[1,1,0,1]]
    worked_trace: "Top buttons (0,0) and (0,1) connect diagonally to (1,2), then
      (2,3), then (3,3): size5. The lower-left three buttons form a separate
      region."
    solution_target: "5"
  visible_motion: Ness stitches from the top row through two diagonal joins to the
    fifth button at the far lower-right.
  sensory_tells:
    - Gold thread catches under the fifth button.
    - Cotton and brass scrape softly as the stitch tightens.
  texture_details:
    - frayed thread end
    - brass pin heads
    - fabric selvage
    - chalk crumb
    - worn thimble
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
