# Nearest Bikes — a physical invariant in the Matrices wing

The learner watches bruno act in miniature town-square bicycle parking grid, infers the constraint, then reveals the verified Go implementation. The plate freezes one active motion; the three cues retain the complete input and target.

```yaml
room:
  problem: prep-matrices-nearest-bikes
  id: matrices-nearest-bikes-depth-v3-2026-10-27
  source_room_id: prep-matrices-nearest-bikes
  grammar: v3.1
  asset_version: v4
  reviewed_preview_asset: /assets/memory-scene-previews/matrices-nearest-bikes-depth-v4-2026-10-29.png
  publication_state: test
  difficulty: Easy
  complexity:
    time: O(mn + WB)
    space: O(W+B)
    friction_model: Compare every worker-bike pair with |workerRow-bikeRow| +
      |workerCol-bikeCol| and keep the minimum.
  setting: miniature town-square bicycle parking grid
  setting_line: miniature town-square bicycle parking grid
  temporal_mode: before-after-echo
  style_mode: grounded-physical
  learner_inference:
    problem_name_question: What distance follows the square streets rather than a
      diagonal across buildings?
    domain_question: What distance follows the square streets rather than a diagonal
      across buildings?
    physical_evidence: The nearest bicycle by walking route is two blocks away even
      though a straight diagonal ruler is shorter.
    reveal: Nearest Bikes — Minimum Manhattan worker-bike route
  depth_layout:
    foreground: grid ["Y...X",".....",".X...","..Y.."]
    midground: Bruno bends the brass ruler into one up and one left from the lower
      worker to the bicycle.
    background: The nearest bicycle by walking route is two blocks away even though
      a straight diagonal ruler is shorter.
  code_stages:
    - zone: foreground
      code_mapping: "var bikes, workers []Position; switch grid[r][c] { case 'X': bikes = append(bikes, Position{r, c}); case 'Y': workers = append(workers, Position{r, c}) }"
      visible_proof: grid ["Y...X",".....",".X...","..Y.."] → minimum worker-bike
        city-block distance 2; Y=(0,0),(3,2), X=(0,4),(2,1).
      handoff: All four markers sit on a complete four-by-five block grid.
    - zone: midground
      code_mapping: "return absInt(a.R-b.R) + absInt(a.C-b.C)"
      visible_proof: Lower Y(3,2) reaches X(2,1) by one step up and one left; a
        diagonal shortcut is forbidden.
      handoff: Compare every worker-bike pair with |workerRow-bikeRow| +
        |workerCol-bikeCol| and keep the minimum.
    - zone: background
      code_mapping: "if d := manhattan(w, b); d < best { best = d }; return best"
      visible_proof: The four pair distances are 4,3,5,2, so the brass route marks 2.
      handoff: Workers at (0,0),(3,2), bicycles at (0,4),(2,1); (3,2) to (2,1) is one
        step up plus one left = 2.
  causal_inference:
    visual_paradox: The nearest bicycle by walking route is two blocks away even
      though a straight diagonal ruler is shorter.
    constraint_question: What distance follows the square streets rather than a
      diagonal across buildings?
    invariant_rule: Compare every worker-bike pair with |workerRow-bikeRow| +
      |workerCol-bikeCol| and keep the minimum.
    code_mapping: "var bikes, workers []Position; switch grid[r][c] { case 'X': bikes = append(bikes, Position{r, c}); case 'Y': workers = append(workers, Position{r, c}) }; return absInt(a.R-b.R) + absInt(a.C-b.C); if d := manhattan(w, b); d < best { best = d }; return best"
    counterfactual:
      scenario: What if the decisive invariant were ignored?
      consequence: A straight-line distance would choose a route that cuts through
        city blocks.
  anchor:
    technique: Minimum Manhattan worker-bike route
    performer: bruno
    action: Bruno bends the brass ruler into one up and one left from the lower
      worker to the bicycle.
    apparatus: miniature town-square bicycle parking grid
    expression: The nearest bicycle by walking route is two blocks away even though
      a straight diagonal ruler is shorter.
  witness: null
  data:
    representation: miniature town-square bicycle parking grid
    input_sample: grid ["Y...X",".....",".X...","..Y.."]
    worked_trace: Workers at (0,0),(3,2), bicycles at (0,4),(2,1); (3,2) to (2,1) is
      one step up plus one left = 2.
    solution_target: "2"
  visible_motion: Bruno bends the brass ruler into one up and one left from the
    lower worker to the bicycle.
  sensory_tells:
    - Brass ruler clicks at its right-angle hinge.
    - A bicycle wheel gently rattles against the curb.
  texture_details:
    - fallen maple leaf
    - worn bike pedal
    - cobblestone moss
    - ruler scratches
    - miniature shoelace
  event_effects: []
  trap: null
```

The handcrafted 1:12 candidate was reviewed at full image size for cast identity, exact sample trace, one active motion, and the causal rule. It remains a local test preview.
